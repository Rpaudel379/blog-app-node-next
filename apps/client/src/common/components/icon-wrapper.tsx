import React from "react";
import { cn } from "@common/utils/utils";

type Props = {
  children: React.ReactNode;
  icon: React.ReactNode;
  className?: string;
  iconClassName?: string;
  onIconClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
};

export const IconWrapper = ({
  children,
  className,
  icon,
  iconClassName,
  onIconClick,
}: Props) => {
  return (
    <div className={cn("relative w-fit", className)}>
      <div className={cn("absolute z-10", iconClassName)} onClick={onIconClick}>
        {icon}
      </div>
      {children}
    </div>
  );
};
