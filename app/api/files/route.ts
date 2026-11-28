import {AccessError, requireOwner} from '../../../lib/supabase/server';
import {BUCKET, checked, failure, json, sameOrigin} from '../../../lib/storage';

export async function POST(request: Request) {
  try {
    if (!sameOrigin(request)) throw new AccessError(403, 'Yêu cầu tải ảnh không hợp lệ.');

    const {client, user} = await requireOwner();
    const input = await request.json().catch(() => null) as {type?: string; size?: number} | null;
    if (!input || !['image/jpeg', 'image/png', 'image/webp'].includes(input.type ?? '') ||
      typeof input.size !== 'number' || !Number.isInteger(input.size) ||
      input.size <= 0 || input.size > 10 * 1024 * 1024) {
      throw new AccessError(400, 'Chọn ảnh HEIC, HEIF, JPG, PNG hoặc WebP, tối đa 10 MB.');
    }

    const {data: member} = checked(await client.from('skolkok_members')
      .select('user_id').eq('user_id', user.id).maybeSingle());
    if (!member) throw new AccessError(403, 'Tài khoản chưa được cấp quyền tải ảnh trong sổ tay.');

    const id = crypto.randomUUID();
    const {data, error} = await client.storage.from(BUCKET).createSignedUploadUrl(`${user.id}/${id}`);
    if (error) {
      const status = 'status' in error ? String(error.status) : '';
      const statusCode = 'statusCode' in error ? String(error.statusCode) : '';
      const code = 'code' in error && typeof error.code === 'string' && /^[a-z0-9_]+$/i.test(error.code)
        ? error.code : '';
      console.error('Recipe image signing rejected', {status, statusCode, code});
      if (status === '404' || statusCode === '404' || code === 'NoSuchBucket') {
        throw new AccessError(503, 'Không tìm thấy kho ảnh của sổ tay trong Supabase.');
      }
      if (status === '401' || status === '403' || statusCode === '401' || statusCode === '403') {
        throw new AccessError(403, 'Supabase từ chối quyền ghi vào kho ảnh của sổ tay.');
      }
      throw new AccessError(502, 'Supabase chưa cấp được đường dẫn tải ảnh. Vui lòng thử lại.');
    }
    return json({url: '/api/files/' + id, token: data.token, path: data.path});
  } catch (error) {
    return failure(error);
  }
}
