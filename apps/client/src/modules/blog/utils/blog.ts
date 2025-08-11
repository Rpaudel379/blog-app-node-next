import { CONSTANTS } from "@/common/constants/constants";

export const renderTitle = (title: string): string => {
  if (title.length > CONSTANTS.BLOG.TITLE_LENGTH_THUMBNAIL) {
    return title.substring(0, CONSTANTS.BLOG.TITLE_LENGTH_THUMBNAIL) + "...";
  }
  return title;
};

export const renderDescription = (description: string): string => {
  if (description.length > CONSTANTS.BLOG.DESCRIPTION_LENGTH_THUMBNAIL) {
    return (
      description.slice(0, CONSTANTS.BLOG.DESCRIPTION_LENGTH_THUMBNAIL) + "..."
    );
  }
  return description;
};
