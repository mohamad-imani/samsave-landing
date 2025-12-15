import React from "react";
import HiwCard from "./HiwCard";

export default function Hiw() {
  return (
    <div className="mt-32 flex flex-col items-center text-navy">
      <h1 dir="rtl" className="font-bold text-5xl mb-10">
        چگونه کار می کند ؟
      </h1>

      <div
        dir="rtl"
        className="
        grid gap-6
        grid-cols-1 
        md:grid-cols-2 md:grid-rows-2
        lg:grid-cols-3 lg:grid-rows-0
      "
      >
        <HiwCard index={1} />
        <HiwCard index={2} />
        <HiwCard index={3} className="md:col-span-2 lg:col-span-1" />
      </div>
    </div>
  );
}
