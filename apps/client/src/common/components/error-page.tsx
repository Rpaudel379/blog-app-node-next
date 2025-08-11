import React from "react";
import CenterText from "@components/center-text";

type Props = {
  message: string;
};

// nodejs generated error
const ErrorPage = ({ message }: Props) => {
  return (
    <CenterText>
      <p className="text-xl">Error</p>
      <p className="text-2xl md:text-5xl">{message}</p>
    </CenterText>
  );
};

export default ErrorPage;
