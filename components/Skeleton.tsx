import React from 'react';

export const ResultsSkeleton = () => {
  return (
    <div className="w-full max-w-4xl animate-pulse">
      {/* Search Header Skeleton */}
      <div className="h-4 bg-slate-800 w-1/4 rounded mb-8"></div>
      
      {/* Sources Skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-24 bg-slate-800 rounded-lg"></div>
        ))}
      </div>

      {/* Content Skeleton */}
      <div className="space-y-4">
        <div className="h-8 bg-slate-800 rounded w-3/4 mb-6"></div>
        <div className="h-4 bg-slate-800 rounded w-full"></div>
        <div className="h-4 bg-slate-800 rounded w-full"></div>
        <div className="h-4 bg-slate-800 rounded w-5/6"></div>
        <div className="h-32 bg-slate-800 rounded w-full my-6"></div>
        <div className="h-4 bg-slate-800 rounded w-full"></div>
        <div className="h-4 bg-slate-800 rounded w-4/5"></div>
      </div>
    </div>
  );
};