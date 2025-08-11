import { fetchBlogs } from "@/common/services/api/blog/blog";
import { BlogPage } from "@/modules/blog/page/blog-page";
import { SearchParams } from "@packages/dto";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  return <BlogPage searchParams={params} getBlogs={fetchBlogs} />;
}
