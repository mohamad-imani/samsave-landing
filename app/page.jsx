import Image from "next/image";
import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className=" min-h-screen">
      <div className="flex flex-col space-y-10">
        <Header />
        <Main />
        <Footer />
      </div>
    </div>
  );
}
