import Image from "next/image";

const testimonials = [
  {
    title: "Excellent customer service",
    text: "Excellent customer service. Thank you.",
    author: "William Oliver",
    date: "FEB 03 2026",
    stars: 5,
  },
  {
    title: "The technical support rep is polite and...",
    text: "The technical support rep is polite and solved the issue quickly.",
    author: "Yan",
    date: "FEB 01 2026",
    stars: 5,
  },
  {
    title: "What a fantastic amazing experience!",
    text: "What a fantastic amazing experience!! The customer service representative went above and beyond helping me get my website and email working again after a brief domain laspe. I don't think I have ever had such a productive helpful customer experience in my life!! This was off the charts amazing customer service",
    author: "Joy Young",
    date: "JAN 31 2026",
    stars: 5,
  },
];

function StarRating({ count }: { count: number }) {
  const src =
    count === 5
      ? "https://images-static.trustpilot.com/api/stars/5/128x24.png"
      : "https://images-static.trustpilot.com/api/stars/4.5/128x24.png";
  return (
    <Image
      src={src}
      alt={`${count} stars`}
      width={100}
      height={19}
      unoptimized
    />
  );
}

export default function Testimonials() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Trustpilot Header */}
        <div className="flex items-center gap-3 mb-2">
          <Image
            src="https://images-static.trustpilot.com/api/logos/light-bg/288x72.png"
            alt="Trustpilot"
            width={144}
            height={36}
            unoptimized
          />
          <Image
            src="https://images-static.trustpilot.com/api/stars/4.5/128x24.png"
            alt="4.5 stars"
            width={128}
            height={24}
            unoptimized
          />
        </div>

        {/* Subtitle */}
        <p className="text-sm text-gray-600 mb-10">
          IONOS | ionos.com –{" "}
          <span className="underline cursor-pointer">40050 reviews</span> –
          TrustScore 4.7 out of 5
        </p>

        {/* Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((review, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-6 border border-gray-100 flex flex-col"
            >
              {/* Stars */}
              <StarRating count={review.stars} />

              {/* Author + Date */}
              <div className="mt-3 mb-0.5">
                <span className="font-bold text-sm text-gray-900">
                  {review.author}
                </span>
              </div>
              <p className="text-xs text-gray-400 mb-4">{review.date}</p>

              {/* Title */}
              <h3 className="font-bold text-base text-gray-900 mb-2 leading-snug">
                {review.title}
              </h3>

              {/* Review text */}
              <p className="text-sm text-gray-600 leading-relaxed">
                {review.text}
              </p>
            </div>
          ))}
        </div>

        {/* Learn More */}
        <div className="flex justify-end mt-6">
          <button className="text-sm text-gray-700 font-medium hover:underline flex items-center gap-1">
            Learn more
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

      </div>
    </section>
  );
}