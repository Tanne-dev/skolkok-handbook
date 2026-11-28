import {createClient} from '@supabase/supabase-js';

const supportedTypes = ['image/jpeg', 'image/png', 'image/webp'];
const heicTypes = ['image/heic', 'image/heif'];
const maxImageBytes = 10 * 1024 * 1024;

export const IMAGE_FILE_ACCEPT = [...supportedTypes, ...heicTypes, '.heic', '.heif'].join(',');

function isHeicUpload(file: Blob) {
  return heicTypes.includes(file.type) ||
    (file instanceof File && /\.hei[cf]$/i.test(file.name));
}

export async function prepareImage(file: Blob): Promise<Blob> {
  if (file.size <= 0 || file.size > maxImageBytes) {
    throw Error('Chọn ảnh có dung lượng tối đa 10 MB.');
  }
  if (supportedTypes.includes(file.type)) return file;
  if (!isHeicUpload(file)) {
    throw Error('Chọn ảnh HEIC, HEIF, JPG, PNG hoặc WebP.');
  }

  let jpeg: Blob;
  try {
    const {heicTo} = await import('heic-to/csp');
    jpeg = await heicTo({blob: file, type: 'image/jpeg', quality: 0.92});
  } catch {
    throw Error('Không thể đọc ảnh HEIC này. Hãy thử một ảnh khác hoặc xuất ảnh sang JPG.');
  }
  if (!jpeg.size || jpeg.type !== 'image/jpeg') {
    throw Error('Không thể tạo ảnh JPG từ tệp HEIC này.');
  }
  if (jpeg.size > maxImageBytes) {
    throw Error('Ảnh JPG sau khi chuyển đổi vượt quá 10 MB. Hãy chọn ảnh nhỏ hơn.');
  }
  return jpeg;
}

export async function uploadImage(file: Blob) {
  const image = await prepareImage(file);
  const response = await fetch('/api/files', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({type: image.type, size: image.size}),
  });
  const result = await response.json() as {error?: string; path: string; token: string; url: string};
  if (!response.ok) throw Error(result.error || 'Không thể tải ảnh.');

  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
    auth: {persistSession: false, autoRefreshToken: false, detectSessionInUrl: false},
  });
  const {error} = await client.storage.from('skolkok-images')
    .uploadToSignedUrl(result.path, result.token, image, {contentType: image.type});
  if (error) throw Error('Tải ảnh chưa thành công. Vui lòng thử lại.');
  return {url: result.url};
}
