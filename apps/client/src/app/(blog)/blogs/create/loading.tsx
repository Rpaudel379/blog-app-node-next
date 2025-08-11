import { Skeleton } from "@/common/components/ui/skeleton";

const Loader = () => {
  return (
    <div className="space-y-5 md:max-w-2/3 mx-auto mt-10 overflow-y-hidden">
      <div className="flex justify-end">
        <Skeleton className="w-[100px] h-8" />
      </div>
      <Skeleton className="w-full h-[75vh]" />
    </div>
  );
};

export default Loader;
