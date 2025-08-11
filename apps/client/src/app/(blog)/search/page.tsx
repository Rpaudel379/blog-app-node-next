import { searchBlogs } from "@/common/services/api/blog/blog";
import { BlogPage } from "@/modules/blog/page/blog-page";
import { SearchParams } from "@packages/dto";

const SearchPage = async ({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) => {
  const params = await searchParams;
  return <BlogPage searchParams={params} getBlogs={searchBlogs} />;
};

export default SearchPage;
