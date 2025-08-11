type FormatDate = string | Date;
import dayjs from "dayjs";

export const formatDate = (date: FormatDate): string => {
  return dayjs(date.toString()).format("MMM D, YYYY");
};
