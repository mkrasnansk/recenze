import React from "react";

export const BeforeLastAddedItem = () => {
  return (
    <div className="p-6 w-[180px] h-[340px]">
      <div className="flex flex-col gap-4">
        <div>
          <div className="w-[140px] h-[140px] lg:shrink-0">
            <div className="w-[140px] h-[140px] bg-gradient-to-l from-neutral-200 to-neutral-100 border border-neutral-300 border-l-0 rounded"></div>
          </div>
        </div>
        <div>
          <div className="rounded border border-neutral-300 border-l-0 w-[140px] h-[140px] bg-neutral-100">
            <div className="w-[140px] h-[140px]"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
