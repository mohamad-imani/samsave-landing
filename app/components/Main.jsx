import Image from "next/image";
import React from "react";
import pic from "../../public/images/main-icon.png";
import Feature from "./Feature";
import Hiw from "./Hiw";
import Contact from "./Contact";
export default function Main() {
  return (
    <div className="mt-4">
      {/* main */}
      <div
        className="flex flex-col justify-center
      items-center p-2 text-navy space-y-3"
      >
        <h1 dir="rtl" className="font-bold text-5xl text-center m-10">
          راهی نو برای معامله ، راحت تر از همیشه
        </h1>
        <h3 dir="rtl" className="text-xl text-center ">
          با SAMSAVE، از این پس برای معاملات طلا به تماس تلفنی یا پیام‌های
          پراکنده نیازی ندارید. همه چیز در یک اپلیکیشن!
        </h3>
        <div className=" mt-10 ">
          <Image src={pic} width={400} height={400} alt="Coin Wallet Pic" />
        </div>
      </div>
      {/* feature */}
      <Feature />
      <Hiw />
      <Contact />
    </div>
  );
}
