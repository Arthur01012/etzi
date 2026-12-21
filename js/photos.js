const galleryPhotos = [
  'IMG-20260821-WA0002.jpg', 'IMG-20260820-WA0052.jpg', 'IMG-20260820-WA0054.jpg', 'IMG-20260820-WA0056.jpg',
  'IMG-20260819-WA0002.jpg', 'IMG-20260819-WA0003.jpg', 'IMG-20260819-WA0003~2.jpg', 'IMG-20260819-WA0004.jpg',
  'IMG-20260817-WA0000.jpg', 'IMG-20260817-WA0049.jpg', 'IMG-20260814-WA0046.jpg', 'IMG-20260814-WA0047.jpg',
  'IMG-20260814-WA0048.jpg', 'IMG-20260814-WA0049.jpg', 'IMG-20260814-WA0050.jpg', 'IMG-20260814-WA0051.jpg',
  'IMG-20260814-WA0055.jpg', 'IMG-20260814-WA0056.jpg', 'IMG-20260810-WA0008.jpg', 'IMG-20260810-WA0009.jpg',
  'IMG-20260727-WA0011.jpg', 'IMG-20260727-WA0181.jpg', 'IMG-20260726-WA0007 (1).jpg', 'IMG-20260725-WA0006.jpg',
  'IMG-20260725-WA0011.jpg', 'IMG-20260706-WA0049.jpg', 'IMG_20260602_185223.jpg', '7c902e8b5b1a04374b6b940d4f4b53f0.jpg',
  'Screenshot_20260810_085934.jpg', 'Screenshot_20260810_085934~2.jpg', 'Screenshot_20260810_090150.jpg',
  'Screenshot_20260814_133026.jpg', 'she.jpg'
];

const photoGrid = document.getElementById('photoGrid');
if (photoGrid) {
  photoGrid.innerHTML = galleryPhotos.map((photo, index) => {
    const label = photo.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ');
    return `<figure class="photo-tile"><img src="assets/photos/${encodeURIComponent(photo)}" alt="Recuerdo ${index + 1}: ${label}" loading="lazy"></figure>`;
  }).join('');
}

const songFragments = document.getElementById('songFragments');
const fragmentRange = (prefix, start, end, excluded = []) => Array.from({ length: end - start + 1 }, (_, index) => start + index)
  .filter(number => !excluded.includes(number))
  .map(number => `${prefix}${String(number).padStart(4, '0')}.jpg`);

const fragmentFiles = [
  ...fragmentRange('IMG-20260811-WA', 44, 108, [56, 79]),
  ...fragmentRange('IMG-20260817-WA', 65, 98, [82, 89]),
  ...fragmentRange('IMG-20260818-WA', 0, 24)
];
if (songFragments) {
  songFragments.innerHTML = fragmentFiles.map(file => `<img src="assets/music/fragments/${encodeURIComponent(file)}" alt="Fragmento de una canción" loading="lazy">`).join('');
}
