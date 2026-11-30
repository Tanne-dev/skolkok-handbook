'use client';
import dynamic from 'next/dynamic';
import RevealImage from './reveal-image';
import DishPhoto from './dish-photo';
import LoadingStatus from './loading-status';
import {useLocale} from './locale-provider';
import {recipeDateLabel} from '../lib/locale';
import {IMAGE_FILE_ACCEPT,uploadImage} from '../lib/upload';
import {useCallback,useEffect,useRef,useState} from 'react';
import {ChefHat,Plus,Camera,Search,ArrowLeft,Trash2,Check,ImagePlus,Utensils,Save,X,ChevronUp,ChevronDown,Download,Heart,ShoppingBasket} from 'lucide-react';
import {defaultProfile,Profile} from '../lib/profile';
import {HandbookSidebar, HandbookTopbar, type HandbookView} from './handbook-navigation';
import type {RecipeActivityMode} from './recipe-activity';
import PortionPlanFields from './portion-plan-fields';
import RecipeNutrition from './recipe-nutrition';
import {portionCount, readPortionPlan, savePortionPlan, type PortionPlan} from '../lib/portion-plan';
import RecipeGrid, {recipeBatchSize} from './recipe-grid';
import {ingredientAmount} from '../lib/ingredient-display';
import {analysisIngredients, type RecipeAnalysis} from '../lib/recipe-analysis';
import {blank,categories,splitSteps,updateRecipe,Recipe} from '../lib/recipe';
const sectionLoading = () => <LoadingStatus message="Đang tải mục này…"/>;
const DinnerPanel = dynamic(() => import('./dinner-panel'), {loading: sectionLoading});
const BackupPanel = dynamic(() => import('./backup-panel'), {loading: sectionLoading});
const ProfilePanel = dynamic(() => import('./profile-panel'), {loading: sectionLoading});
const PortionCalculator = dynamic(() => import('./portion-calculator'), {loading: sectionLoading});
const RecipeActivity = dynamic(() => import('./recipe-activity'), {loading: sectionLoading});

