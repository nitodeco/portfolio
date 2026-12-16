import sharp from 'sharp';

import { skillIcons, spriteColumns, spriteRows } from '../src/lib/skillCategories';

const tileSizeInPx = 48;
const paddingInPx = 4;
const iconSizeInPx = tileSizeInPx - 2 * paddingInPx;

const tiles = await Promise.all(
  skillIcons.map(async (icon, index) => ({
    input: await sharp(`scripts/skill-icons/${icon}`)
      .resize(iconSizeInPx, iconSizeInPx, { fit: 'contain', background: 'white' })
      .flatten({ background: 'white' })
      .png()
      .toBuffer(),
    left: (index % spriteColumns) * tileSizeInPx + paddingInPx,
    top: Math.floor(index / spriteColumns) * tileSizeInPx + paddingInPx,
  })),
);

const paletteImage = await sharp({
  create: {
    width: spriteColumns * tileSizeInPx,
    height: spriteRows * tileSizeInPx,
    channels: 3,
    background: 'white',
  },
})
  .composite(tiles)
  .png({ palette: true, dither: 0, effort: 10 })
  .toBuffer();

await sharp(paletteImage).webp({ lossless: true, effort: 6 }).toFile('src/assets/skills.webp');
