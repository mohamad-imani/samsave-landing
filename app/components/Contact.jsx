import React from "react";
import ContactCard from "./ContactCard";

export default function Contact() {
  return (
    <div className="mt-32 flex flex-col items-center text-navy">
      <h1 dir="rtl" className="font-bold text-5xl mb-10">
        تماس با ما{" "}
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
        <ContactCard index={1} phone={9008082} />
        <ContactCard
          index={2}
          address="استان گلستان، علی آباد کتول، چهارراه قصر، ساختمان بورس سکه حسینی، طبقه دوم

"
        />
        <ContactCard
          index={3}
          website="www.samsave.com"
          className="md:col-span-2 lg:col-span-1"
        />
      </div>
    </div>
  );
}
