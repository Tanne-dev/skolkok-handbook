import {LocaleSwitch, LocaleText} from '../locale-provider';
import {APP_NAME} from '../../lib/locale';
import {configured} from '../../lib/supabase/server';
import LoginForm from './form';
export const dynamic='force-dynamic';
export default function Login(){return <main style={{maxWidth:480,margin:'8vh auto'}}><div className="panel"><div className="login-language"><LocaleSwitch/></div><h1>{APP_NAME}</h1><p><LocaleText text="Sổ tay bếp trường của bạn." /></p>{configured()?<LoginForm/>:<p role="status"><LocaleText text="Bản Vercel đang được kết nối dữ liệu. Bạn hãy tiếp tục sử dụng" /> <a href="https://skolkok-handbook.quachtienthanh92.chatgpt.site/"><LocaleText text="sổ tay hiện tại" /></a>.</p>}</div></main>;}
