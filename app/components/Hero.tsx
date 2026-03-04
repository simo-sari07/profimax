"use client";
import Image from "next/image";
import Link from "next/link";

const floatingIcons = [
  {
    src: "https://www.notion.com/_next/image?url=%2Ffront-static%2Fagents%2Fbook.png&w=96&q=75",
    alt: "book",
    style: "top-[22%] left-[4%]",
    size: 52,
    delay: "0s",
  },
  {
    src: "https://www.notion.com/front-static/agents/tasks/gmail.svg",
    alt: "gmail",
    style: "top-[52%] left-[3%]",
    size: 44,
    delay: "0.4s",
  },
  {
    src: "https://www.notion.com/front-static/agents/tasks/hubspot.svg",
    alt: "hubspot",
    style: "top-[72%] left-[7%]",
    size: 44,
    delay: "0.8s",
  },
  {
    src: "https://www.notion.com/_next/image?url=%2Ffront-static%2Fagents%2Ffiles-v2.png&w=96&q=75",
    alt: "files",
    style: "top-[84%] left-[15%]",
    size: 48,
    delay: "1.2s",
  },
  {
    src: "https://www.notion.com/_next/image?url=%2Ffront-static%2Fagents%2Fglobe.png&w=96&q=75",
    alt: "globe",
    style: "top-[22%] right-[4%]",
    size: 52,
    delay: "0.2s",
  },
  {
    src: "https://www.notion.com/_next/image?url=%2Ffront-static%2Fagents%2Fcheckmark.png&w=96&q=75",
    alt: "checkmark",
    style: "top-[40%] right-[3%]",
    size: 44,
    delay: "0.6s",
  },
  {
    src: "https://www.notion.com/_next/image?url=%2Ffront-static%2Fagents%2Flight_bulb.png&w=96&q=75",
    alt: "bulb",
    style: "top-[60%] right-[5%]",
    size: 48,
    delay: "1.0s",
  },
  {
    src: "https://www.notion.com/front-static/agents/tasks/slack.svg",
    alt: "slack",
    style: "top-[76%] right-[9%]",
    size: 44,
    delay: "1.3s",
  },
  {
    src: "https://www.notion.com/_next/image?url=%2Ffront-static%2Fagents%2Fapple.png&w=96&q=75",
    alt: "apple",
    style: "top-[88%] right-[4%]",
    size: 44,
    delay: "1.6s",
  },
];

const statsItems = [
  { src: "https://images.ctfassets.net/spoqsaf9291f/4MHGeZRO6fDOLPVyJsLoyQ/73cf5bcef2edb384dc8989ebddd7975e/Company_openai__Colorway_White.svg", alt: "OpenAI" },
  { src: "https://images.ctfassets.net/spoqsaf9291f/1DEacqNIZ316cGgB4hhZRL/d77ff0228469f25ee2c76af41ef2e6ac/Company_Ramp__Colorway_White.svg",   alt: "Ramp"   },
  { src: "https://images.ctfassets.net/spoqsaf9291f/OJRQbA3XzRNfCfMh3UWf4/76408a06d9d9a1ed52fcd109b264de80/Company_Cursor__Colorway_White.svg", alt: "Cursor" },
  { src: "https://images.ctfassets.net/b76knntgaaiu/4eYS6JVXUFmDECvwlsMyId/2495f3fa739aad7a309fbe4e57826951/Lunettes_pour_tous.png?w=2048&h=84&fm=webp", alt: "Remote" },
  { src: "https://images.ctfassets.net/b76knntgaaiu/5oycXVmVIhxw1oLn16xKYt/23497bd4503d6c124511f382a9691d6f/Happn.png?w=2048&h=84&fm=webp", alt: "PDF" },
  { src: "https://images.ctfassets.net/b76knntgaaiu/2u5R4K35MXEACLHqYUfyxe/c0b2fc084c67cdcac5460091af3a956c/Nouvelle_Garde.png?w=2048&h=84&fm=webp", alt: "QO" },
];


