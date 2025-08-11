import { badgeVariants } from "@/common/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/common/components/ui/card";
import { Separator } from "@/common/components/ui/separator";
import { CategoryDTO, ImageMetadataDTO, TagDTO } from "@packages/dto";
import Image from "next/image";
import Link from "next/link";
import React from "react";

import { formatDate } from "@/common/utils/date-formatter";
import { renderDescription, renderTitle } from "../../utils/blog";
import { ArrowRight } from "lucide-react";

type Props = {
  title: string;
  excerpt?: string;
  updatedAt: Date;
  primaryImage: ImageMetadataDTO | null;
  category: CategoryDTO | null;
  tags?: TagDTO[];
  id: string;
};

const BlogCard = ({
  id,
  category,
  excerpt,
  primaryImage,
  title,
  updatedAt,
  tags,
}: Props) => {
  return (
    <Card className="overflow-hidden border-0 bg-transparent shadow-none">
      <div className="flex flex-col gap-4 sm:flex-row">
        <CardContent className="px-0 md:px-6">
          <div className="shrink-0">
            <Link
              href={`/blogs/${id}`}
              className="block transition-opacity duration-200 hover:opacity-90"
            >
              <Image
                src={primaryImage?.url}
                width={500}
                height={500}
                alt={title}
                className="aspect-[16/9] w-full rounded-lg object-cover object-center sm:w-[260px]"
              />
            </Link>
          </div>
        </CardContent>
        <div className="flex-1 space-y-3">
          <CardHeader className="px-0 md:px-6">
            <div className="flex items-center gap-4 text-sm text-muted-foreground ">
              <Link
                href={`#${category?.name}`}
                className={badgeVariants({
                  variant: "secondary",
                  className: "z-30",
                })}
              >
                {category?.name}
              </Link>
              <span>Anish Paudel</span>
              <span>{formatDate(updatedAt)}</span>
            </div>
          </CardHeader>
          <CardContent className="px-0 md:px-6 space-y-2">
            <h3 className="text-xl leading-tight font-bold lg:text-2xl">
              <Link href={`/blogs/${id}`} className="hover:underline">
                {renderTitle(title)}
              </Link>
            </h3>
            <p className="text-base text-muted-foreground">
              {renderDescription(excerpt ?? "")}
            </p>
          </CardContent>
          <CardFooter className="px-0 md:px-6">
            <Link
              href={`/blogs/${id}`}
              className="inline-flex items-center text-primary hover:underline"
            >
              Read more
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </CardFooter>
        </div>
      </div>
    </Card>
  );
};

export default BlogCard;

// <div className="mb-10 flex sm:flex-row  sm:items-center hover:bg-accent flex-col-reverse relative">
// <Card className="border-0 shadow-none sm:flex-1/2 hover:bg-accent">
//   <CardHeader>
//     <div className="flex space-x-5 mb-5">
//       <p className="text-muted-foreground text-sm">
//         {formatDate(updatedAt)}
//       </p>
//       <Link
//         href={"#marketing"}
//         className={badgeVariants({
//           variant: "secondary",
//           className: "z-30",
//         })}
//       >
//         {category?.name}
//       </Link>
//     </div>
//     <CardTitle>
//       <Link className="" href={`/blogs/${id}`}>
//         <span className="absolute inset-0 z-10"></span>
//         <p className=" truncate">{renderTitle(title)}</p>
//       </Link>
//     </CardTitle>
//     <CardDescription>{renderDescription(excerpt ?? "")}</CardDescription>
//   </CardHeader>
//   <CardContent>
//     {/* <p>ccc</p> */}
//     <Separator />
//   </CardContent>
//   <CardFooter>
//     <div className="flex items-center space-x-3">
//       <div className="rounded-full h-10 w-10">
//         <Image
//           alt="profile"
//           src={
//             "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
//           }
//           height={50}
//           width={50}
//           className="h-full w-full rounded-full"
//         />
//       </div>
//       <div>
//         <h1 className="font-semibold text-lg">Michel Foster</h1>
//       </div>
//     </div>
//   </CardFooter>
// </Card>
// <div className="relative px-6 sm:flex-1/12 h-[250px] ">
//   <Image
//     alt="thumbnail"
//     src={primaryImage.url}
//     fill={true}
//     // height={500}
//     // width={500}
//     className="h-full w-full object-center object-contain rounded-lg
//     "
//   />
// </div>
// </div>
