import { createBlogAction } from "@/common/services/actions/blog/blog";
import { BlogForm } from "@/modules/blog/components/BlogForm";

const CreateBlogPage = async () => {
  return <BlogForm onSubmit={createBlogAction} submitText="Publish" />;
};

export default CreateBlogPage;
