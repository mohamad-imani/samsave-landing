import React from "react";

export default function HiwCard({ className, index }) {
  return (
    <div
      dir="rtl"
      className={` relative
        bg-navy text-stone-300 m-4 border-wood rounded-xl 
        flex flex-col space-y-3 p-5 justify-center items-center
        transition-transform transition-shadow duration-300 ease-in-out
        hover:scale-105 hover:shadow-xl
        ${className || ""}
      `}
    >
      <div className="absolute border rounded-full w-8 h-8 bg-darktan text-navy flex justify-center items-center font-bold text-lg animate-bounce -right-3 -top-3 ">
        {index}
      </div>
      <h2 className="font-bold text-xl">ثبت نام و ورود</h2>
      <p className="font-thin text-center">
        در ابتدا، کاربران می‌توانند با ثبت نام و ورود به اپلیکیشن، حساب کاربری
        خود را ایجاد کنند.
      </p>
    </div>
  );
}
