"use client";
import { UserIcon } from "@heroicons/react/24/outline";
import { useSelector } from "react-redux";

export const ResultFindItems = () => {
  const recenze = useSelector((state) => state.recenze);

  if (!recenze.list.length) {
    return;
  }

  return (
    <div className="w-full px-10">
      <div className="flex flex-col items-center ">
        <div className="bg-zinc-50 px-6 py-14 rounded-xl w-full lg:w-1/2">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {recenze.searchField}
          </h2>
          <p className="mt-2 text-lg leading-8 text-gray-600">
            Learn how to grow your business with our expert advice.
          </p>
        </div>
      </div>
      <div className="mt-16 space-y-20 lg:mt-20 lg:space-y-20 w-full flex justify-center ">
        <div className="flex flex-col lg:flex-row lg:flex-wrap gap-3 w-full lg:w-3/4 justify-center">
          {recenze.list.map((post, idx) => (
            <div
              key={idx}
              className="relative bg-zinc-50 px-6 py-6 rounded-3xl isolate flex flex-col gap-8 lg:flex-row"
            >
              <div className="relative aspect-[16/9] sm:aspect-[2/1] lg:aspect-square lg:w-48 lg:shrink-0">
                <img
                  alt=""
                  src={
                    "https://images.unsplash.com/photo-1496128858413-b36217c2ce36?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=3603&q=80"
                  }
                  className="absolute inset-0 h-full w-full rounded-xl bg-gray-50 object-cover"
                />
                <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-gray-900/10" />
              </div>
              <div>
                <div className="flex items-center gap-x-4 text-xs">
                  <div className="text-gray-500">
                    {new Date(post.created).toLocaleDateString()}{" "}
                    {new Date(post.created).toLocaleTimeString()}
                  </div>
                </div>
                <div className="group relative max-w-xl">
                  <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
                    <a href={"#"}>
                      <span className="absolute inset-0" />
                      {post.title}
                    </a>
                  </h3>
                  <p className="mt-5 text-sm leading-6 text-gray-600">
                    {post.subtitle}
                  </p>
                </div>
                <div className="mt-6 flex border-t border-gray-900/5 pt-6">
                  <div className="relative flex items-center gap-x-4">
                    <UserIcon className="size-14 bg-zinc-100 text-zinc-400 p-2 rounded-full" />

                    <div className="text-sm leading-6">
                      <p className="font-semibold text-gray-900">
                        <a href={"#"}>
                          <span className="absolute inset-0" />
                          {post.firstname} {post.lastname}
                        </a>
                      </p>
                      <p className="text-gray-600">{post.userrole}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