async function api(path:string,method='GET',body?:unknown){const r=await fetch('/api/'+path,{method,headers:body?{'Content-Type':'application/json'}:undefined,body:body?JSON.stringify(body):undefined});const d:any=await r.json();if(!r.ok)throw new Error(d.error||'Không thể kết nối. Vui lòng thử lại.');return d;}
export default function Home({analysisEnabled, ownerId}: {analysisEnabled: boolean; ownerId: string}){
const {locale,t} = useLocale();
const [profile,setProfile]=useState<Profile>(defaultProfile);
const [backupBusy,setBackupBusy]=useState(false);
const [libraryFailed,setLibraryFailed]=useState(false);
const [shareDownload,setShareDownload]=useState<{url:string;name:string}|null>(null);
const [view,setView]=useState<HandbookView>('library'),[filter,setFilter]=useState('Tất cả'),[recipes,setRecipes]=useState<Recipe[]>([]),[draft,setDraft]=useState<Recipe|null>(null),[query,setQuery]=useState(''),[selected,setSelected]=useState(''),[error,setError]=useState(''),[notice,setNotice]=useState(''),[busy,setBusy]=useState(''),[loading,setLoading]=useState(true),[ocrLang,setOcrLang]=useState('swe'),[editing,setEditing]=useState(true),[checks,setChecks]=useState<number[]>([]);
const [activity, setActivity] = useState<RecipeActivityMode | null>(null);
const [plan, setPlan] = useState<PortionPlan>({dinner:'',lunchboxes:'0'});
const [planOpened, setPlanOpened] = useState(false);
const [visibleCount, setVisibleCount] = useState(recipeBatchSize);
const loadMore = useCallback(() => setVisibleCount(current => current + recipeBatchSize), []);
const favoritesRequest = useRef(false);
const [favorites, setFavorites] = useState<string[] | null>(null);
const [favoritesFailed, setFavoritesFailed] = useState(false);
const [favoritePending, setFavoritePending] = useState(false);
async function loadFavorites() {
  if (favoritesRequest.current) return;
  favoritesRequest.current = true;
  setFavoritesFailed(false);
  try {
    setFavorites(await api('favorites'));
  } catch {
    setFavoritesFailed(true);
  } finally {
    favoritesRequest.current = false;
  }
}
async function toggleFavorite(id: string) {
  if (!favorites || favoritePending) return;
  setFavoritePending(true);
  setError('');
  try {
    const result = await api('favorites', 'POST', {id, favorite: !favorites.includes(id)});
    setFavorites(current => {
      const remaining = (current ?? []).filter(item => item !== id);
      return result.favorite ? [...remaining, id] : remaining;
    });
  } catch (error) {
    setError((error as Error).message);
  } finally {
    setFavoritePending(false);
  }
}
async function load(){setLoading(true);setLibraryFailed(false);setError('');try{const [r,p]=await Promise.all([api('recipes'),api('profile')]);setRecipes(r);setProfile(p);}catch(e){setLibraryFailed(true);setError((e as Error).message);}finally{setLoading(false);}}
useEffect(()=>{load();},[]);
useEffect(()=>()=>{if(shareDownload)URL.revokeObjectURL(shareDownload.url);},[shareDownload]);
function edit(p:Partial<Recipe>){setDraft(d=>d?updateRecipe(d,p):d);}
function nav(v:HandbookView){if(busy)return;if(backupBusy){setError('Vui lòng chờ sao lưu hoặc khôi phục hoàn tất.');return;}if(draft&&editing&&!confirm(t("Rời công thức? Những thay đổi chưa lưu sẽ mất.")))return;setShareDownload(null);setActivity(null);setDraft(null);
if(v!==view){setFilter('Tất cả');setQuery('');setVisibleCount(recipeBatchSize);}
if(v==='favorites'&&!favorites)void loadFavorites();
setView(v);setError('');setNotice('');}
function open(r:Recipe,mode=false){setPlan(readPortionPlan(ownerId,r));setPlanOpened(false);if(!mode&&!favorites)void loadFavorites();setShareDownload(null);setActivity(null);setDraft(structuredClone(r));setEditing(mode);setChecks([]);setError('');setNotice('');}
function updatePlan(next: PortionPlan) {
  if (!draft) return;
  setPlan(next);
  savePortionPlan(ownerId, draft.id, next);
}

function addLunchbox() {
  setPlanOpened(true);
  const current = portionCount(plan.lunchboxes) ?? 0;
  if (current < Number.MAX_SAFE_INTEGER) updatePlan({...plan, lunchboxes: String(current + 1)});
}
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
    const [{recipeTransferSnapshotSchema},{makeBackupFile}] = await Promise.all([
      import('../lib/backup'),
      import('../lib/backup-client'),
    ]);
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
    setDraft(current => current?.id === original.id ? updateRecipe(current, changes) : current);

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
const searchable = (value: string) => value.toLocaleLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/g,'d');
const searchTerm = searchable(query.trim());
const shown = recipes.filter(recipe =>
  (view !== 'favorites' || favorites?.includes(recipe.id)) &&
  (filter === 'Tất cả' || recipe.category === filter) &&
  searchable(recipe.name).includes(searchTerm));
