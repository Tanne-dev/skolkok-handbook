import {redirect} from 'next/navigation';
import {requireOwner, AccessError} from '../lib/supabase/server';
import Handbook from './handbook';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const {user} = await requireOwner().catch(error => {
    if (error instanceof AccessError) redirect('/login');
    throw error;
  });
  return <Handbook ownerId={user.id} analysisEnabled={Boolean(process.env.OPENROUTER_API_KEY?.trim())}/>;
}
