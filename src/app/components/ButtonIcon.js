import React from "react";
import * as HIcons from "@heroicons/react/24/outline";
import { cn } from "@/lib/utils";

export const ButtonIcon = ({
  icon,
  className,
  press,
  name,
  iconColor,
  iconClass,
  children,
  disabled,
  type = "submit",
  nameAtr = "",
  rightSide = false,
}) => {
  const { ...icons } = HIcons;
  const TheIcon = icon && icons[icon];

  return (
    <button
      aria-label="btn"
      name={nameAtr}
      type={type}
      value="button"
      onClick={press}
      disabled={disabled}
      className={cn(
        "flex items-center gap-2 outline-none disabled:cursor-not-allowed text-neutral-500",
        className
      )}
    >
      {!rightSide && !!icon && (
        <TheIcon
          className={cn("w-5 h-5", iconColor, iconClass)}
          aria-hidden="true"
        />
      )}
      {name && <span>{name}</span>}
      {children}
      {rightSide && !!icon && (
        <TheIcon
          className={cn("w-5 h-5", iconColor, iconClass)}
          aria-hidden="true"
        />
      )}
    </button>
  );
};
