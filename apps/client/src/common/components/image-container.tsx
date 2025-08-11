import { cn } from "@common/utils/utils";
import Image from "next/image";
import React from "react";

type Props = {
  src: string;
  width?: number | string;
  height?: number | string;
  alt?: string;
  className?: string;
  imageClassName?: string;
};

const ImageContainer = ({ src, alt, className, imageClassName }: Props) => {
  return (
    <div className={cn("relative w-fit", className)}>
      <Image
        src={src}
        width={500}
        height={500}
        alt={alt ?? ""}
        className={cn(
          "aspect-[16/9] w-full rounded-lg object-cover object-center sm:w-[260px]",
          imageClassName
        )}
      />
    </div>
  );
};

export default ImageContainer;
