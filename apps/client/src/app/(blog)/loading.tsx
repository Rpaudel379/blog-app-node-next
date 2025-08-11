import { Skeleton } from "@/common/components/ui/skeleton";
import React from "react";

const HomePageLoader = () => {
  return (
    <div className="overflow-y-hidden max-h-[85vh]">
      <ThumbnailLoader />
      <ThumbnailLoader />
      <ThumbnailLoader />
    </div>
  );
};

export default HomePageLoader;

const ThumbnailLoader = () => {
  return (
    <div className="mt-10 mx-auto max-w-5xl space-y-12">
      <div className="flex flex-col w-full gap-4 sm:flex-row space-y-5 md:space-x-10">
        <Skeleton className="h-[200px] w-full shrink-0 sm:w-[260px] rounded-xl" />
        <div className="flex flex-col space-y-5 flex-1">
          <div className="flex space-x-4">
            <Skeleton className="rounded-lg h-4 w-[80px] md:w-[100px]" />
            <Skeleton className="rounded-lg h-4 w-[80px] md:w-[100px]" />
            <Skeleton className="rounded-lg h-4 w-[80px] md:w-[100px]" />
          </div>
          <div className="space-y-5">
            <div className="space-y-1">
              <Skeleton className="rounded-lg h-3 w-full" />
              <Skeleton className="rounded-lg h-3 w-full" />
            </div>
            <div className="space-y-1">
              <Skeleton className="rounded-lg h-4 w-full" />
              <Skeleton className="rounded-lg h-4 w-full" />
              <Skeleton className="rounded-lg h-4 w-full" />
              <Skeleton className="rounded-lg h-4 w-full" />
              <Skeleton className="rounded-lg h-4 w-full" />
            </div>{" "}
          </div>
          <div>
            <Skeleton className="rounded-lg h-4 w-22" />
          </div>
        </div>
      </div>
    </div>
  );
};
