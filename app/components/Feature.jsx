import React from "react";
import FeatureCard from "./FeatureCard";

export default function Feature() {
  return (
    <div className="mt-32 flex flex-col items-center text-navy">
      <h1 className="font-bold text-5xl mb-10">ویژگی های برجسته</h1>

      {/* Grid container */}
      <div
        className="
        grid gap-6
        grid-cols-1 
        md:grid-cols-2 md:grid-rows-3
        lg:grid-cols-3 lg:grid-rows-2
      "
      >
        <FeatureCard />
        <FeatureCard />
        <FeatureCard />
        <FeatureCard />
        <FeatureCard />
        <FeatureCard />
      </div>
    </div>
  );
}
