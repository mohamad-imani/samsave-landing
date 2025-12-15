import Image from "next/image";
import gold from "../../public/images/gold.png";

export default function FeatureCard() {
  return (
    <div
      dir="rtl"
      className="
        relative m-4 rounded-2xl p-6
        bg-navy/40 backdrop-blur-xl
        border border-white/10
        shadow-lg shadow-black/30
        flex flex-col items-center space-y-4
        transition-all duration-300 ease-out
        hover:bg-slate-900/70 hover:-translate-y-1 hover:shadow-xl
      "
    >
      {/* subtle glass highlight */}
      <div
        className="
        pointer-events-none absolute inset-0 rounded-2xl
        bg-gradient-to-br from-white/10 via-transparent to-transparent
      "
      />

      {/* content */}
      <div className="relative flex flex-col items-center space-y-4 text-slate-100">
        <div
          className="
          rounded-full p-3
          bg-wood/60 backdrop-blur
          border border-white/20
          transition-transform duration-300
          hover:scale-110
        "
        >
          <Image
            src={gold}
            alt="gold icon"
            width={64}
            height={64}
            className="opacity-90"
          />
        </div>

        <h2 className="text-xl font-bold tracking-wide text-center text-navy">
          سیستم داخلی ارسال پیام
        </h2>

        <p className="text-sm  text-center text-navy leading-relaxed">
          شما می‌توانید پیام مورد نظر خود را بصورت همگانی یا شخصی درون اپلیکیشن
          ارسال کنید.
        </p>
      </div>
    </div>
  );
}
