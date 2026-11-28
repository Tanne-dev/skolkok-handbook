'use client';
import LoadingStatus from './loading-status';
import {LocaleSwitch, useLocale} from './locale-provider';
import {APP_NAME, intlLocale, recipeDateLabel} from '../lib/locale';
import {IMAGE_FILE_ACCEPT,uploadImage} from '../lib/upload';
import {useEffect,useState} from 'react';
import {BookOpen,ChefHat,Plus,Camera,Calculator,Search,ArrowLeft,Trash2,GripVertical,Check,ImagePlus,Settings2,Utensils,Croissant,Salad,Save, X, ChevronUp,ChevronDown, CalendarDays,DatabaseBackup,MapPin,ChevronRight,UserRound,ShieldCheck,LayoutGrid,ListChecks,Leaf,Download} from 'lucide-react';
import ProfilePanel,{Avatar} from './profile-panel';
import {defaultProfile,Profile} from '../lib/profile';
import BackupPanel from './backup-panel';
import {recipeTransferSnapshotSchema} from '../lib/backup';
import {makeBackupFile} from '../lib/backup-client';
import {analysisIngredients, type RecipeAnalysis} from '../lib/recipe-analysis';
import {blank,categories,splitSteps,quantities,Recipe} from '../lib/recipe';
type Config={factors:string[];counts:number[];reserve:number};
async function api(path:string,method='GET',body?:unknown){const r=await fetch('/api/'+path,{method,headers:body?{'Content-Type':'application/json'}:undefined,body:body?JSON.stringify(body):undefined});const d:any=await r.json();if(!r.ok)throw new Error(d.error||'Không thể kết nối. Vui lòng thử lại.');return d;}
export default function Home({analysisEnabled}: {analysisEnabled: boolean}){
const {locale,t} = useLocale();
const [sameSize,setSameSize]=useState(false);
const [portionCount,setPortionCount]=useState(0);
const [profile,setProfile]=useState<Profile>(defaultProfile);
const [backupBusy,setBackupBusy]=useState(false);
const [shareDownload,setShareDownload]=useState<{url:string;name:string}|null>(null);
const [view,setView]=useState('library'),[filter,setFilter]=useState('Tất cả'),[recipes,setRecipes]=useState<Recipe[]>([]),[draft,setDraft]=useState<Recipe|null>(null),[query,setQuery]=useState(''),[config,setConfig]=useState<Config>({factors:['','',''],counts:[0,0,0],reserve:0}),[selected,setSelected]=useState(''),[error,setError]=useState(''),[notice,setNotice]=useState(''),[busy,setBusy]=useState(''),[loading,setLoading]=useState(true),[ocrLang,setOcrLang]=useState('swe'),[editing,setEditing]=useState(true),[checks,setChecks]=useState<number[]>([]);
async function load(){setLoading(true);setError('');try{const [r,c,p]=await Promise.all([api('recipes'),api('settings'),api('profile')]);setRecipes(r);setConfig(c);setProfile(p);}catch(e){setError((e as Error).message);}finally{setLoading(false);}}
useEffect(()=>{load();},[]);
useEffect(()=>()=>{if(shareDownload)URL.revokeObjectURL(shareDownload.url);},[shareDownload]);
function edit(p:Partial<Recipe>){setDraft(d=>d?{...d,...p}:d);}
function nav(v:string){if(busy)return;if(backupBusy){setError('Vui lòng chờ sao lưu hoặc khôi phục hoàn tất.');return;}if(draft&&editing&&!confirm(t("Rời công thức? Những thay đổi chưa lưu sẽ mất.")))return;setShareDownload(null);setDraft(null);setView(v);setError('');setNotice('');}
function open(r:Recipe,mode=false){setShareDownload(null);setDraft(structuredClone(r));setEditing(mode);setChecks([]);setError('');setNotice('');}
async function save(){if(!draft?.name.trim()){setError('Vui lòng nhập tên món.');return;}setBusy('Đang lưu…');setError('');try{await api('recipes','POST',draft);setRecipes(rs=>[draft,...rs.filter(r=>r.id!==draft.id)]);setEditing(false);setNotice('Đã lưu công thức.');}catch(e){setError((e as Error).message);}finally{setBusy('');}}
async function upload(file:File,target:'image'|'source'){setBusy('Đang tải ảnh…');setError('');try{const d=await uploadImage(file);edit(target==='image'?{image:d.url,imageGenerated:false}:{source:d.url});}catch(e){setError((e as Error).message);}finally{setBusy('');}}
async function readImage(){if(!draft?.source)return;setBusy('Đang tải bộ đọc ảnh…');setError('');let worker:any;try{if(!(window as any).Tesseract)await new Promise<void>((resolve,reject)=>{const script=document.createElement('script');script.src='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';script.onload=()=>resolve();script.onerror=()=>{script.remove();reject(new Error('Không tải được bộ đọc chữ. Kiểm tra kết nối mạng.'));};document.head.appendChild(script);});const {createWorker}=(window as any).Tesseract;worker=await createWorker(ocrLang,1,{logger:(m:any)=>{if(m.status==='recognizing text')setBusy('Đang đọc công thức '+Math.round(m.progress*100)+'%');}});const {data}=await worker.recognize(draft.source);if(!data.text.trim())throw new Error('Không đọc được chữ. Hãy chọn ảnh rõ hơn hoặc nhập thủ công.');edit({raw:data.text,steps:splitSteps(data.text),reviewed:false});setNotice('Đã đọc ảnh và tách bước nháp. Kiểm tra lại, xóa các dòng nguyên liệu khỏi bước nấu và bổ sung định lượng.');}catch(e){setError('Không đọc được ảnh: '+(e as Error).message);}finally{if(worker)await worker.terminate();setBusy('');}}
async function exportRecipe() {
  if (!draft || busy || editing) return;
  setBusy('Đang chuẩn bị tệp công thức…');
  setShareDownload(null);
  setNotice('');
  setError('');
  try {
    const snapshot = recipeTransferSnapshotSchema.parse({
      format: 'skolkok-recipe', version: 1, createdAt: new Date().toISOString(), recipes: [draft],
    });
    const {blob} = await makeBackupFile(snapshot,
      (index, count) => setBusy(`Đang đóng gói ảnh ${index}/${count}…`));
    const slug = draft.name.trim().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 60);
    setShareDownload({url: URL.createObjectURL(blob), name: `skolkok-${slug || 'cong-thuc'}.json`});
    setNotice('Tệp đã sẵn sàng. Bấm Tải tệp công thức để chia sẻ.');
  } catch (error) {
    setError((error as Error).message);
  } finally {
    setBusy('');
  }
}
function dishImageInput(recipe: Recipe) {
  const name = recipe.name.trim().slice(0, 500);
  const ingredients = recipe.ingredients.map(ingredient => ingredient.name.trim().slice(0, 500)).filter(Boolean).slice(0, 40);
  const steps = recipe.steps.map(step => step.trim().slice(0, 700)).filter(Boolean).slice(0, 12);
  return name && (ingredients.length || steps.length) ? {name, ingredients, steps} : null;
}

