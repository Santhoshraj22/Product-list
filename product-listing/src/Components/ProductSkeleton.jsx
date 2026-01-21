export default function ProductSkeleton() {
    return (
      <div className="bg-white rounded-xl shadow p-4 animate-pulse">
        <div className="h-40 bg-gray-300 rounded-lg mb-4" />
  
        <div className="h-4 bg-gray-300 rounded w-3/4 mb-2" />
        <div className="h-3 bg-gray-200 rounded w-full mb-2" />
        <div className="h-3 bg-gray-200 rounded w-5/6 mb-4" />
  
        <div className="h-4 bg-gray-300 rounded w-1/4" />
      </div>
    );
  }
  