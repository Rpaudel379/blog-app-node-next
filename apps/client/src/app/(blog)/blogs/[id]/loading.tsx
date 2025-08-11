import { BlogLoader } from "@/modules/blog/components/blog-loader";

const DetailPageLoader = () => {
  return (
    <div className="overflow-y-hidden max-h-[85vh] md:px-10">
      <BlogLoader />
    </div>
  );
};

export default DetailPageLoader;
