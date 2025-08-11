import { Skeleton } from "@/common/components/ui/skeleton";

export const BlogLoader = () => {
  return (
    <div className="mt-10  mx-auto max-w-5xl space-y-12">
      <div className="space-y-5">
        <Skeleton className="rounded-lg h-10 w-full" />
        <div className="space-y-3">
          <Skeleton className="rounded-lg h-[250px] w-full" />
          <Skeleton className="rounded-lg h-10 w-full" />
          <Skeleton className="rounded-lg h-[100px] w-full" />
          <Skeleton className="rounded-lg h-5 w-full" />
          <Skeleton className="rounded-lg h-8 w-full" />
          <Skeleton className="rounded-lg h-[100px] w-full" />
          <Skeleton className="rounded-lg h-5 w-full" />
          <Skeleton className="rounded-lg h-8 w-full" />
        </div>{" "}
      </div>
    </div>
  );
};
