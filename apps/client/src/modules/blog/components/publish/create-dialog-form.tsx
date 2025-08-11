"use client";

import React from "react";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@components/ui/form";
import { Input } from "@components/ui/input";
import { Textarea } from "@components/ui/textarea";
import { useFormContext } from "react-hook-form";
import { DroppableImage } from "@/common/components/droppable-image";
import ImageContainer from "@/common/components/image-container";
import { IconWrapper } from "@/common/components/icon-wrapper";
import { X } from "lucide-react";

type Props = {
  submitButton: React.ReactNode;
  handleImageUpload: (file: File) => void;
  imageUrl: string | null;
  onImageReset: () => void;
};

export const CreateDialogForm = ({
  submitButton,
  handleImageUpload,
  imageUrl,
  onImageReset,
}: Props) => {
  const { control } = useFormContext();
  return (
    <div className="flex flex-col lg:flex-row gap-20 md:p-20">
      <div className="space-y-5">
        <h1 className="font-semibold text-xl">Story Preview</h1>
        <FormField
          control={control}
          name={"primaryImage"}
          render={() => (
            <FormItem>
              <FormMessage />
              <div className="relative">
                {imageUrl ? (
                  <IconWrapper
                    icon={<X />}
                    iconClassName="cursor-pointer right-0 text-slate-200 hover:text-slate-300"
                    onIconClick={onImageReset}
                  >
                    <ImageContainer
                      src={imageUrl}
                      alt="primaryImage"
                      className=""
                    />
                  </IconWrapper>
                ) : (
                  <DroppableImage onFileChange={handleImageUpload} />
                )}
              </div>
            </FormItem>
          )}
        />
        <div className="space-y-5">
          <FormField
            control={control}
            name={"title"}
            render={({ field }) => (
              <FormItem>
                {/* <FormLabel>Title</FormLabel> */}
                <FormControl>
                  <Textarea
                    placeholder="Write a preview title"
                    maxLength={100}
                    className="border-0 border-b-2 placeholder:font-bold placeholder:text-xl font-bold text-2xl"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />{" "}
          <FormField
            control={control}
            name={"excerpt"}
            render={({ field }) => (
              <FormItem>
                {/* <FormLabel>Sub Title</FormLabel> */}
                <FormControl>
                  <Textarea
                    placeholder="Write a preview sub title"
                    className="border-0 border-b-2 placeholder:font-semibold placeholder:text-lg font-semibold text-lg"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormDescription className="">
            <span className="font-bold">Note:</span> Changes here will affect
            how your blog appears in public places like Apps homepage.
          </FormDescription>
        </div>
      </div>

      <div className=" space-y-5">
        <h1>
          Publishing to: <span className="font-bold">Anish Paudel</span>
        </h1>
        <div>
          <FormField
            control={control}
            name={"category"}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Add category for your blog</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Add a category..."
                    className="rounded-none border-slate-400 p-6 focus:bg-slate-50"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div>
          <FormField
            control={control}
            name={"tags"}
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  {" "}
                  Add or change tags (up to 5) so readers know what your story
                  is about
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Add tags"
                    className="rounded-none border-slate-400 p-6 focus:bg-slate-50"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div></div>
        {submitButton}
      </div>
    </div>
  );
};
