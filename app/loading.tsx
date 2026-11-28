import LoadingStatus from './loading-status';

export default function Loading() {
  return (
    <main className="page-loading">
      <LoadingStatus message="Đang tải Skolkök…" />
    </main>
  );
}
