import { Link } from "react-router-dom";
import { cloneElement } from "react";
import type { ReactElement } from "react"; // <- IMPORT TYPE

type IconProps = {
  children: ReactElement<{ className?: string }>; // ícone aceita className
  href?: string;
  mobile?: boolean;
  selected?: boolean;
};

export const HeaderIcon = ({ children, href, mobile, selected }: IconProps) => {
  const classes = `size-10 border border-primary rounded-sm flex items-center justify-center 
  cursor-pointer transition
  ${selected ? "bg-primary" : "hover:bg-primary/20"}
  ${mobile ? "block md:hidden" : ""}`;


  const iconWithColor = cloneElement(children, {
    className: `w-6 h-6 transition ${selected ? "text-base-100" : "text-primary"}`,
  });

  const content = <div className={classes}>{iconWithColor}</div>;

  if (href) {
    return <Link to={href}>{content}</Link>;
  }

  return content;
};
