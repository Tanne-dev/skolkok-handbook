import {z} from 'zod';
import {requireOwner} from '../../../lib/supabase/server';
import {checked, failure, json, sameOrigin} from '../../../lib/storage';

const prefix = 'favorite:';
const updateSchema = z.object({id: z.string().uuid(), favorite: z.boolean()});

export async function GET() {
  try {
    const {client, user} = await requireOwner();
    const {data} = checked(await client.from('settings').select('id')
      .eq('owner_id', user.id).like('id', prefix + '%'));
    return json((data ?? []).map(row => row.id.slice(prefix.length)));
  } catch (error) {
    return failure(error);
  }
}

export async function POST(request: Request) {
  try {
    if (!sameOrigin(request)) return new Response('Forbidden', {status: 403});
    const {client, user} = await requireOwner();
    const parsed = updateSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return Response.json({error: 'Công thức không hợp lệ.'}, {status: 400});
    const {id, favorite} = parsed.data;
    const key = prefix + id;

    if (favorite) {
      const {data: recipe} = checked(await client.from('recipes').select('id')
        .eq('owner_id', user.id).eq('id', id).maybeSingle());
      if (!recipe) return Response.json({error: 'Công thức không hợp lệ.'}, {status: 404});
      checked(await client.from('settings').upsert({owner_id: user.id, id: key, data: true},
        {onConflict: 'owner_id,id', ignoreDuplicates: true}));
    } else {
      checked(await client.from('settings').delete().eq('owner_id', user.id).eq('id', key));
    }

    return json({id, favorite});
  } catch (error) {
    return failure(error);
  }
}