export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ background: "#0d1b4b" }}
    >
      {/* Purple radial spotlight */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[520px] pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(99,102,241,0.38) 0%, transparent 68%)",
        }}
      />

      {/* Animated SVG line decorations */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-25"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <path d="M-100 380 Q280 80 580 340 T1180 180 T1580 380"  stroke="#4f52e8" strokeWidth="2" />
        <path d="M-100 480 Q200 180 500 430 T1080 280 T1580 480" stroke="#6366f1" strokeWidth="1.5" opacity="0.7" />
        <path d="M180 820 Q480 380 780 580 T1380 260"            stroke="#818cf8" strokeWidth="1.5" opacity="0.5" />
        <path d="M1480 80 Q1180 380 880 180 T280 500"            stroke="#4f52e8" strokeWidth="1.5" opacity="0.6" />
      </svg>

      {/* Floating icons */}
      {floatingIcons.map((icon) => (
        <div
          key={icon.alt}
          className={`absolute z-10 pointer-events-none hidden md:block ${icon.style}`}
          style={{
            animation: "floatBob 4s ease-in-out infinite",
            animationDelay: icon.delay,
          }}
        >
          <div className="rounded-2xl bg-white/10 backdrop-blur-sm p-2 shadow-xl border border-white/10">
            <Image
              src={icon.src}
              alt={icon.alt}
              width={icon.size}
              height={icon.size}
              unoptimized
              className="rounded-xl"
            />
          </div>
        </div>
      ))}

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center flex-1 text-center px-4 pt-28 pb-10">

        {/* Headline */}
        <h1
          className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-white leading-[1.15] mb-4 max-w-3xl"
          style={{ letterSpacing: "-0.02em" }}
        >
          La Solution de Gestion<br />
          d'Entreprise{" "}
          <span className="relative inline-block">
            <span style={{ color: "#F5A623" }}>Tout-En-Un</span>
            {/* Underline SVG squiggle */}
            <svg
              className="absolute left-0 -bottom-2 w-full"
              viewBox="0 0 200 8"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              <path
                d="M2 5.5 Q25 1 50 5.5 Q75 10 100 5.5 Q125 1 150 5.5 Q175 10 198 5.5"
                stroke="#F5A623"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base md:text-lg text-white max-w-xl mb-8 leading-medium">
         Gérez toute votre entreprise sur une seule plateforme.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
          <Link
            href="#pricing"
            className="px-10 py-4 rounded-xl text-base font-bold text-white shadow-lg transition-all flex items-center gap-2"
            style={{ background: "#514EF0" }}
          >
            Commencer l'Essai Gratuit →
          </Link>
          <Link
            href="#features"
            className="px-10 py-4 rounded-xl text-base font-semibold text-white bg-transparent hover:bg-white/5 transition-all flex items-center gap-2 border border-white/20"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Explorer les Fonctionnalités
          </Link>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap justify-center items-center gap-6 mb-12 text-sm text-gray-400">
          {["Aucune carte de crédit requise", "Essai gratuit de 14 jours", "Annulez à tout moment"].map((badge) => (
            <div key={badge} className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{badge}</span>
            </div>
          ))}
        </div>

        {/* Video frame */}
        <div
          className="relative w-full max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-white/10"
          style={{ aspectRatio: "16/10" }}
        >
          {/* Browser chrome */}
          <div className="absolute top-0 left-0 right-0 h-8 bg-[#1c2a5e]/90 flex items-center px-3 gap-1.5 z-10">
            <span className="w-3 h-3 rounded-full bg-red-400/70" />
            <span className="w-3 h-3 rounded-full bg-yellow-400/70" />
            <span className="w-3 h-3 rounded-full bg-green-400/70" />
          </div>
          <video
            src="https://videos.ctfassets.net/spoqsaf9291f/1EL7UZIXfcqngxsNSbL8tR/a35c698ae3499345013792fe78804a38/web-homepage-hero-1920x1200_final.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        </div>

        {/* Brand logos — single scrolling row */}
        <div className="mt-10 mx-auto overflow-hidden" style={{ width: "70%" }}>
          <p className="text-sm text-gray-400 text-center mb-4 tracking-wide">
            Trusted by 98% of the Forbes Cloud 100
          </p>
          <div className="border-t border-b border-white/8 py-4 overflow-hidden">
            <div className="flex items-center w-max animate-marquee-left">
            {[...statsItems, ...statsItems, ...statsItems, ...statsItems].map((item, i) => (
              <div key={i} className="flex items-center flex-shrink-0 px-10">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-5 w-auto object-contain brightness-0 invert opacity-50 hover:opacity-90 transition-opacity"
                />
              </div>
            ))}
          </div>
          </div>
        </div>
      </div>

      {/* Float + marquee keyframes */}
      <style>{`
        @keyframes floatBob {
          0%, 100% { transform: translateY(0px)   rotate(0deg);  }
          33%       { transform: translateY(-10px) rotate(1deg);  }
          66%       { transform: translateY(-5px)  rotate(-1deg); }
        }
        @keyframes marqueeLeft {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-left {
          animation: marqueeLeft 30s linear infinite;
          will-change: transform;
        }
        .animate-marquee-left:hover { animation-play-state: paused; }
      `}</style>
    </section>
  );
}