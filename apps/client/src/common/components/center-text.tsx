import React from "react";

type Props = {
  children: React.ReactNode;
};

const CenterText = ({ children }: Props) => {
  return (
    <div className="h-[80vh] w-full flex justify-center flex-col text-center p-5 space-y-5">
      {children}
    </div>
  );
};

export default CenterText;
