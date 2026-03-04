import Link from "next/link";

export default function CTA() {
  return (
    <section className="relative overflow-hidden">

      {/* Soft gradient light background — PROFImax colors bleeding into white */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(ellipse at 0% 50%, rgba(43,43,126,0.18) 0%, transparent 60%),
            radial-gradient(ellipse at 100% 50%, rgba(245,166,35,0.15) 0%, transparent 60%),
            radial-gradient(ellipse at 50% 0%, rgba(43,43,126,0.10) 0%, transparent 50%),
            #f8f9ff
          `,
        }}
      />

      {/* Subtle bottom border fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px z-10"
        style={{ background: "linear-gradient(90deg, transparent, rgba(43,43,126,0.2), transparent)" }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">

        {/* Small label */}
        <p className="text-xs font-bold tracking-widest uppercase text-[#2B2B7E] mb-4 opacity-70">
          Commencez dès aujourd'hui
        </p>

        <h2 className="text-3xl md:text-5xl font-extrabold text-[#1a1a4e] mb-6 leading-tight">
          Prêt à faire passer votre<br />
          entreprise au niveau{" "}
          <span className="relative inline-block">
            <span style={{ color: "#F5A623" }}>supérieur</span>
            <svg
              className="absolute left-0 -bottom-1 w-full"
              viewBox="0 0 200 8"
              fill="none"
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
          </span>{" "}?
        </h2>

        <p className="text-lg text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
          Rejoignez des milliers d'entreprises qui font confiance à ProfiMax pour gérer leurs devis, factures, stocks et bien plus encore.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <Link
            href="#pricing"
            className="px-8 py-3.5 rounded-lg text-base font-bold text-white shadow-lg transition-all duration-200 flex items-center gap-2 hover:shadow-[0_8px_30px_rgba(43,43,126,0.45)] hover:brightness-110"
            style={{ background: "linear-gradient(135deg, #2B2B7E, #4f52e8)" }}
          >
            Commencer l'Essai Gratuit →
          </Link>
          <Link
            href="#features"
            className="px-8 py-3.5 rounded-lg text-base font-semibold text-[#2B2B7E] border-2 border-[#2B2B7E]/30 hover:border-[#2B2B7E] hover:bg-[#2B2B7E]/5 transition-all"
          >
            Explorer les Fonctionnalités
          </Link>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-gray-400">
          {["Aucune carte de crédit requise", "Essai gratuit de 14 jours", "Annulez à tout moment"].map((badge) => (
            <div key={badge} className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-[#2B2B7E] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{badge}</span>
            </div>
          ))}
        </div>

        {/* Small note */}
        <p className="mt-8 text-xs text-gray-400">
          Important pricing details and product information
        </p>
      </div>
    </section>
  );
}