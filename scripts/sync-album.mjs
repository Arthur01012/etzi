import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SHORT_URL = 'https://photos.app.goo.gl/eNw78BxpVY35fpie9';
const DIRECT_SHARE_URL =
  process.env.GOOGLE_PHOTOS_ALBUM_URL ||
  'https://photos.google.com/share/AF1QipPo4DNDJmUZ2kh0td_e9euqNMmYgCzp5ncDoxynpDc6T6XtsK5GmE0P8b5VQ5L3fg?key=RVNCY1Nab2s1SnBVVjZ2QmtSR0w5XzVvRWZiTEtn';
const OUT_FILE = path.resolve(__dirname, '../src/data/sharedAlbum.ts');

function readExistingTuples() {
  if (!fs.existsSync(OUT_FILE)) return [];
  const raw = fs.readFileSync(OUT_FILE, 'utf8');
  const marker = 'export const sharedAlbumRaw: CompactPhotoTuple[] = ';
  const idx = raw.indexOf(marker);
  if (idx === -1) return [];
  const after = raw.slice(idx + marker.length);
  const endIdx = after.indexOf('];');
  if (endIdx === -1) return [];
  try {
    return JSON.parse(after.slice(0, endIdx + 1));
  } catch {
    return [];
  }
}

async function syncAlbum() {
  console.log('[sync:photos] Consultando álbum compartido Etzi...');
  const existing = readExistingTuples();
  const existingTokens = new Set(existing.map((t) => t[0]));

  try {
    const res = await fetch(DIRECT_SHARE_URL, {
      redirect: 'follow',
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      },
    });

    const finalUrl = res.url || '';
    if (finalUrl.includes('accounts.google.com')) {
      console.log(
        `[sync:photos] El vínculo redirigió a login; conservando las ${existing.length} fotos actuales.`
      );
      return;
    }

    const html = await res.text();
    const regex = /\["https:\/\/lh3\.googleusercontent\.com\/pw\/([A-Za-z0-9_-]+)",(\d+),(\d+)/g;
    const freshTuples = [];
    const seenFresh = new Set();

    let match;
    while ((match = regex.exec(html)) !== null) {
      const [, token, wStr, hStr] = match;
      const width = Number(wStr) || 1080;
      const height = Number(hStr) || 1080;
      if (width < 200 || height < 200) continue;
      if (seenFresh.has(token)) continue;
      seenFresh.add(token);

      if (!existingTokens.has(token)) {
        freshTuples.push([token, width, height]);
      }
    }

    const merged = [...freshTuples, ...existing];
    if (merged.length === 0) {
      console.log('[sync:photos] Sin elementos para actualizar.');
      return;
    }

    const nowIso = new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
    const content = `export interface SharedAlbumPhoto {
  id: string;
  baseUrl: string;
  gridUrl: string;
  fullUrl: string;
  width: number;
  height: number;
  aspectPadding: string;
}

export const SHARED_ALBUM_URL = '${SHORT_URL}';
export const SHARED_ALBUM_DIRECT_URL = '${DIRECT_SHARE_URL}';
export const LAST_ALBUM_SYNC = '${nowIso}';

export type CompactPhotoTuple = [string, number, number];

export const sharedAlbumRaw: CompactPhotoTuple[] = ${JSON.stringify(merged)};

export const sharedAlbumPhotos: SharedAlbumPhoto[] = sharedAlbumRaw.map(([token, width, height]) => {
  const baseUrl = 'https://lh3.googleusercontent.com/pw/' + token;
  return {
    id: token.slice(-18),
    baseUrl,
    gridUrl: baseUrl + '=w720',
    fullUrl: baseUrl + '=w1800',
    width,
    height,
    aspectPadding: ((height / width) * 100).toFixed(2) + '%',
  };
});
`;

    fs.writeFileSync(OUT_FILE, content, 'utf8');
    console.log(
      `[sync:photos] Sincronización completa: ${freshTuples.length} fotos nuevas agregadas (${merged.length} en total).`
    );
  } catch (err) {
    console.warn('[sync:photos] Aviso al consultar el álbum (se conserva el catálogo actual):', err.message);
  }
}

syncAlbum();
