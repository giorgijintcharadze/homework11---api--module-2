"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchdata, fetchtester } from "../api/data";
import { useState } from "react";

const Quaery = () => {
  const [click, setClick] = useState(false);

  const { data, error, isLoading, refetch } = useQuery({
    queryKey: ["Catfacts"],
    queryFn: fetchtester,
    enabled: false,
  });

  function handleclick() {
    setClick(true);
    refetch();
  }

  return (
    <div className="bg-amber-400 p-4 mx-auto w-3xs h-auto flex items-center flex-col rounded-xl mt-[100px]">
      <h2 className="mb-2.5">See Cat facts here ⬇️</h2>

      <button
        className="bg-black text-amber-50 cursor-pointer rounded-2xl hover:bg-orange-700 w-[220px] p-2 mb-4"
        onClick={handleclick}
      >
        {error
          ? "click me"
          : isLoading
          ? "click me"
          : click
          ? "click for more facts 🚀"
          : "loading.."}
      </button>

      {error && <p className="text-red-600">❌ Something went wrong</p>}

      {data?.data && <p className="mt-2 font-semibold">{data.data}</p>}
    </div>
  );
};

export default Quaery;
