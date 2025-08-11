import { JSONContent } from "novel";

export const isEditorEmpty = () => {
  try {
    const editorContent = form.getValues("description");
    if (!editorContent) {
      return true;
    }

    const jsonContent = JSON.parse(editorContent);
    const a = getTextFromEditor(jsonContent, 0);
    if (!a) return true;

    return false;
  } catch {
    return true;
  }
};

const getTextFromEditor = (
  editorContent: JSONContent,
  line: number
): string | undefined => {
  const content = editorContent.content?.[line]?.content;
  const text = content?.map((item) => item.text).join("");
  return text;
};
