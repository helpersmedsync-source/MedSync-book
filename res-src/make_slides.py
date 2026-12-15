"""Derive two things from res/photos/, the practical slide images.

  1. photos/sm/<name>.jpg  - half-width copies, served to phones. The originals
     are a uniform 1180x664 and ~55 KB each; a phone never needs that.
  2. src/lqip.js           - a ~110-byte base64 WebP of every slide, 20px wide.
     The page shows it stretched and blurred while the real JPEG loads, so a
     station never opens on an empty grey box.

Run from res-src/ after adding or replacing slides, then rebuild.
"""
import base64, json, pathlib, sys
import cv2

ROOT = pathlib.Path(__file__).resolve().parent
PHOTOS = ROOT.parent / 'res' / 'photos'
SMALL = PHOTOS / 'sm'
OUT = ROOT / 'src' / 'lqip.js'

SM_WIDTH = 590          # half of 1180
SM_QUALITY = 78
LQ_WIDTH = 20
LQ_QUALITY = 50


def main():
    if not PHOTOS.is_dir():
        sys.exit(f'no photos folder at {PHOTOS}')
    SMALL.mkdir(exist_ok=True)
    files = sorted(p for p in PHOTOS.glob('*.jpg'))
    lqip, made, skipped, total = {}, 0, 0, 0
    for p in files:
        im = cv2.imread(str(p))
        if im is None:
            print('  unreadable, skipped:', p.name)
            skipped += 1
            continue
        h, w = im.shape[:2]

        dst = SMALL / p.name
        if w > SM_WIDTH:
            sh = round(h * SM_WIDTH / w)
            cv2.imwrite(str(dst), cv2.resize(im, (SM_WIDTH, sh), interpolation=cv2.INTER_AREA),
                        [cv2.IMWRITE_JPEG_QUALITY, SM_QUALITY])
            made += 1
        else:                       # already small enough: copy as-is
            cv2.imwrite(str(dst), im, [cv2.IMWRITE_JPEG_QUALITY, SM_QUALITY])

        lh = max(1, round(h * LQ_WIDTH / w))
        ok, buf = cv2.imencode('.webp', cv2.resize(im, (LQ_WIDTH, lh), interpolation=cv2.INTER_AREA),
                               [cv2.IMWRITE_WEBP_QUALITY, LQ_QUALITY])
        if not ok:
            skipped += 1
            continue
        lqip[p.stem] = 'data:image/webp;base64,' + base64.b64encode(buf).decode()
        total += len(lqip[p.stem])

    OUT.write_text('const LQIP = ' + json.dumps(lqip, separators=(',', ':')) + ';\n',
                   encoding='utf-8')
    small_kb = sum(f.stat().st_size for f in SMALL.glob('*.jpg')) // 1024
    full_kb = sum(f.stat().st_size for f in files) // 1024
    print(f'slides          {len(files)}  ({full_kb} KB)')
    print(f'half-size made  {made}  ({small_kb} KB, {100 - round(100 * small_kb / full_kb)}% smaller)')
    print(f'placeholders    {len(lqip)}  ({total // 1024} KB inlined, '
          f'{total // max(1, len(lqip))} chars each)')
    if skipped:
        print(f'skipped         {skipped}')


if __name__ == '__main__':
    main()
