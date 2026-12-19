import sys, json, struct, numpy as np
from PIL import Image
def load(path):
    b=open(path,'rb').read(); n=struct.unpack('<I',b[:4])[0]; h=json.loads(b[4:4+n]); o=4+n
    N=h['n']; T=h['t']
    P=np.frombuffer(b,np.float32,N*3,o).reshape(N,3); o+=N*12
    R=np.frombuffer(b,np.uint8,N,o); o+=N
    C=np.frombuffer(b,np.uint8,N*4,o).reshape(N,4); o+=N*4
    I=np.frombuffer(b,np.uint32,T*3,o).reshape(T,3)
    return P,R,C,I
def cam(t,r,yaw,pit,asp=1.0):
    cy,s=np.cos(yaw),np.sin(yaw); cp,sp=np.cos(pit),np.sin(pit)
    f=np.array([-s*cp,-sp,-cy*cp]); d=r/np.tan(.31)+.15; e=np.array(t)-f*d
    r0=np.cross(f,[0,1,0]); r0/=np.linalg.norm(r0); u0=np.cross(r0,f)
    return e,f,r0,u0
def render(meshes, t=(0,.12,0), r=1.36, yaw=.1, pit=.1, W=640, H=640, out='o.png', hl=None, labels=()):
    e,f,rr,uu=cam(t,r,yaw,pit)
    k=1/np.tan(.31)
    img=np.full((H,W,3),[0.98,0.985,0.99]); zb=np.full((H,W),1e9)
    L=np.array([-.55,.8,.85]); L/=np.linalg.norm(L)
    for (P,R,C,I,tint) in meshes:
        V=P-e; x=V@rr; y=V@uu; z=V@f
        sx=(x/z*k*.5+.5)*W; sy=(.5-y/z*k*.5)*H
        tri=I; a,b,c=P[tri[:,0]],P[tri[:,1]],P[tri[:,2]]
        nrm=np.cross(b-a,c-a); nrm/=np.linalg.norm(nrm,axis=1,keepdims=True)+1e-12
        sh=np.abs(nrm@L)*.75+.25
        col=C[tri[:,0],:3]/255.0
        if tint is not None: col=np.tile(np.array(tint),(len(tri),1))
        if hl:
            for rg,cc in hl.items():
                m=R[tri[:,0]]==rg; col[m]=cc
        zz=(z[tri[:,0]]+z[tri[:,1]]+z[tri[:,2]])/3
        order=np.argsort(-zz)
        X=np.stack([sx[tri[:,0]],sx[tri[:,1]],sx[tri[:,2]]],1); Y=np.stack([sy[tri[:,0]],sy[tri[:,1]],sy[tri[:,2]]],1)
        for i in order:
            xs,ys=X[i],Y[i]
            x0,x1=int(max(0,xs.min())),int(min(W-1,xs.max())); y0,y1=int(max(0,ys.min())),int(min(H-1,ys.max()))
            if x1<x0 or y1<y0 or zz[i]<=0.05: continue
            if (x1-x0)*(y1-y0)>4000: continue
            gx,gy=np.meshgrid(np.arange(x0,x1+1)+.5,np.arange(y0,y1+1)+.5)
            d=(ys[1]-ys[2])*(xs[0]-xs[2])+(xs[2]-xs[1])*(ys[0]-ys[2])
            if abs(d)<1e-9: continue
            l1=((ys[1]-ys[2])*(gx-xs[2])+(xs[2]-xs[1])*(gy-ys[2]))/d; l2=((ys[2]-ys[0])*(gx-xs[2])+(xs[0]-xs[2])*(gy-ys[2]))/d; l3=1-l1-l2
            m=(l1>=0)&(l2>=0)&(l3>=0)
            if not m.any(): continue
            sub=zb[y0:y1+1,x0:x1+1]; mm=m&(zz[i]<sub)
            sub[mm]=zz[i]; img[y0:y1+1,x0:x1+1][mm]=col[i]*sh[i]
    im=Image.fromarray((np.clip(img,0,1)**(1/1.4)*255).astype(np.uint8))
    from PIL import ImageDraw
    dr=ImageDraw.Draw(im)
    for txt,p,o in labels:
        V=np.array(p)-e; x=V@rr; y=V@uu; z=V@f
        px=(x/z*k*.5+.5)*W; py=(.5-y/z*k*.5)*H
        dr.ellipse([px-4,py-4,px+4,py+4],fill=(0,0,0)); dr.text((px+6,py-6),txt,fill=(0,0,0))
    im.save(out)
if __name__=='__main__':
    P,R,C,I=load(sys.argv[1]); a=json.loads(sys.argv[3]) if len(sys.argv)>3 else {}
    hl={int(k):v for k,v in a.pop('hl',{}).items()}
    extra=[]
    for path in a.pop('extra',[]):
        Q=load(path); extra.append((*Q,None))
    render([(P,R,C,I,None)]+extra, out=sys.argv[2], hl=hl or None, **a)

def state(binp, out, js, W=420):
    import json as J
    a=J.loads(js); (t,r,yaw,pit,*_)=a['cam']
    P,R,C,I=load(binp); render([(P,R,C,I,None)],t=t,r=r,yaw=yaw,pit=pit,W=W,H=W,out=out,labels=a['labels'])
