import LoadingStatus from './loading-status';
import {APP_NAME} from '../lib/locale';

export default function Loading() {
  return (
    <main className="page-loading">
      <LoadingStatus message="Đang tải {0}…" value={APP_NAME} />
    </main>
  );
}
