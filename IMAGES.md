# Images

Every photograph on this site comes from Pexels and is used under the
[Pexels License](https://www.pexels.com/license/): free for commercial use, no
attribution required, no resale of the photo itself and no implying that the
people or brands shown endorse Khuta. Credit is given here anyway.

All files are downloaded and self-hosted, never hot-linked. Each photo ships at
two widths in AVIF, WebP and JPEG; the browser picks one through `srcset` and
`sizes`, so a phone downloads the small AVIF only.

## Manifest

| File (base name) | Used on | Photographer | Source page | Licence |
| --- | --- | --- | --- | --- |
| `cube/stationery` | Hero 3D box, front face | Tirachard Kumtanom | https://www.pexels.com/photo/8490097/ | Pexels License |
| `noor` | Work, case 01 (Noor skincare) | Vie Studio | https://www.pexels.com/photo/7005938/ | Pexels License |
| `rewaq` | Work, case 02 (Rewaq residences) | Lennard | https://www.pexels.com/photo/18153132/ | Pexels License |
| `halawa` | Work, case 03 (Halawa sweets) | Anthony Rahayel | https://www.pexels.com/photo/36355419/ | Pexels License |
| `mada` | Work, case 04 (Mada payments) | Nataliya Vaitkevich | https://www.pexels.com/photo/6214369/ | Pexels License |
| `oud` | Work, case 05 (Oud fragrance) | Aziz Hasan AY | https://www.pexels.com/photo/15574229/ | Pexels License |
| `sekka` | Work, case 06 (Sekka campaign) | Tima Miroshnichenko | https://www.pexels.com/photo/6169129/ | Pexels License |
| `studio` | About, team frame | Antoni Shkraba | https://www.pexels.com/photo/6322360/ | Pexels License |

Photographs of products were chosen without visible third-party branding: the
perfume bottle has a blank label, the cosmetics shot is unbranded, and the
payment shot shows a generic "PAY" screen. Replace any of them with the
client's own photography before this goes to a real client.

## Sizes

| Base | Widths | Ratio |
| --- | --- | --- |
| `hero-brand` | 480, 960, 1440 | 4:5 |
| `hero-pack` | 320, 480, 800 | 1:1 |
| case photos | 480, 960 | 3:2 |
| `studio` | 480, 960 | 4:3 |

## The hero object

The hero box carries four faces: the stationery photograph above, plus three
faces generated from the brand's own assets, not photographs:

| File | Face | Made from |
| --- | --- | --- |
| `cube/face-logo-512.webp` | side and top | `mark.svg` + Tajawal lockup on a dark green field |
| `cube/face-pattern-512.webp` | side | lime field, diagonal dark stripes, circular خ stamp |
| `cube/face-type-512.webp` | side | Space Grotesk "Brand system / IDENTITY 2026" |

They are rendered from `faces.html` at 512px and converted to WebP. The poster
(`cube/poster-640`, `cube/poster-940`) is a still of the same scene, rendered
from the live canvas, so the first paint and the 3D frame are identical.

## Rebuilding

Sources were fetched at 1800 px wide from `images.pexels.com` and converted with
sharp (AVIF quality 52, WebP 72, JPEG 78 with mozjpeg). The conversion script
lives outside the repo; rerun it whenever a photo is replaced, and update this
manifest in the same commit.
