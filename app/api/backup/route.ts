import {z} from 'zod';
import {requireOwner} from '../../../lib/supabase/server';
import {failure,sameOrigin,json,checked,BUCKET,fileId} from '../../../lib/storage';
import {snapshotSchema,recipeSchema} from '../../../lib/backup';
export async function GET() {
  try {
    const {client, user} = await requireOwner();
    const {data} = checked(await client.from('recipes').select('data')
      .eq('owner_id', user.id).order('updated', {ascending: false}));
    return json(snapshotSchema.parse({
      format: 'skolkok-backup', version: 1, createdAt: new Date().toISOString(),
      recipes: data!.map(recipe => recipe.data),
    }));
  } catch (error) {
    return failure(error);
  }
}
const restoreSchema = z.object({recipes: z.array(recipeSchema).max(500)});
export async function POST(r:Request){try{if(!sameOrigin(r))return new Response('Forbidden',{status:403});const {client,user}=await requireOwner();const raw=await r.text();if(raw.length>4*1024*1024)return Response.json({error:'Tệp chứa quá nhiều công thức cho một lần khôi phục (tối đa 4 MB nội dung, không tính ảnh). Hãy chia nhỏ tệp.'},{status:413});const data=restoreSchema.parse(JSON.parse(raw));if(new Set(data.recipes.map(v=>v.id)).size!==data.recipes.length)return Response.json({error:'Mã công thức bị trùng.'},{status:400});for(const path of new Set(data.recipes.flatMap(v=>[v.image,v.source]).filter(Boolean))){const result=await client.storage.from(BUCKET).exists(`${user.id}/${fileId(path)}`);if(result.error||!result.data)return Response.json({error:'Ảnh chưa được tải lên đầy đủ.'},{status:400});}const result=checked(await client.rpc('restore_skolkok',{recipe_rows:data.recipes}));return json({added:result.data});}catch(e){if(e instanceof z.ZodError||e instanceof SyntaxError)return Response.json({error:'Dữ liệu sao lưu không hợp lệ.'},{status:400});return failure(e);}}
