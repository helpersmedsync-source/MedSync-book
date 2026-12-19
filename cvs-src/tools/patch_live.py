"""Make reader/live.js from the Live engine inside cvs/demo/mitral-stenosis.html (the team's sample).
Adds, for the reading book: a soft bulge (dilate / thicken / pinch along an axis, by region),
a region tint, and holes (septal defects). Run: python3 tools/patch_live.py <live.js extracted from the demo>"""
import sys, re
src = open(sys.argv[1]).read()
def rep(a, b, n=1):
    global src
    assert src.count(a) == n, (a, src.count(a))
    src = src.replace(a, b)
# vertex shader: uniforms + deformation after morph targets
rep("uniform float uMixC;uniform bool uSh;\nout vec3", "uniform float uMixC;uniform bool uSh;uniform vec4 uBc[3],uBa[3],uBx[3],uRt[2];\nout vec3")
rep("p+=vec3(t.xyz)*(uS[i]*w/2047.);if(!uSh){int q=t.w+32768;dn+=(oc(vec2(float((q>>8)-128),float((q&255)-128))/127.)-n)*min(w,1.);}}\n",
    "p+=vec3(t.xyz)*(uS[i]*w/2047.);if(!uSh){int q=t.w+32768;dn+=(oc(vec2(float((q>>8)-128),float((q&255)-128))/127.)-n)*min(w,1.);}}\n"
    " int rg=int(aT.z+.5);for(int i=0;i<3;i++){vec4 c=uBc[i],a=uBa[i],x=uBx[i];if(c.w<.001)continue;if(a.z>.5&&abs(float(rg)-a.z)>.5)continue;vec3 d=aP-c.xyz;float ds;vec3 dir;"
    "if(x.w>.5){float ax=dot(d,x.xyz);dir=d-x.xyz*ax;ds=abs(ax);}else{dir=d;ds=length(d);}float f=1.-smoothstep(c.w*.35,c.w,ds);if(x.w>.5)f*=1.-smoothstep(x.w-.5,x.w-.4,length(dir));p+=normalize(dir+1e-5)*a.x*f+n*a.y*f;}\n")
rep("vC=vec4(mix(mix(aC.rgb,aC2,uMixC),aIC.rgb,aIC.a),aC.a);",
    "vec3 cc=mix(aC.rgb,aC2,uMixC);for(int i=0;i<2;i++){if(uRt[i].w>.5&&abs(float(int(aT.z+.5))-uRt[i].w)<.5)cc=mix(cc,uRt[i].rgb,.78);}vC=vec4(mix(cc,aIC.rgb,aIC.a),aC.a);")
# fragment shader: holes
rep("uniform vec3 uPage;uniform bool uSh;\nlayout(location=0)out vec4 o0;", "uniform vec3 uPage;uniform bool uSh;uniform vec4 uHo[2],uHs[2];\nlayout(location=0)out vec4 o0;")
rep("void main(){\n if(uSh){o0=vec4(1);return;}", "void main(){\n for(int i=0;i<2;i++){if(uHo[i].w>.001){vec3 d=(vW-uHo[i].xyz)/uHs[i].xyz;if(dot(d,d)<uHo[i].w*uHo[i].w)discard;}}\n if(uSh){o0=vec4(1);return;}")
# per-item uniforms
rep("gl.uniform1f(u.uGlow,it.glow||0);",
    "gl.uniform1f(u.uGlow,it.glow||0);const Z=Live.Z;gl.uniform4fv(u.uBc,it.bc||Z.b);gl.uniform4fv(u.uBa,it.ba||Z.b);gl.uniform4fv(u.uBx,it.bx||Z.b);gl.uniform4fv(u.uRt,it.rt||Z.r);gl.uniform4fv(u.uHo,it.ho||Z.r);gl.uniform4fv(u.uHs,it.hs||Z.s);")
rep("return{V3,mix,cl,ease,cyc,cat,along,load,Stage,Build}})();",
    "return{V3,mix,cl,ease,cyc,cat,along,load,Stage,Build,Z:{b:new Float32Array(12),r:new Float32Array(8),s:new Float32Array([1,1,1,0,1,1,1,0])}}})();")
open('reader/live.js', 'w').write("/* Live 3D engine from the team's sample lecture (cvs/demo/mitral-stenosis.html), patched by tools/patch_live.py */\n" + src)
print('ok', len(src))
