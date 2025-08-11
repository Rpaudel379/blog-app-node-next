"use client"; // Error boundaries must be Client Components

import { Button } from "@/common/components/ui/button";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="h-[80vh] w-full flex justify-center flex-col text-center p-5 space-y-10 text-2xl md:text-5xl">
      <p>500</p>
      <p>Something went wrong</p>
      <div>
        <Button
          onClick={
            // Attempt to recover by trying to re-render the segment
            () => reset()
          }
        >
          Try again
        </Button>
      </div>
    </div>
  );
}
