const reviews = [
  {
    name: "Sarah M.",
    stars: 5,
    date: "November 2026",
    text: "Team Curran has been an incredible experience for our whole family. Professor Curran and the instructors are top-notch — patient, knowledgeable, and genuinely invested in every student. Best decision we've made.",
  },
  {
    name: "Mike T.",
    stars: 5,
    date: "October 2026",
    text: "I've trained at a lot of gyms over the years and this is the real deal. The instruction is world-class, the atmosphere is welcoming, and the team culture is unlike anything I've experienced. Highly recommend.",
  },
  {
    name: "Jessica R.",
    stars: 5,
    date: "October 2026",
    text: "My son started here at age 7 and his confidence and discipline have completely transformed. The kids program is phenomenal. Chuck and the instructors genuinely care about every child on the mat.",
  },
  {
    name: "Dave K.",
    stars: 5,
    date: "September 2026",
    text: "Signed up for the 2-week trial and never left. The fundamentals program got me hooked immediately. Welcoming community, great instruction, and you can feel the Pedro Sauer lineage in every class.",
  },
  {
    name: "Laura H.",
    stars: 5,
    date: "September 2026",
    text: "Great gym with a great team. The instructors are all extremely knowledgeable and the facility is clean and well-run. I've been training here for over a year and I keep coming back because I keep improving.",
  },
  {
    name: "Chris B.",
    stars: 5,
    date: "August 2026",
    text: "If you're thinking about trying jiu-jitsu, this is the place. No ego, great instruction, and a community that actually supports each other. Professor Curran's lineage shows in everything they teach.",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${count} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          aria-hidden="true"
          className={`w-4 h-4 ${i <= count ? "text-yellow-400" : "text-gray-700"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section className="bg-black py-24 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-brand text-xs font-bold tracking-[0.3em] uppercase mb-3">
            Google Reviews
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white uppercase">
            What Our <span className="text-brand">Students Say</span>
          </h2>
          <div className="w-16 h-1 bg-brand mx-auto mt-6 mb-6" />
          {/* Overall rating */}
          <div className="inline-flex items-center gap-3 bg-gray-900 border border-gray-800 rounded-full px-6 py-3" aria-label="4.9 out of 5 stars on Google Reviews">
            <Stars count={5} />
            <span className="text-white font-black text-lg" aria-hidden="true">4.9</span>
            <span className="text-gray-400 text-sm" aria-hidden="true">· Google Reviews</span>
          </div>
        </div>

        {/* Review grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-white font-bold text-sm">{r.name}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{r.date}</p>
                </div>
                <Stars count={r.stars} />
              </div>
              <p className="text-gray-400 text-sm leading-relaxed flex-1">&ldquo;{r.text}&rdquo;</p>
              {/* Google G mark */}
              <div className="flex items-center gap-1.5 mt-auto pt-2 border-t border-gray-800">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span className="text-gray-400 text-xs">Google</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA to leave a review */}
        <div className="text-center">
          <a
            href="https://share.google/h7b7evdhHooOO9vd0"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-gray-700 hover:border-brand text-gray-400 hover:text-white text-xs font-bold uppercase tracking-widest px-8 py-3 rounded transition-colors"
          >
            Leave Us a Review on Google →
          </a>
        </div>
      </div>
    </section>
  );
}
