import DetailPage from "@/modules/blog/page/detail";

const BlogDetailPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;

  return <DetailPage id={id} />;
};

export default BlogDetailPage;
