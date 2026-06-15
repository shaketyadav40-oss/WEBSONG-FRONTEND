const LoadingSkeleton = ({ rows = 4 }) => (
  <div className="space-y-4">
    {Array.from({ length: rows }).map((_, index) => (
      <div key={index} className="h-24 w-full overflow-hidden rounded-[28px] bg-gradient-to-r from-white/3 via-white/6 to-white/3">
        <div className="h-full w-full animate-pulse bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>
    ))}
  </div>
);

export default LoadingSkeleton;
