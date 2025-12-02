"use client";

import { useState } from "react";
import toast from "react-hot-toast";

const Mainpage = () => {
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [click, setClick] = useState(false);

  async function fetchfacts() {
    try {
      setLoading(true);
      setError(false);
      setClick(true);
      const res = await fetch("https://meowfacts.herokuapp.com/");
      const data = await res.json();
      setInfo(data.data);
      setLoading(false);
      toast.success(`Here You Go..`, {
        style: {
          borderRadius: "8px",
          backgroundColor: "black",
          color: "orange",
        },
      });
    } catch (err) {
      console.log(`${err} failed to get facts`);
      setError(true);
      toast.error(`❌ oops ! 🫢 something went wrong  `, {
        style: {
          borderRadius: "10px",
          background: "#333",
          color: "#fff",
        },
      });
      setLoading(false);
    }
  }

  return (
    <div className=" bg-amber-300  mx-auto w-3xs h-auto flex items-center flex-col rounded-xl mt-[100px] shadow-2xl">
      <h2 className="mb-2.5 underline"> See Cat facts here ⬇️ </h2>

      <button
        className="bg-black text-amber-50 cursor-pointer rounded-2xl hover:bg-orange-700   w-[220px] p-2 mb-4 "
        onClick={fetchfacts}
      >
        {error
          ? "Click me"
          : loading
          ? "loading... "
          : click
          ? "Click Me For More Facts 🔍 "
          : "Click Me "}
      </button>

      <div>
        <p className="p-2.5 text-center text-shadow-2xs">{info}</p>
      </div>

      <p className="text-red-600 mb-5 cursor-no-drop">
        {error && "❌ დაფიქსირდა შეცდომა!!!"}
      </p>
    </div>
  );
};

export default Mainpage;
