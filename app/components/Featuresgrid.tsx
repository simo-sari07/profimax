import Image from "next/image";
import Link from "next/link";

export default function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-[#1a1a4e] text-center mb-14 leading-tight">
          Les{" "}
          <span style={{ color: "#2B2B7E" }}>fonctionnalités</span>{" "}
          dont vous avez besoin.<br />
          Tout en un endroit.
        </h2>

        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">

          {/* Card 1 — Invoicing (light cream) */}
          <div className="relative rounded-2xl overflow-hidden bg-[#fdf8ee] p-8 flex flex-col justify-between min-h-[360px]">
            <div className="max-w-[240px]">
              <h3 className="text-2xl font-extrabold text-[#1a1a4e] mb-3">Facturation</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-5">
                Créez des factures professionnelles en quelques minutes. Ajoutez automatiquement le temps suivi, calculez les taxes et personnalisez vos options de paiement.
              </p>
              <Link href="#" className="text-sm font-bold text-[#2B2B7E] flex items-center gap-1 hover:gap-2 transition-all">
                En savoir plus sur la facturation <span>›</span>
              </Link>
            </div>
            {/* Floating invoice images */}
            <div className="absolute right-0 bottom-0 w-[58%] h-full pointer-events-none">
              <div className="absolute bottom-4 right-6 w-[85%] drop-shadow-xl">
                <Image
                  src="https://www.freshbooks.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Finvoice1-us.d7f7fefb.png&w=750&q=75"
                  alt="Invoice"
                  width={420}
                  height={300}
                  className="rounded-lg object-contain"
                  unoptimized
                />
              </div>
              <div className="absolute top-6 right-2 w-[55%] drop-shadow-lg z-10">
                <Image
                  src="https://www.freshbooks.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Finvoice2.5ae438a9.png&w=640&q=75"
                  alt="Invoice Settings"
                  width={260}
                  height={200}
                  className="rounded-lg object-contain"
                  unoptimized
                />
              </div>
            </div>
          </div>

          {/* Card 2 — Billing & Payments (navy) */}
          <div className="relative rounded-2xl overflow-hidden p-8 flex flex-col justify-between min-h-[360px]" style={{ background: "#2B2B7E" }}>
            <div className="max-w-[280px]">
              <h3 className="text-2xl font-extrabold text-white mb-3">Paiements & Facturation</h3>
              <p className="text-sm text-blue-200 leading-relaxed mb-5">
                Soyez payé plus rapidement avec des factures et paiements automatisés, des paiements en ligne sécurisés et des rappels intégrés pour un flux de trésorerie prévisible.
              </p>
              <Link href="#" className="text-sm font-bold text-white flex items-center gap-1 hover:gap-2 transition-all">
                En savoir plus sur les paiements <span>›</span>
              </Link>
            </div>

            {/* Payment methods card */}
            <div className="mt-6 bg-white rounded-xl p-4 w-full max-w-xs">
              <p className="text-xs font-bold text-gray-700 mb-3">Moyens de paiement</p>
              <div className="flex items-center gap-3">
                {/* VISA */}
                <span className="text-[#1a1f71] font-extrabold text-sm tracking-tight">VISA</span>
                {/* Mastercard */}
                <div className="flex -space-x-1">
                  <div className="w-5 h-5 rounded-full bg-red-500" />
                  <div className="w-5 h-5 rounded-full bg-yellow-400" />
                </div>
                {/* Discover */}
                <span className="text-[#f76f20] font-bold text-xs">DISCOVER</span>
                {/* Amex */}
                <span className="bg-[#007bc1] text-white text-[10px] font-bold px-1.5 py-0.5 rounded">AMEX</span>
                {/* Apple Pay */}
                <span className="text-gray-800 font-semibold text-xs"> Pay</span>
              </div>
            </div>

            {/* Decorative payment image */}
            <div className="absolute bottom-0 right-0 w-[45%] opacity-20 pointer-events-none">
              <Image
                src="https://www.freshbooks.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fpayment.b3781133.png&w=640&q=75"
                alt="Payment"
                width={280}
                height={200}
                className="object-contain"
                unoptimized
              />
            </div>
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          {/* Card 3 — Expenses (light blue) */}
          <div className="relative rounded-2xl overflow-hidden bg-[#f0f2f8] p-8 flex flex-col justify-between min-h-[400px]">
            <div>
              <h3 className="text-2xl font-extrabold text-[#1a1a4e] mb-3">Dépenses</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-5">
                Suivez vos dépenses avec la numérisation de reçus mobiles, l'import bancaire et la catégorisation automatique.
              </p>
              <Link href="#" className="text-sm font-bold text-[#2B2B7E] flex items-center gap-1 hover:gap-2 transition-all">
                En savoir plus <span>›</span>
              </Link>
            </div>
            <div className="mt-4 relative h-40 w-full">
              <Image
                src="https://www.freshbooks.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Finvoice2.5ae438a9.png&w=640&q=75"
                alt="Expenses"
                fill
                className="object-contain object-bottom drop-shadow-md"
                unoptimized
              />
            </div>
          </div>

          {/* Card 4 — Payroll (dark navy) */}
          <div className="relative rounded-2xl overflow-hidden p-8 flex flex-col justify-between min-h-[400px]" style={{ background: "#1a1a4e" }}>
            <div>
              <h3 className="text-2xl font-extrabold text-white mb-3">Paie</h3>
              <p className="text-sm text-blue-200 leading-relaxed mb-5">
                La façon la plus simple de vous payer et de payer votre équipe. Gérez la paie, suivez les dépenses et calculez les taxes sans jongler avec des outils séparés.
              </p>
              <Link href="#" className="text-sm font-bold text-white flex items-center gap-1 hover:gap-2 transition-all">
                En savoir plus sur la paie <span>›</span>
              </Link>
            </div>
            <div className="relative h-40 w-full mt-4">
              <Image
                src="https://www.freshbooks.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fpayroll1.94676547.png&w=1080&q=75"
                alt="Payroll"
                fill
                className="object-contain object-bottom"
                unoptimized
              />
            </div>
          </div>

          {/* Card 5 — More features (orange) */}
          <div className="relative rounded-2xl overflow-hidden p-8 min-h-[400px]" style={{ background: "#F5A623" }}>
            {/* Icon */}
            <div className="w-12 h-12 bg-[#2B2B7E] rounded-xl flex items-center justify-center mb-5">
              <Image
                src="https://www.freshbooks.com/_next/static/media/freshbooks-icon.c24773ec.svg"
                alt="Icon"
                width={28}
                height={28}
                className="brightness-0 invert"
                unoptimized
              />
            </div>

            <h3 className="text-2xl font-extrabold text-[#1a1a4e] mb-5">Plus de fonctionnalités</h3>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {[
                "Comptabilité",
                "Kilométrage",
                "Rapports",
                "Clients",
                "Mobile",
                "Bookkeeping",
                "Propositions",
                "Gestion d'équipe",
                "Estimations",
              ].map((feature) => (
                <Link
                  key={feature}
                  href="#"
                  className="text-sm font-bold text-[#1a1a4e] flex items-center gap-1 hover:underline"
                >
                  {feature} <span className="opacity-60">›</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}