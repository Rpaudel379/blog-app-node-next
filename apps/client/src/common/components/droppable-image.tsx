import React, { DragEvent, useRef } from "react";
import { Label } from "@common/components/ui/label";
import { Input } from "@common/components/ui/input";
import { Button } from "@common/components/ui/button";

type Props = {
  onFileChange: (file: File) => void;
};

export const DroppableImage = ({ onFileChange }: Props) => {
  const ref = useRef<HTMLDivElement>(null);

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    ref.current?.classList.add("bg-gray-200");
    ref.current?.classList.add("opacity-75");
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    ref.current?.classList.remove("bg-gray-200");
    ref.current?.classList.remove("opacity-75");
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    ref.current?.classList.remove("bg-gray-200");
    ref.current?.classList.remove("opacity-75");
    const file = e.dataTransfer.files?.[0];
    handleImage(file);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    // reset the value
    e.target.value = "";
    handleImage(file);
  };

  const handleImage = (file?: File) => {
    if (file) {
      onFileChange(file);
    }
  };
  return (
    <div
      ref={ref}
      className="bg-gray-100 dark:bg-gray-950 dark:hover:bg-gray-900 py-10 rounded-sm max-w-lg border-dotted border-2 border-gray-700 relative cursor-pointer text-center space-y-5 "
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <p className="text-center text-slate-600 mx-24 ">
        Include a high-quality image in your story to make it more inviting to
        readers.
      </p>

      <div className="">
        <Button asChild className="">
          <Label htmlFor="imageUpload">Browse Files</Label>
        </Button>
        <Input
          type="file"
          id="imageUpload"
          hidden
          onChange={handleInputChange}
        />
      </div>
    </div>
  );
};
