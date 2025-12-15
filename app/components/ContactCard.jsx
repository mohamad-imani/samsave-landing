import Image from "next/image";
import phoneIcon from "../../public/images/phone.png";
import webIcon from "../../public/images/web.png";

const iconMap = {
  1: phoneIcon,
  3: webIcon,
};

export default function ContactCard({ index, phone, address, website }) {
  const value = index === 1 ? phone : index === 2 ? address : website;

  return (
    <div
      dir="rtl"
      className="
        m-4 rounded-2xl
        bg-black/40 backdrop-blur-2xl
        border border-white/10
        shadow-xl shadow-black/30
        p-6
        transition-all duration-300 ease-out
        hover:bg-black/50 hover:-translate-y-1 hover:shadow-2xl
      "
    >
      <div className="flex items-center gap-4 text-navy">
        {iconMap[index] && (
          <Image
            src={iconMap[index]}
            alt=""
            width={26}
            height={26}
            className="opacity-90"
          />
        )}

        <span className="text-lg font-light tracking-wide">{value}</span>
      </div>
    </div>
  );
}
