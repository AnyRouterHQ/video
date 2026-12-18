// Upscale the flux backdrops (1344x768) to 3200x1800 with Lanczos, write JPEG.
const sharp = require("/home/duyet/project/anyrouter-dev/anyrouter/node_modules/sharp");
const path = require('path');
const dir = path.join(__dirname, 'backdrops');
(async () => {
  for (const k of ['meadow','coast','dusk','lake','fields']) {
    await sharp(path.join(dir, 'candidates', k + '-flux.png'))
      .resize(3200, 1800, { fit: 'cover', kernel: 'lanczos3' })
      .jpeg({ quality: 90, mozjpeg: true })
      .toFile(path.join(dir, k + '.jpg'));
  }
})();
