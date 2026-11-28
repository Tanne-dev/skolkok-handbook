import {MAX_BACKUP, parseBackup, type Backup} from './backup';

type Snapshot = Omit<Extract<Backup, {format: 'skolkok-backup'}>, 'files'> |
  Omit<Extract<Backup, {format: 'skolkok-recipe'}>, 'files'>;

export async function imageDigest(bytes: Uint8Array) {
  const hash = await crypto.subtle.digest('SHA-256', bytes as Uint8Array<ArrayBuffer>);
  return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('');
}

function encode(bytes: Uint8Array) {
  let raw = '';
  for (let i = 0; i < bytes.length; i += 32768) {
    raw += String.fromCharCode(...bytes.subarray(i, i + 32768));
  }
  return btoa(raw);
}

export async function makeBackupFile(snapshot: Snapshot, onImage: (index: number, count: number) => void) {
  const paths = [...new Set(snapshot.recipes.flatMap(recipe => [recipe.image, recipe.source]).filter(Boolean))];
  const files: Backup['files'] = [];
  let size = new TextEncoder().encode(JSON.stringify(snapshot)).length;

  for (const [index, path] of paths.entries()) {
    onImage(index + 1, paths.length);
    const response = await fetch(path);
    if (!response.ok) throw Error('Không tải được ảnh trong công thức. Vui lòng thử lại.');
    const bytes = new Uint8Array(await response.arrayBuffer());
    const base64 = encode(bytes);
    size += base64.length;
    if (size > MAX_BACKUP) throw Error('Tệp vượt giới hạn 50 MB.');
    const type = response.headers.get('Content-Type')?.split(';')[0] as Backup['files'][number]['type'];
    files.push({path, type, base64, sha256: await imageDigest(bytes)});
  }
  const data = parseBackup({...snapshot, files});
  const blob = new Blob([JSON.stringify(data)], {type: 'application/json'});
  if (blob.size > MAX_BACKUP) throw Error('Tệp vượt giới hạn 50 MB.');
  return {blob, fileCount: files.length};
}