async function requestDishImage(recipeId: string, input: NonNullable<ReturnType<typeof dishImageInput>>) {
  setBusy('Đang tạo ảnh thành phẩm…');
  const result: {url: string} = await api('recipes/generate-image', 'POST', input);
  setDraft(current => current?.id === recipeId ? {
    ...current, image: result.url, imageGenerated: true,
  } : current);
}

async function generateDishImage() {
  if (!draft || busy) return;
  const input = dishImageInput(draft);
  if (!input) {
    setError('Nhập tên món và nguyên liệu hoặc bước nấu trước khi tạo ảnh.');
    return;
  }
  if (draft.image && !confirm(t("Tạo ảnh AI để thay ảnh thành phẩm trong bản nháp?"))) return;

  setError('');
  setNotice('');
  try {
    await requestDishImage(draft.id, input);
    setNotice('Đã thêm ảnh minh họa AI vào bản nháp. Bấm Lưu công thức để giữ ảnh.');
  } catch (error) {
    setError((error as Error).message);
  } finally {
    setBusy('');
  }
}

async function analyzeRecipe() {
  if (!draft || busy || (!draft.source && !draft.raw.trim())) return;
  if ((draft.ingredients.length || draft.steps.some(step => step.trim())) &&
    !confirm(t("Phân tích lại và thay danh sách nguyên liệu, bước nấu trong bản nháp?"))) return;
  const original = draft;
  setBusy('Đang phân tích công thức…');
  setError('');
  setNotice('');
  try {
    const result: RecipeAnalysis = await api('recipes/analyze', 'POST', {
      source: original.source, text: original.raw, locale,
    });
    if (!result.ingredients.length && !result.steps.length) {
      throw new Error(result.checks.join(' ') || 'Không tìm thấy công thức trong nội dung đã gửi.');
    }
    const analysisNotes = [
      result.nutritionNotes && t('Nhận xét dinh dưỡng (AI):') + ' ' + result.nutritionNotes,
      result.checks.length ? t('Cần kiểm tra:') + '\n' + result.checks.map(check => '• ' + check).join('\n') : '',
    ].filter(Boolean).join('\n\n');
    const changes = {
      name: original.name || result.name,
      base: original.base || (result.servings?.toString() ?? ''),
      ingredients: result.ingredients.length ? analysisIngredients(result) : original.ingredients,
      steps: result.steps.length ? result.steps : original.steps,
      analysisNotes,
      reviewed: false,
    };
    setDraft(current => current?.id === original.id ? {...current, ...changes} : current);

    const review = 'Kiểm tra số suất, đơn vị và thứ tự chế biến trước khi lưu.';
    if (original.image && !original.imageGenerated) {
      setNotice('Đã điền bản nháp và giữ ảnh thành phẩm hiện có. ' + review);
      return;
    }

    const imageInput = dishImageInput({...original, ...changes});
    if (!imageInput) {
      setNotice('Đã điền bản nháp. Bổ sung tên món rồi bấm Tạo ảnh thành phẩm bằng AI. ' + review);
      return;
    }

    try {
      await requestDishImage(original.id, imageInput);
      setNotice('Đã điền bản nháp và tạo ảnh minh họa AI. ' + review);
    } catch (error) {
      setNotice('Đã điền bản nháp. ' + review);
      setError((error as Error).message + ' Bạn có thể thử lại ở mục Ảnh thành phẩm.');
    }
  } catch (error) {
    setError((error as Error).message);
  } finally {
    setBusy('');
  }
}
const shown=recipes.filter(r=>(view!=='extras'||r.category!=='Món hằng ngày')&&(filter==='Tất cả'||r.category===filter)&&r.name.toLocaleLowerCase().includes(query.toLocaleLowerCase()));
const recipe=recipes.find(r=>r.id===selected),result=recipe?quantities(recipe,sameSize?['1','1','1']:config.factors,sameSize?[portionCount,0,0]:config.counts,config.reserve):null;
return <div className="app"><aside className="sidebar"><a className="brand" href="/" aria-label={t("Trang chủ {0}", APP_NAME)}><span className="brand-icon"><ChefHat size={27}/></span><span className="brand-name">{APP_NAME}<small>{t("SỔ TAY BẾP TRƯỜNG")}</small></span></a><p className="nav-label">{t("KHÔNG GIAN BẾP")}</p><nav><button className={view==='library'?'active':''} onClick={()=>nav('library')}><BookOpen size={20}/> {t("Món ăn hằng ngày")}</button><button className={view==='extras'?'active':''} onClick={()=>{nav('extras');setFilter('Tất cả');}}><Croissant size={20}/> {t("Bánh, sốt & salad")}</button><button className={view==='calculator'?'active':''} onClick={()=>nav('calculator')}><Calculator size={20}/> {t("Tính nguyên liệu")}</button><button className={view==='settings'?'active':''} onClick={()=>nav('settings')}><Settings2 size={20}/> {t("Định lượng trường")}</button><button className={view==='backup'?'active':''} onClick={()=>nav('backup')}><DatabaseBackup size={20}/> {t("Sao lưu & khôi phục")}</button></nav><div className="sidebar-bottom"><div className="school"><span className="flag"><MapPin size={20}/></span><div>{t("Bếp trường Malmö")}<small>{t("Grundskolan · Lớp 1–9")}</small></div></div><button className="sidebar-profile" onClick={()=>nav('profile')}><Avatar profile={profile}/><span><strong>{profile.name}</strong><small>{t("Hồ sơ của tôi")}</small></span><ChevronRight size={17}/></button></div></aside><div className="workspace"><header className="topbar"><span>{t("Sổ tay của bạn")} <span className="slash">/</span> {draft?t("Công thức"):view==='calculator'?t("Tính nguyên liệu"):view==='settings'?t("Cài đặt"):view==='backup'?'Sao lưu':view==='profile'?t("Hồ sơ"):t("Thư viện")}</span><div className="topbar-right"><LocaleSwitch disabled={!!busy||backupBusy}/><form action="/api/auth/logout" method="post"><button className="secondary" type="submit">{t("Đăng xuất")}</button></form><span className="private"><ShieldCheck size={16}/> {t("Sổ tay riêng tư")}</span><button className="topbar-profile" onClick={()=>nav('profile')} aria-label={t("Mở hồ sơ của tôi")}><Avatar profile={profile}/><span>{profile.name}</span><ChevronDown size={15}/></button></div></header><main>
{error&&<div className="alert error" role="alert">{t(error)} <button onClick={()=>setError('')} aria-label={t("Đóng thông báo")}><X size={16}/></button></div>}{notice&&<div className="alert success" role="status"><Check size={18}/>{t(notice)}</div>}<LoadingStatus message={busy} floating/>
{draft?<><button className="back" onClick={()=>nav(view)}><ArrowLeft size={17}/> {t("Về thư viện")}</button><div className="heading"><div><p className="eyebrow">{t(draft.category)} / {editing?t("BIÊN TẬP"):t("CÔNG THỨC")}</p><h1>{editing?(draft.name||t("Công thức mới")):draft.name}</h1></div><div className="actions">{editing?<button className="primary" disabled={!!busy} onClick={save}><Save size={18}/> {t("Lưu công thức")}</button>:<><button className="secondary" disabled={!!busy} onClick={exportRecipe}><Download size={18}/> {t("Xuất công thức này")}</button>{shareDownload&&<a className="secondary backup-download" href={shareDownload.url} download={shareDownload.name}>{t("Tải tệp công thức")}</a>}<button className="primary" disabled={!!busy} onClick={()=>{setShareDownload(null);setEditing(true);setNotice('');}}>{t("Chỉnh sửa")}</button></>}</div></div>
{editing?<fieldset className="editor-grid recipe-editor" disabled={!!busy}><div><section className="panel"><h2>{t("Thông tin món ăn")}</h2><label>{t("Tên món")}<input value={draft.name} onChange={e=>edit({name:e.target.value})} placeholder={t("Ví dụ: Cá nướng, sốt thì là")}/></label><div className="two"><label>{t("Nhóm món")}<select value={t(draft.category)} onChange={e=>edit({category:e.target.value})}>{categories.map(c=><option key={c} value={c}>{t(c)}</option>)}</select></label><label>{t("Ngày nấu")}<input type="date" value={draft.date} onChange={e=>edit({date:e.target.value})}/></label></div><label>{t("Ghi chú số lượng & lưu ý")}<textarea value={draft.notes} onChange={e=>edit({notes:e.target.value})} placeholder={t("Số suất thực tế, lượng thành phẩm, dị ứng hoặc lưu ý của bếp…")}/></label></section><section className="panel"><div className="section-title"><h2>{t("Nguyên liệu")}</h2><button className="text-button" onClick={()=>edit({ingredients:[...draft.ingredients,{name:'',amount:'',unit:'g'}]})}><Plus size={16}/> {t("Thêm")}</button></div><label>{t("Số suất của công thức gốc")}<input type="number" min="1" value={draft.base} onChange={e=>edit({base:e.target.value})} placeholder={t("Có thể cập nhật sau")}/></label><p className="muted">{t("Ghi nhất quán lượng nguyên liệu sống hoặc sau sơ chế trong ghi chú.")}</p>{draft.ingredients.map((i,n)=><div className="ingredient" key={n}><input aria-label={t("Nguyên liệu") + " "+(n+1)} placeholder={t("Tên nguyên liệu")} value={i.name} onChange={e=>edit({ingredients:draft.ingredients.map((v,j)=>j===n?{...v,name:e.target.value}:v)})}/><input aria-label={t("Khối lượng {0}", n+1)} type="number" min="0" step="any" placeholder={t("Lượng")} value={i.amount} onChange={e=>edit({ingredients:draft.ingredients.map((v,j)=>j===n?{...v,amount:e.target.value}:v)})}/><select aria-label={t("Đơn vị {0}", n+1)} value={i.unit} onChange={e=>edit({ingredients:draft.ingredients.map((v,j)=>j===n?{...v,unit:e.target.value}:v)})}>{['g','kg','ml','l','cái','quả','phần'].map(u=><option key={u} value={u}>{t(u)}</option>)}</select><button className="icon-button" aria-label={t("Xóa nguyên liệu")} onClick={()=>edit({ingredients:draft.ingredients.filter((_,j)=>j!==n)})}><Trash2 size={17}/></button></div>)}</section><section className="panel"><div className="section-title"><h2>{t("Quy trình ·")} {draft.steps.length} {t("bước")}</h2><button className="text-button" onClick={()=>edit({steps:[...draft.steps,'']})}><Plus size={16}/> {t("Thêm bước")}</button></div>{draft.steps.map((step,n)=><div className="step-editor" key={n}><span className="step-number">{n+1}</span><textarea aria-label={t("Bước {0}", n+1)} value={step} placeholder={t("Mô tả một thao tác rõ ràng…")} onChange={e=>edit({steps:draft.steps.map((s,i)=>i===n?e.target.value:s)})}/><div><button className="icon-button" aria-label={t("Đưa bước lên")} disabled={!n} onClick={()=>{const s=[...draft.steps];[s[n-1],s[n]]=[s[n],s[n-1]];edit({steps:s});}}><ChevronUp size={16}/></button><button className="icon-button" aria-label={t("Đưa bước xuống")} disabled={n===draft.steps.length-1} onClick={()=>{const s=[...draft.steps];[s[n+1],s[n]]=[s[n],s[n+1]];edit({steps:s});}}><ChevronDown size={16}/></button><button className="icon-button" aria-label={t("Xóa bước")} onClick={()=>edit({steps:draft.steps.filter((_,i)=>i!==n)})}><Trash2 size={16}/></button></div></div>)}<label className="checkbox"><input type="checkbox" checked={draft.reviewed} onChange={e=>edit({reviewed:e.target.checked})}/> {t("Tôi đã kiểm tra công thức và các bước nấu.")}</label></section></div><div><section className="panel photo-panel"><div className="section-title"><h2>{t("Ảnh thành phẩm")}</h2>{draft.image&&draft.imageGenerated&&<span className="pill">{t("Ảnh minh họa AI")}</span>}</div>{draft.image?<img className={draft.imageGenerated?'recipe-photo recipe-photo-ai':'recipe-photo'} src={draft.image} alt={t("Thành phẩm")}/>:<div className="photo-empty"><ImagePlus size={34}/><p>{t("Món ăn khi hoàn thành")}</p></div>}<label className="upload-button">{draft.image?t("Đổi ảnh"):t("Thêm ảnh thành phẩm")}<input type="file" accept={IMAGE_FILE_ACCEPT} disabled={!!busy} onChange={e=>{const file=e.target.files?.[0];e.target.value='';if(file)void upload(file,'image');}}/></label>{analysisEnabled&&<><button className="secondary full" onClick={generateDishImage}>{draft.imageGenerated?t("Tạo lại ảnh bằng AI"):t("Tạo ảnh thành phẩm bằng AI")}</button><p className="fine">{t("Gửi tên món, nguyên liệu và bước nấu đến OpenRouter. Mỗi lượt tạo ảnh dùng credit.")}</p></>}</section><section className="panel import-panel"><span className="pill">{t("TỪ ẢNH ĐẾN QUY TRÌNH")}</span><h2>{t("Nhập công thức từ ảnh")}</h2><p className="muted">{t("Chụp trang công thức rõ chữ để dễ đối chiếu. Hỗ trợ cả ảnh HEIC từ iPhone.")}</p><label className="upload-button"><Camera size={18}/> {draft.source?t("Đổi ảnh công thức"):t("Chọn hoặc chụp ảnh")}<input type="file" accept={IMAGE_FILE_ACCEPT} disabled={!!busy} onChange={e=>{const file=e.target.files?.[0];e.target.value='';if(file)void upload(file,'source');}}/></label>{draft.source&&<a href={draft.source} target="_blank" rel="noreferrer"><img className="source-thumb" src={draft.source} alt={t("Ảnh công thức gốc")}/></a>}<label>{t("Ngôn ngữ trên ảnh")}<select value={ocrLang} onChange={e=>setOcrLang(e.target.value)}><option value="swe">{t("Svenska · Tiếng Thụy Điển")}</option><option value="vie">{t("Tiếng Việt")}</option><option value="eng">{t("English")}</option></select></label><button className="secondary full" disabled={!draft.source||!!busy} onClick={readImage}>{t("Đọc chữ trong ảnh")}</button><label>{t("Văn bản hướng dẫn")}<textarea rows={8} value={draft.raw} onChange={e=>edit({raw:e.target.value})} placeholder={t("Hoặc dán công thức ở đây. Giữ phần cách làm, mỗi thao tác trên một dòng.")}/></label><button className="secondary full" disabled={!draft.raw.trim()} onClick={()=>{if(draft.steps.some(s=>s.trim())&&!confirm(t("Thay các bước hiện tại bằng văn bản này?")))return;edit({steps:splitSteps(draft.raw),reviewed:false});setNotice('Đã tách bước. Kiểm tra số lượng, đơn vị và thứ tự trước khi lưu.');}}>{t("Tách thành các bước")}</button><p className="fine">{t("Đọc chữ tự động có thể sai. Công cụ tách theo dòng, không tự suy luận kỹ thuật nấu. Nguyên liệu và định lượng nằm ở phần bên trái.")}</p>{analysisEnabled&&<><button className="primary full" disabled={(!draft.source&&!draft.raw.trim())||!!busy} onClick={analyzeRecipe}>{t("Phân tích bằng AI")}</button><p className="fine">{t("OpenRouter đọc công thức rồi tạo ảnh minh họa nếu bạn chưa có ảnh thật. Phân tích và tạo ảnh dùng credit.")}</p></>}{draft.analysisNotes&&<label>{t("Nhận xét và điểm cần kiểm tra")}<textarea rows={5} maxLength={12000} value={draft.analysisNotes} onChange={e=>edit({analysisNotes:e.target.value})}/></label>}</section></div></fieldset>:<div className="editor-grid"><div><section className="panel"><div className="section-title"><h2>{t("Quy trình thực hiện")}</h2><span className="pill">{draft.reviewed?t("Đã kiểm tra"):t("Bản nháp")}</span></div>{draft.steps.length?draft.steps.map((s,n)=><button key={n} className={'cook-step '+(checks.includes(n)?'done':'')} onClick={()=>setChecks(c=>c.includes(n)?c.filter(i=>i!==n):[...c,n])}><span className="step-number">{checks.includes(n)?<Check size={19}/>:n+1}</span><span>{s||t("Chưa có nội dung")}</span></button>):<p>{t("Chưa có bước nấu.")}</p>}<p className="fine">{t("Chạm vào từng bước để đánh dấu trong lần nấu này.")}</p></section><section className="panel"><h2>{t("Nguyên liệu")} {draft.base&&'· '+draft.base+" " + t("suất gốc")}</h2>{draft.ingredients.length?draft.ingredients.map((i,n)=><div className="ingredient-read" key={n}><span>{i.name}</span><strong>{i.amount||t("Chưa nhập")} {i.amount&&t(i.unit)}</strong></div>):<p className="muted">{t("Chưa cập nhật định lượng.")}</p>}</section></div><div><section className="panel">{draft.image?<img className={draft.imageGenerated?'recipe-photo recipe-photo-ai':'recipe-photo'} src={draft.image} alt={draft.name}/>:<div className="photo-empty"><Utensils size={40}/><p>{t("Chưa có ảnh thành phẩm")}</p></div>}{draft.image&&draft.imageGenerated&&<span className="pill">{t("Ảnh minh họa AI")}</span>}<h2>{t("Ghi chú của bếp")}</h2><p className="prewrap">{draft.notes||t("Chưa có ghi chú.")}</p>{draft.analysisNotes&&<><h2>{t("Nhận xét và điểm cần kiểm tra")}</h2><p className="prewrap">{draft.analysisNotes}</p></>}<p className="muted">{t("Ngày nấu:")} {recipeDateLabel(draft.date,locale)||t("Chưa chọn")}</p>{draft.source&&<a href={draft.source} target="_blank" rel="noreferrer">{t("Xem ảnh công thức gốc")}</a>}</section><button className="danger" disabled={!!busy} onClick={async()=>{if(!confirm(t("Xóa công thức này khỏi thư viện?")))return;setBusy('Đang xóa công thức…');setError('');try{await api('recipes?id='+encodeURIComponent(draft.id),'DELETE');setRecipes(r=>r.filter(v=>v.id!==draft.id));setShareDownload(null);setDraft(null);}catch(e){setError((e as Error).message);}finally{setBusy('');}}}><Trash2 size={16}/> {t("Xóa công thức")}</button></div></div>}</>:
view==='profile'?<ProfilePanel profile={profile} onSaved={p=>setProfile(p)}/>:view==='backup'?<BackupPanel onRestored={load} onBusy={setBackupBusy}/>:view==='settings'?<><div className="heading"><div><p className="eyebrow">{t("GRUNDSKOLAN · LỚP 1–9")}</p><h1>{t("Định lượng của trường")}</h1><p>{t("Cập nhật khi bạn có số liệu được trường sử dụng.")}</p></div></div><section className="panel narrow"><h2>{t("Hệ số suất ăn theo nhóm lớp")}</h2><p className="muted">{t("So với một suất của công thức gốc. Hệ số 1 nghĩa là bằng một suất gốc; 0,8 nghĩa là 80%. Đây là hệ số do bạn thiết lập, không phải tiêu chuẩn dinh dưỡng.")}</p>{['Lớp 1–3','Lớp 4–6','Lớp 7–9'].map((g,i)=><label key={g}>{t(g)}<input type="number" min="0.01" step="0.01" value={config.factors[i]} placeholder={t("Chưa thiết lập")} onChange={e=>setConfig(c=>({...c,factors:c.factors.map((f,j)=>j===i?e.target.value:f)}))}/></label>)}<button className="primary" disabled={!!busy} onClick={async()=>{setBusy('Đang lưu định lượng…');setError('');try{if(config.factors.some(f=>f!==''&&!(Number(f)>0)))throw new Error('Hệ số phải lớn hơn 0 hoặc để trống.');await api('settings','POST',config);setNotice('Đã lưu định lượng của trường.');}catch(e){setError((e as Error).message);}finally{setBusy('');}}}><Save size={18}/> {t("Lưu thiết lập")}</button></section></>:
view==='calculator'?<><div className="heading"><div><p className="eyebrow">{t("CHUẨN BỊ CHO BỮA ĂN")}</p><h1>{t("Tính nguyên liệu")}</h1><p>{t("Từ số học sinh đến lượng cần chuẩn bị.")}</p></div></div><div className="editor-grid"><section className="panel"><h2>{t("1. Chọn công thức")}</h2><label>{t("Món cần chuẩn bị")}<select value={selected} onChange={e=>setSelected(e.target.value)}><option value="">{t("Chọn một món đã lưu")}</option>{recipes.map(r=><option key={r.id} value={r.id}>{r.name}</option>)}</select></label><h2>{t("2. Số suất")}</h2><label>{t("Cách tính")}<select value={sameSize?'same':'school'} onChange={e=>setSameSize(e.target.value==='same')}><option value="school">{t("Theo hệ số từng nhóm lớp")}</option><option value="same">{t("Cùng cỡ với suất gốc")}</option></select></label>{sameSize?<label>{t("Số suất cần nấu")}<input type="number" min="0" step="1" value={portionCount} onChange={e=>setPortionCount(Math.max(0,Math.floor(Number(e.target.value))))}/></label>:<div className="three">{['Lớp 1–3','Lớp 4–6','Lớp 7–9'].map((g,i)=><label key={g}>{t(g)}<input type="number" min="0" step="1" value={config.counts[i]} onChange={e=>setConfig(c=>({...c,counts:c.counts.map((v,j)=>j===i?Math.max(0,Math.floor(Number(e.target.value))):v)}))}/><small>{t("Hệ số:")} {config.factors[i]||t("chưa nhập")}</small></label>)}</div>}<label>{t("Phần dự phòng (%)")}<input type="number" min="0" max="100" value={config.reserve} onChange={e=>setConfig(c=>({...c,reserve:Math.max(0,Number(e.target.value))}))}/></label><button className="text-button" onClick={()=>nav('settings')}><Settings2 size={17}/> {t("Cập nhật hệ số từng nhóm lớp")}</button></section><section className="panel calculation"><span className="eyebrow">{t("DANH SÁCH CHUẨN BỊ")}</span><h2>{sameSize?portionCount:config.counts.reduce((s,n)=>s+n,0)} <span>{t("suất cần nấu")}</span></h2>{!recipe?<p className="muted">{t("Chọn công thức để xem nguyên liệu.")}</p>:!result?<div className="alert">{sameSize?t("Cần nhập số suất gốc trong công thức."):t("Cần nhập số suất gốc và hệ số cho các nhóm có học sinh.")}</div>:!result.length?<p>{t("Chưa có nguyên liệu trong công thức.")}</p>:result.map((i,n)=><div className="ingredient-read" key={n}><span>{i.name||t("Nguyên liệu chưa đặt tên")}</span><strong>{i.total===null?t("Chưa có định lượng"):new Intl.NumberFormat(intlLocale(locale),{maximumFractionDigits:2}).format(i.total)+' '+t(i.unit)}</strong></div>)}<p className="fine">{t("Lượng gốc × tổng suất quy đổi ÷ số suất gốc × phần dự phòng. Thời gian nấu không tự nhân theo số suất.")}</p></section></div></>:
<><div className="heading"><div><p className="eyebrow">{t("THƯ VIỆN CÔNG THỨC")}</p><h1>{view==='extras'?t("Bánh, sốt & salad"):t("Thư viện công thức")}</h1><p>{view==='extras'?t("Những công thức nhỏ làm nên bữa ăn trọn vẹn."):t("Xin chào {0}, hôm nay bếp mình nấu gì?", profile.name)}</p></div><button className="primary" disabled={loading} onClick={()=>open(blank(view==='extras'?'Bánh':'Món hằng ngày'),true)}><Plus size={19}/> {t("Thêm công thức")}</button></div><div className="library-overview"><div><span className="overview-icon"><BookOpen size={21}/></span><span><strong>{view==='extras'?recipes.filter(r=>r.category!=='Món hằng ngày').length:recipes.length}</strong><small>{t("Công thức đã lưu")}</small></span></div><div><span className="overview-icon gold"><ListChecks size={21}/></span><span><strong>{recipes.filter(r=>r.reviewed&&(view!=='extras'||r.category!=='Món hằng ngày')).length}</strong><small>{t("Đã kiểm tra")}</small></span></div><div><span className="overview-icon blue"><LayoutGrid size={21}/></span><span><strong>{view==='extras'?'3':'4'}</strong><small>{t("Nhóm món ăn")}</small></span></div></div><div className="intro-card"><div className="intro-copy"><span className="eyebrow"><Camera size={15}/> {t("NHẬP CÔNG THỨC TỪ ẢNH")}</span><h2>{t("Từ trang giấy")}<br/>{t("đến bữa ăn ngon.")}</h2><p>{t("Lưu công thức yêu thích, chỉnh từng bước.")}<br/>{t("Sẵn sàng cho một ngày trong bếp.")}</p><button className="secondary" disabled={loading} onClick={()=>open(blank(view==='extras'?'Bánh':'Món hằng ngày'),true)}><Camera size={17}/> {t("Nhập từ ảnh")}</button></div><div className="intro-visual"><img src="/images/kitchen.webp" alt={t("Rau củ nướng và ngũ cốc trong bếp")}/><span className="image-caption"><Leaf size={14}/> {t("Cảm hứng cho bữa ăn mỗi ngày")}</span></div></div><div className="library-bar"><div className="tabs">{['Tất cả',...(view==='extras'?categories.slice(1):categories)].map(c=><button className={filter===c?'selected':''} key={c} onClick={()=>setFilter(c)}>{t(c)}</button>)}</div><label className="search"><Search size={18}/><input aria-label={t("Tìm công thức")} placeholder={t("Tìm tên món…")} value={query} onChange={e=>setQuery(e.target.value)}/></label></div><div className="section-title"><h2>{filter==='Tất cả'?t("Công thức của bạn"):t(filter)} <span className="count">{shown.length}</span></h2><span className="muted">{recipes.length} {t("công thức đã lưu")}</span></div>{loading?<div className="empty"><LoadingStatus message={t("Đang tải thư viện…")}/></div>:error?<div className="empty"><h2>{t("Chưa tải được thư viện")}</h2><button className="secondary" onClick={load}>{t("Thử lại")}</button></div>:shown.length?<div className="cards">{shown.map(r=><button className="recipe-card" key={r.id} onClick={()=>open(r)}>{r.image?<img src={r.image} alt={r.name}/>:<div className={'card-placeholder cat-'+categories.indexOf(r.category)}>{r.category==='Bánh'?<Croissant size={42}/>:r.category==='Salad'?<Salad size={42}/>:<Utensils size={42}/>}<span>{t("Chưa có ảnh thành phẩm")}</span></div>}<div className="card-content"><span className="eyebrow">{t(r.category)}</span><h2>{r.name}</h2><div className="card-meta"><span>{r.steps.filter(Boolean).length} {t("bước")}</span><span>{r.base?r.base+" " + t("suất gốc"):t("Chưa định lượng")}</span></div><div className="card-bottom"><span className={r.reviewed?'recipe-status reviewed':'recipe-status'}>{r.reviewed?<Check size={13}/>:<BookOpen size={13}/>} {r.reviewed?t("Đã kiểm tra"):t("Bản nháp")}</span><span className="recipe-date"><CalendarDays size={13}/>{recipeDateLabel(r.date,locale)}</span></div></div></button>)}</div>:<div className="empty"><div className="empty-icon"><ChefHat size={34}/></div><h2>{query?t("Chưa tìm thấy món này"):t("Trang đầu tiên của sổ tay bếp")}</h2><p>{query?t("Thử tìm với tên khác."):t("Thêm công thức đầu tiên bằng ảnh hoặc nhập thủ công. Bạn có thể bổ sung định lượng và ảnh thành phẩm sau.")}</p><button className="primary" onClick={()=>open(blank(view==='extras'?'Bánh':'Món hằng ngày'),true)}><Plus size={18}/> {t("Tạo công thức đầu tiên")}</button></div>}<div className="bottom-note"><span><Check size={16}/> {t("Công thức lưu trong sổ tay riêng của bạn")}</span><span>{t("Định lượng có thể bổ sung bất cứ lúc nào")}</span></div></>}
</main></div></div>;
}
