import { testimonials } from "@/data/testimonials";

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill={i < count ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.5"
          className={
            i < count ? "text-amber-400" : "text-gray-200"
          }
          aria-hidden
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function CustomerFeedbackSection() {
  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-black sm:text-3xl">
            Trusted Customer Feedback
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-gray-500">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="flex flex-col border border-gray-200 bg-white p-8"
            >
              <p className="flex-1 text-sm leading-relaxed text-gray-600">
                {item.quote}
              </p>
              <p className="mt-6 text-sm text-black">
                <span className="font-bold">{item.name}</span>
                <span className="text-gray-500"> — {item.role}</span>
              </p>
              <div className="mt-4">
                <StarRating count={item.rating} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
