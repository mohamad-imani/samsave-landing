import React from "react";
import Link from "next/link";
export default function Header() {
  return (
    <header className=" text-stone-200 sticky h-20 px-5 py-2 flex justify-between items-center border-b border-darktan shadow-2xl bg-navy">
      <div>
        <h1 className=" font-bold text-2xl">SAMSAVE</h1>
      </div>
      <nav>
        <div className="flex space-x-8 text-lg">
          <Link
            className="hover:text-wood transition-all delay-75 ease-in"
            href="#"
          >
            تماس با ما
          </Link>
          <Link
            className="hover:text-wood transition-all delay-75 ease-in"
            href="#"
          >
            چگونه کار می کند ؟
          </Link>
          <Link
            className="hover:text-wood transition-all delay-75 ease-in"
            href="#"
          >
            ویژگی ها
          </Link>
        </div>
      </nav>
    </header>
  );
}
