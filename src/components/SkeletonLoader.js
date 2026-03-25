function SkeletonLoader() {
  return (
    <div>
      {[1,2,3,4,5].map(i => (
        <div key={i} className="skeleton-row"></div>
      ))}
    </div>
  );
}

export default SkeletonLoader;