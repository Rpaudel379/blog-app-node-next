import { Editor } from "@/common/components/editor";
import ErrorPage from "@/common/components/error-page";
import { fetchBlogById } from "@/common/services/api/blog/blog";
import { notFound } from "next/navigation";

type Props = {
  id: string;
};

const DetailPage = async ({ id }: Props) => {
  const { message, status, data, statusCode } = await fetchBlogById(id);

  if (status === "failed" && statusCode === 404) return notFound();

  if (status !== "success") {
    return <ErrorPage message={message} />;
  }

  return (
    <div className="lg:max-w-2/3 mx-auto">
      <Editor initialContent={data?.description} editable={false} />
    </div>
  );
};

export default DetailPage;
