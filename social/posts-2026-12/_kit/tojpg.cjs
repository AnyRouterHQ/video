// node tojpg.cjs <in.png> <out.jpg>: JPEG q88 (keeps the file well under X's 5 MB image limit).
const sharp = require("/home/duyet/project/anyrouter-dev/anyrouter/node_modules/sharp");
const [,, src, dst] = process.argv;
sharp(src).jpeg({ quality: 88, mozjpeg: true }).toFile(dst).then(i => console.log(dst, i.width + 'x' + i.height, i.size + ' bytes'));
