"use client";
import { cn } from "@/lib/utils";
import { useI18n } from "@/locales/client";
import React, { useRef } from "react";
import { useSelector } from "react-redux";

export const ModalAdding = () => {
  const t = useI18n();
  const createState = useSelector((state) => state.createRecenze);

  const title = useRef(createState.addingField);

  return (
    <div className="p-5 flex flex-col gap-4">
      <div>
        <h3 className="text-xl font-bold text-zinc-600 mb-3">
          {t("create.addPlaceholder")}
        </h3>
      </div>
      <div>
        <div className="mb-1 text-sm text-texts-basic-dim font-normal ">
          <label className="text-zinc-500">Firma / Sluzba</label>
        </div>
        <input
          className={cn(
            "relative flex w-full h-10 px-3 py-1 md:text-sm transition-all duration-300 border border-borders-basic-subdued bg-backgrounds-primary focus-visible:outline-none focus-visible:border-borders-basic-subdued focus-visible:ring-0 file:border-0 file:bg-backgrounds-primary file:text-sm placeholder:text-texts-basic-dim rounded-esm "
          )}
          type="text"
          name="title"
          id="title"
          ref={title}
          defaultValue={createState.addingField}
          placeholder={"Vypln nazov firmy alebo sluzby"}
        />
      </div>
      <div>
        <div className="mb-1 text-sm text-texts-basic-dim font-normal ">
          <label className="text-zinc-500">Konkretny nadpis recenzie</label>
        </div>
        <input
          className={cn(
            "relative flex w-full h-10 px-3 py-1 md:text-sm transition-all duration-300 border border-borders-basic-subdued bg-backgrounds-primary focus-visible:outline-none focus-visible:border-borders-basic-subdued focus-visible:ring-0 file:border-0 file:bg-backgrounds-primary file:text-sm placeholder:text-texts-basic-dim rounded-esm "
          )}
          type="text"
          name="title"
          id="title"
          ref={title}
          placeholder={"Strucny nadpis recenzie"}
        />
      </div>
      <div>
        <div className="mb-1 text-sm text-texts-basic-dim font-normal ">
          <label className="text-zinc-500">Opis</label>
        </div>
        <textarea
          className={cn(
            "relative flex w-full  px-3 py-1 md:text-sm transition-all duration-300 border border-borders-basic-subdued bg-backgrounds-primary focus-visible:outline-none focus-visible:border-borders-basic-subdued focus-visible:ring-0 file:border-0 file:bg-backgrounds-primary file:text-sm placeholder:text-texts-basic-dim rounded-esm "
          )}
          type="text"
          name="title"
          id="title"
          rows="7"
          cols={7}
          ref={title}
          placeholder={"Opis udalosti, ktore sa ti pacili / nepacili"}
        />
      </div>
    </div>
  );
};
