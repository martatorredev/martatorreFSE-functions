const fs = require('node:fs');
const path = require('node:path');

const source = path.resolve(__dirname, '../src/img');
const destination = path.resolve(__dirname, '../build/images');

fs.mkdirSync(destination, { recursive: true });

const images = [
    'fondopixeles.webp',
    'fondopixeles-400w.webp',
    'fondopixeles-600w.webp',
    'fondopixeles-800w.webp',
    'fondopixeles-1000w.webp',
    'fondopixeles-1200w.webp'
];

for (const image of images) {
    fs.copyFileSync(
        path.join(source, image),
        path.join(destination, image)
    );

    console.log(`Copied: ${image}`);
}
