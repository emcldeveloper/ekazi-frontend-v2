const ArticleCardSkeleton = () => {
  return (
    <div className="animate-pulse">
      <div className="aspect-video rounded-2xl bg-muted" />

      <div className="mt-4 flex items-center gap-4">
        <div className="h-3 w-20 rounded bg-muted" />
        <div className="h-3 w-16 rounded bg-muted" />
      </div>

      <div className="mt-3 space-y-2">
        <div className="h-5 w-full rounded bg-muted" />
        <div className="h-5 w-2/3 rounded bg-muted" />
      </div>
    </div>
  );
};

export default ArticleCardSkeleton;
