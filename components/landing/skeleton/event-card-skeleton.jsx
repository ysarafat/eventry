export function EventCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-md bg-[#242526] animate-pulse">
      <div className="relative w-full h-[300px] bg-gray-700" />

      <div className="p-3 space-y-2">
        {/* Title placeholder */}
        <div className="h-5 bg-gray-600 rounded w-3/4" />

        {/* Location */}
        <div className="h-4 bg-gray-600 rounded w-1/2" />

        {/* Interested / Going */}
        <div className="flex space-x-4 mt-1">
          <div className="h-4 bg-gray-600 rounded w-20" />
          <div className="h-4 bg-gray-600 rounded w-20" />
        </div>

        {/* Button placeholder */}
        <div className="h-10 bg-gray-700 rounded-md w-full mt-3" />
      </div>
    </div>
  );
}
