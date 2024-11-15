"use client";

import { handleOpenNotification } from "@/store/features/notification/notificationSlice";
import { Transition } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/20/solid";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export const Notification = ({ open }) => {
  const dispatch = useDispatch();
  const notificationTemplate = useSelector(
    (state) => state.notificationState.template
  );

  useEffect(() => {
    if (open) {
      const timeOut = setTimeout(() => {
        dispatch(handleOpenNotification(false));
        clearTimeout(timeOut);
      }, 3000);
      return;
    }
  }, [open]);

  return (
    <div
      aria-live="assertive"
      className="z-50 pointer-events-none fixed inset-0 flex items-end px-4 py-6 sm:items-start sm:p-6"
    >
      <div className="flex w-full flex-col items-center space-y-4 sm:items-end">
        {/* Notification panel, dynamically insert this into the live region when it needs to be displayed */}
        <Transition show={open}>
          <div className="pointer-events-auto w-full max-w-sm rounded-lg bg-white shadow-lg ring-1 ring-black/5 transition data-[closed]:data-[enter]:translate-y-2 data-[enter]:transform data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-100 data-[enter]:ease-out data-[leave]:ease-in data-[closed]:data-[enter]:sm:translate-x-2 data-[closed]:data-[enter]:sm:translate-y-0">
            <div className="p-4 relative">
              <div className="absolute right-3 flex justify-end w-full shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    dispatch(handleOpenNotification(false));
                  }}
                  className="inline-flex rounded-md text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                >
                  <span className="sr-only">Close</span>
                  <XMarkIcon aria-hidden="true" className="size-5" />
                </button>
              </div>
              <div className="flex items-start">
                {!!notificationTemplate && notificationTemplate()}
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  );
};