return <div className="app">
  <HandbookSidebar view={view} onNavigate={nav}/>
  <div className="workspace">
    <HandbookTopbar view={view} reading={!!draft} profile={profile} disabled={!!busy||backupBusy} onNavigate={nav}/>
    <main>
{error&&<div className="alert error" role="alert">{t(error)} <button onClick={()=>setError('')} aria-label={t("Đóng thông báo")}><X size={16}/></button></div>}{notice&&<div className="alert success" role="status"><Check size={18}/>{t(notice)}</div>}<LoadingStatus message={busy} floating/>
{draft ? activity ? <>
<h1>{draft.name}</h1>
<RecipeActivity key={`${draft.id}:${activity}`} recipe={draft} ownerId={ownerId} mode={activity} plan={plan} onPlanChange={updatePlan} onClose={()=>setActivity(null)}/>
</> : <><button className="back" onClick={()=>nav(view)}><ArrowLeft size={17}/> {t("Về thư viện")}</button><div className="heading"><div><p className="eyebrow">{t(draft.category)} / {editing?t("BIÊN TẬP"):t("CÔNG THỨC")}</p><h1>{editing?(draft.name||t("Công thức mới")):draft.name}</h1></div><div className="actions">{editing?<button className="primary" disabled={!!busy} onClick={save}><Save size={18}/> {t("Lưu công thức")}</button>:<><button className="secondary" disabled={!!busy} onClick={exportRecipe}><Download size={18}/> {t("Xuất công thức này")}</button>{shareDownload&&<a className="secondary backup-download" href={shareDownload.url} download={shareDownload.name}>{t("Tải tệp công thức")}</a>}<button className="secondary" disabled={!!busy} onClick={()=>{setShareDownload(null);setEditing(true);setNotice('');}}>{t("Chỉnh sửa")}</button></>}</div></div>
{!editing && <div className="recipe-action-bar">
  {draft.steps.some(step => step.trim()) && <button className="primary" type="button" onClick={()=>setActivity('cook')}>
    <ChefHat size={20} aria-hidden="true"/> {t('Bắt đầu nấu')}
  </button>}
  <button className="secondary" type="button" onClick={addLunchbox}>
    <Plus size={19} aria-hidden="true"/> {t('Thêm hộp cơm')}
  </button>
  {!!draft.ingredients.length && <button className="secondary" type="button" onClick={()=>setActivity('shopping')}>
    <ShoppingBasket size={19} aria-hidden="true"/> {t('Danh sách đi chợ')}
  </button>}
  <button className="secondary" type="button" aria-pressed={favorites?.includes(draft.id) ?? false}
    disabled={(!favorites && !favoritesFailed) || favoritePending}
    onClick={()=>favoritesFailed ? void loadFavorites() : void toggleFavorite(draft.id)}>
    <Heart size={19} aria-hidden="true"/> {t(favoritesFailed ? 'Thử lại' : 'Yêu thích')}
  </button>
</div>}
{!editing && (planOpened || Boolean(portionCount(plan.lunchboxes))) && <section className="panel recipe-portion-plan">
  <h2>{t('Bữa tối và hộp cơm')}</h2>
  <PortionPlanFields plan={plan} onChange={updatePlan}/>
  {Number(draft.base) <= 0 && <p className="muted">{t('Nhập số suất gốc trong công thức để tính lượng cho bữa tối và hộp cơm.')}</p>}
</section>}
{editing?<fieldset className="editor-grid recipe-editor" disabled={!!busy}><div><section className="panel"><h2>{t("Thông tin món ăn")}</h2><label>{t("Tên món")}<input value={draft.name} onChange={e=>edit({name:e.target.value})} placeholder={t("Ví dụ: Cá nướng, sốt thì là")}/></label><div className="two"><label>{t("Nhóm món")}<select value={t(draft.category)} onChange={e=>edit({category:e.target.value})}>{categories.map(c=><option key={c} value={c}>{t(c)}</option>)}</select></label><label>{t("Ngày nấu")}<input type="date" value={draft.date} onChange={e=>edit({date:e.target.value})}/></label></div><label>{t("Ghi chú số lượng & lưu ý")}<textarea value={draft.notes} onChange={e=>edit({notes:e.target.value})} placeholder={t("Số suất thực tế, lượng thành phẩm, dị ứng hoặc lưu ý của bếp…")}/></label></section><section className="panel"><div className="section-title"><h2>{t("Nguyên liệu")}</h2><button className="text-button" onClick={()=>edit({ingredients:[...draft.ingredients,{name:'',amount:'',unit:'g'}]})}><Plus size={16}/> {t("Thêm")}</button></div><label>{t("Số suất của công thức gốc")}<input type="number" min="1" value={draft.base} onChange={e=>edit({base:e.target.value})} placeholder={t("Có thể cập nhật sau")}/></label><p className="muted">{t("Ghi nhất quán lượng nguyên liệu sống hoặc sau sơ chế trong ghi chú.")}</p>{draft.ingredients.map((i,n)=><div className="ingredient" key={n}><input aria-label={t("Nguyên liệu") + " "+(n+1)} placeholder={t("Tên nguyên liệu")} value={i.name} onChange={e=>edit({ingredients:draft.ingredients.map((v,j)=>j===n?{...v,name:e.target.value,toTaste:undefined}:v)})}/><input aria-label={t("Khối lượng {0}", n+1)} type="number" min="0" step="any" placeholder={t(i.toTaste ? "Nêm vừa ăn" : "Lượng")} value={i.amount} onChange={e=>edit({ingredients:draft.ingredients.map((v,j)=>j===n?{...v,amount:e.target.value,toTaste:e.target.value ? undefined : v.toTaste}:v)})}/><select aria-label={t("Đơn vị {0}", n+1)} value={i.unit} onChange={e=>edit({ingredients:draft.ingredients.map((v,j)=>j===n?{...v,unit:e.target.value}:v)})}>{['g','kg','ml','l','cái','quả','phần'].map(u=><option key={u} value={u}>{t(u)}</option>)}</select><button className="icon-button" aria-label={t("Xóa nguyên liệu")} onClick={()=>edit({ingredients:draft.ingredients.filter((_,j)=>j!==n)})}><Trash2 size={17}/></button></div>)}</section><section className="panel"><div className="section-title"><h2>{t("Quy trình ·")} {draft.steps.length} {t("bước")}</h2><button className="text-button" onClick={()=>edit({steps:[...draft.steps,'']})}><Plus size={16}/> {t("Thêm bước")}</button></div>{draft.steps.map((step,n)=><div className="step-editor" key={n}><span className="step-number">{n+1}</span><textarea aria-label={t("Bước {0}", n+1)} value={step} placeholder={t("Mô tả một thao tác rõ ràng…")} onChange={e=>edit({steps:draft.steps.map((s,i)=>i===n?e.target.value:s)})}/><div><button className="icon-button" aria-label={t("Đưa bước lên")} disabled={!n} onClick={()=>{const s=[...draft.steps];[s[n-1],s[n]]=[s[n],s[n-1]];edit({steps:s});}}><ChevronUp size={16}/></button><button className="icon-button" aria-label={t("Đưa bước xuống")} disabled={n===draft.steps.length-1} onClick={()=>{const s=[...draft.steps];[s[n+1],s[n]]=[s[n],s[n+1]];edit({steps:s});}}><ChevronDown size={16}/></button><button className="icon-button" aria-label={t("Xóa bước")} onClick={()=>edit({steps:draft.steps.filter((_,i)=>i!==n)})}><Trash2 size={16}/></button></div></div>)}<label className="checkbox"><input type="checkbox" checked={draft.reviewed} onChange={e=>edit({reviewed:e.target.checked})}/> {t("Tôi đã kiểm tra công thức và các bước nấu.")}</label></section><RecipeNutrition value={draft.nutrition} estimateRecipe={analysisEnabled?draft:undefined} onIngredientsChange={ingredients=>edit({ingredients})} onChange={nutrition=>edit({nutrition})}/></div><div><section className="panel photo-panel"><div className="section-title"><h2>{t("Ảnh thành phẩm")}</h2></div>{draft.image?<DishPhoto src={draft.image} name={draft.name || t("Ảnh thành phẩm")}><RevealImage className={draft.imageGenerated?'recipe-photo recipe-photo-ai':'recipe-photo'} src={draft.image} alt="" width={720} height={480} unoptimized/></DishPhoto>:<div className="photo-empty"><ImagePlus size={34}/><p>{t("Món ăn khi hoàn thành")}</p></div>}<label className="upload-button">{draft.image?t("Đổi ảnh"):t("Thêm ảnh thành phẩm")}<input type="file" accept={IMAGE_FILE_ACCEPT} disabled={!!busy} onChange={e=>{const file=e.target.files?.[0];e.target.value='';if(file)void upload(file,'image');}}/></label>{analysisEnabled&&<><button className="secondary full" onClick={generateDishImage}>{draft.imageGenerated?t("Tạo lại ảnh bằng AI"):t("Tạo ảnh thành phẩm bằng AI")}</button><p className="fine">{t("Gửi tên món, nguyên liệu và bước nấu đến OpenRouter. Mỗi lượt tạo ảnh dùng credit.")}</p></>}</section><section className="panel import-panel"><span className="pill">{t("TỪ ẢNH ĐẾN QUY TRÌNH")}</span><h2>{t("Nhập công thức từ ảnh")}</h2><p className="muted">{t("Chụp trang công thức rõ chữ để dễ đối chiếu. Hỗ trợ cả ảnh HEIC từ iPhone.")}</p><label className="upload-button"><Camera size={18}/> {draft.source?t("Đổi ảnh công thức"):t("Chọn hoặc chụp ảnh")}<input type="file" accept={IMAGE_FILE_ACCEPT} disabled={!!busy} onChange={e=>{const file=e.target.files?.[0];e.target.value='';if(file)void upload(file,'source');}}/></label>{draft.source&&<a href={draft.source} target="_blank" rel="noreferrer"><RevealImage className="source-thumb" src={draft.source} alt={t("Ảnh công thức gốc")} width={600} height={400} style={{height:"auto"}} unoptimized/></a>}<label>{t("Ngôn ngữ trên ảnh")}<select value={ocrLang} onChange={e=>setOcrLang(e.target.value)}><option value="swe">{t("Svenska · Tiếng Thụy Điển")}</option><option value="vie">{t("Tiếng Việt")}</option><option value="eng">{t("English")}</option></select></label><button className="secondary full" disabled={!draft.source||!!busy} onClick={readImage}>{t("Đọc chữ trong ảnh")}</button><label>{t("Văn bản hướng dẫn")}<textarea rows={8} value={draft.raw} onChange={e=>edit({raw:e.target.value})} placeholder={t("Hoặc dán công thức ở đây. Giữ phần cách làm, mỗi thao tác trên một dòng.")}/></label><button className="secondary full" disabled={!draft.raw.trim()} onClick={()=>{if(draft.steps.some(s=>s.trim())&&!confirm(t("Thay các bước hiện tại bằng văn bản này?")))return;edit({steps:splitSteps(draft.raw),reviewed:false});setNotice('Đã tách bước. Kiểm tra số lượng, đơn vị và thứ tự trước khi lưu.');}}>{t("Tách thành các bước")}</button><p className="fine">{t("Đọc chữ tự động có thể sai. Công cụ tách theo dòng, không tự suy luận kỹ thuật nấu. Nguyên liệu và định lượng nằm ở phần bên trái.")}</p>{analysisEnabled&&<><button className="primary full" disabled={(!draft.source&&!draft.raw.trim())||!!busy} onClick={analyzeRecipe}>{t("Phân tích bằng AI")}</button><p className="fine">{t("OpenRouter đọc công thức rồi tạo ảnh minh họa nếu bạn chưa có ảnh thật. Phân tích và tạo ảnh dùng credit.")}</p></>}{draft.analysisNotes&&<label>{t("Nhận xét và điểm cần kiểm tra")}<textarea rows={5} maxLength={12000} value={draft.analysisNotes} onChange={e=>edit({analysisNotes:e.target.value})}/></label>}</section></div></fieldset>:<div className="editor-grid"><div><section className="panel"><div className="section-title"><h2>{t("Quy trình thực hiện")}</h2><span className="pill">{draft.reviewed?t("Đã kiểm tra"):t("Bản nháp")}</span></div>{draft.steps.length?draft.steps.map((s,n)=><button key={n} className={'cook-step '+(checks.includes(n)?'done':'')} onClick={()=>setChecks(c=>c.includes(n)?c.filter(i=>i!==n):[...c,n])}><span className="step-number">{checks.includes(n)?<Check size={19}/>:n+1}</span><span>{s||t("Chưa có nội dung")}</span></button>):<p>{t("Chưa có bước nấu.")}</p>}<p className="fine">{t("Chạm vào từng bước để đánh dấu trong lần nấu này.")}</p></section><section className="panel"><h2>{t("Nguyên liệu")} {draft.base&&'· '+draft.base+" " + t("suất gốc")}</h2>{draft.ingredients.length?draft.ingredients.map((i,n)=><div className="ingredient-read" key={n}><span>{i.name}</span><strong>{i.amount ? ingredientAmount(Number(i.amount), i.unit, locale) : t(i.toTaste ? "Nêm vừa ăn" : "Chưa nhập")}</strong></div>):<p className="muted">{t("Chưa cập nhật định lượng.")}</p>}</section><RecipeNutrition value={draft.nutrition}/></div><div><section className="panel">{draft.image?<DishPhoto src={draft.image} name={draft.name || t("Ảnh thành phẩm")}><RevealImage className={draft.imageGenerated?'recipe-photo recipe-photo-ai':'recipe-photo'} src={draft.image} alt="" width={720} height={480} unoptimized/></DishPhoto>:<div className="photo-empty"><Utensils size={40}/><p>{t("Chưa có ảnh thành phẩm")}</p></div>}<h2>{t("Ghi chú của bếp")}</h2><p className="prewrap">{draft.notes||t("Chưa có ghi chú.")}</p>{draft.analysisNotes&&<><h2>{t("Nhận xét và điểm cần kiểm tra")}</h2><p className="prewrap">{draft.analysisNotes}</p></>}<p className="muted">{t("Ngày nấu:")} {recipeDateLabel(draft.date,locale)||t("Chưa chọn")}</p>{draft.source&&<a href={draft.source} target="_blank" rel="noreferrer">{t("Xem ảnh công thức gốc")}</a>}</section><button className="danger" disabled={!!busy} onClick={async()=>{if(!confirm(t("Xóa công thức này khỏi thư viện?")))return;setBusy('Đang xóa công thức…');setError('');try{await api('recipes?id='+encodeURIComponent(draft.id),'DELETE');setRecipes(r=>r.filter(v=>v.id!==draft.id));setShareDownload(null);setDraft(null);}catch(e){setError((e as Error).message);}finally{setBusy('');}}}><Trash2 size={16}/> {t("Xóa công thức")}</button></div></div>}</>:
view==='profile'?<ProfilePanel profile={profile} onSaved={p=>setProfile(p)}/>:view==='backup'?<BackupPanel onRestored={load} onBusy={setBackupBusy}/>:view==='dinner'?<DinnerPanel recipes={recipes} loading={loading} failed={libraryFailed} onRetry={load} onOpen={open}/>:
view==='calculator'?<PortionCalculator recipes={recipes} selected={selected} onSelect={setSelected}/>:
<>
  <div className="heading">
    <h1>{t(view === 'favorites' ? 'Yêu thích' : 'Thư viện công thức')}</h1>
    {view === 'library' && <button type="button" className="primary" disabled={loading}
      onClick={()=>open(blank(),true)}><Plus size={19} aria-hidden="true"/> {t('Thêm công thức')}</button>}
  </div>
  <label className="search library-search-first">
    <Search size={18} aria-hidden="true"/>
    <input aria-label={t('Tìm công thức')} placeholder={t('Tìm tên món…')} value={query} onChange={event=>{setQuery(event.target.value);setVisibleCount(recipeBatchSize);}}/>
  </label>
  <div className="library-quick-filters">
    <div className="tabs">{['Tất cả', ...categories].map(category=>
      <button type="button" className={filter===category?'selected':''} key={category}
        aria-pressed={filter===category} onClick={()=>{setFilter(category);setVisibleCount(recipeBatchSize);}}>{t(category)}</button>)}</div>
  </div>
  <div className="section-title">
    <h2>{filter==='Tất cả'?t('Công thức của bạn'):t(filter)} <span className="count">{shown.length}</span></h2>
  </div>
  {loading || (view === 'favorites' && !favorites && !favoritesFailed)
    ? <div className="empty"><LoadingStatus message={t('Đang tải thư viện…')}/></div>
    : libraryFailed ? <div className="empty"><h2>{t('Chưa tải được thư viện')}</h2>
      <button className="secondary" onClick={load}>{t('Thử lại')}</button></div>
    : view === 'favorites' && favoritesFailed ? <div className="empty"><h2>{t('Chưa tải được món yêu thích')}</h2>
      <button className="secondary" onClick={loadFavorites}>{t('Thử lại')}</button></div>
    : shown.length ? <RecipeGrid recipes={shown} visibleCount={visibleCount} onMore={loadMore} onOpen={open}/> : <div className="empty">
      {query.trim() || filter !== 'Tất cả'
        ? <p>{t('Chưa tìm thấy món này')}</p>
        : view === 'favorites' ? <p>{t('Mở một công thức rồi bấm Yêu thích để lưu món tại đây.')}</p>
        : <p>{t('Trang đầu tiên của sổ tay bếp')}</p>}
    </div>}
</>}

</main></div></div>;
}
