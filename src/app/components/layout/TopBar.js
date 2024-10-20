"use client";

import { useState } from "react";
import { MobileMenu } from "./MobileMenu";
import { StandardMenu } from "./StandardMenu";

export const TopBar = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-slate-50">
      <MobileMenu
        open={open}
        setOpen={(e) => {
          setOpen(e);
        }}
      />
      <StandardMenu
        open={open}
        setOpen={(e) => {
          setOpen(e);
        }}
      />
    </div>
  );
};
