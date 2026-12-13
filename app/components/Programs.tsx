const programs = [
  {
    id: "adult-bjj",
    title: "Adult Jiu-Jitsu",
    subtitle: "Ages 13+",
    description:
      "Master the art of Gracie Jiu-Jitsu — a complete system of submission holds, defensive positioning, and leverage-based techniques. We offer a balance of Gi and No-Gi training. Whether your goal is self-defense, fitness, or competition, our adult BJJ program has a place for you.",
    highlights: ["Gi & No-Gi Training", "Submission Grappling", "Self-Defense", "All Skill Levels"],
    color: "red",
    img: "/homepage.jpg",
    imgAlt: "Adult Brazilian Jiu-Jitsu gi class at Team Curran Academy in Crystal Lake, IL",
    href: "/adult-bjj",
  },
  {
    id: "muay-thai",
    title: "Adult Muay Thai",
    subtitle: "All Levels",
    description:
      "Develop powerful striking skills and improve your overall fitness with our Muay Thai program. Learn the art of eight limbs — punches, kicks, elbows, and knees — with a focus on practical self-defense applications.",
    highlights: ["Striking Fundamentals", "Fitness & Conditioning", "Self-Defense", "Pad Work"],
    color: "orange",
    img: "/8U0A1304.jpg",
    imgAlt: "Adult Muay Thai striking class at Team Curran Crystal Lake IL",
    href: "/muay-thai",
  },
  {
    id: "junior-bjj",
    title: "Junior Jiu-Jitsu",
    subtitle: "K–8th Grade",
    description:
      "Build confidence, discipline, and real-world self-defense skills in a safe and encouraging environment. Our junior program helps kids develop strong character as much as physical technique.",
    highlights: ["Anti-Bullying Skills", "Builds Confidence", "Character Development", "Safe Environment"],
    color: "blue",
    img: "/kids-program.jpg",
    imgAlt: "Kids Brazilian Jiu-Jitsu class for children in Crystal Lake IL at Team Curran",
    imgPosition: "center 30%",
    href: "/kids-jiu-jitsu",
  },
];

export default function Programs() {
  return (
    <section id="programs" className="bg-black py-24 px-6 sm:px-10 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-brand text-xs font-bold tracking-[0.3em] uppercase mb-3">
            What We Offer
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white uppercase">
            Our <span className="text-brand">Programs</span>
          </h2>
          <div className="w-16 h-1 bg-brand mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((prog) => (
            <div
              key={prog.id}
              id={prog.id}
              className="group bg-gray-900 border border-gray-800 hover:border-blue-700 rounded-lg overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-red-900/20"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={prog.img}
                  alt={(prog as typeof programs[0] & { imgAlt?: string }).imgAlt ?? prog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  style={{ objectPosition: (prog as typeof programs[0] & { imgPosition?: string }).imgPosition ?? "center" }}
                />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-black text-white uppercase">{prog.title}</h3>
                    <p className="text-brand text-xs font-bold tracking-wider uppercase mt-0.5">
                      {prog.subtitle}
                    </p>
                  </div>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-5">{prog.description}</p>
                <ul className="flex flex-wrap gap-2 mb-6">
                  {prog.highlights.map((h) => (
                    <li
                      key={h}
                      className="text-xs text-gray-300 bg-gray-800 px-2.5 py-1 rounded uppercase tracking-wide font-semibold"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="flex gap-2">
                  <a
                    href={(prog as typeof programs[0] & { href?: string }).href ?? "#programs"}
                    aria-label={`Learn more about ${prog.title}`}
                    className="flex-1 text-center border border-brand text-brand hover:bg-brand hover:text-white font-bold text-sm uppercase tracking-widest py-2.5 rounded transition-colors"
                  >
                    Learn More
                  </a>
                  <a
                    href="https://teamcurran.sites.zenplanner.com/sign-up-now.cfm?display=MBRSHPS&"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Register for ${prog.title} (opens in a new tab)`}
                    className="flex-1 text-center bg-brand hover:bg-blue-800 text-white font-bold text-sm uppercase tracking-widest py-2.5 rounded transition-colors"
                  >
                    Register
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trial CTA */}
        <div
          id="trial"
          className="mt-16 bg-gradient-to-r from-blue-900/40 to-blue-800/20 border border-blue-800 rounded-xl p-8 sm:p-12 text-center"
        >
          <p className="text-blue-400 text-xs font-bold tracking-[0.3em] uppercase mb-3">
            New Student Offer
          </p>
          <h3 className="text-3xl sm:text-4xl font-black text-white uppercase mb-3">
            2-Week Trial
          </h3>
          <p className="text-6xl font-black text-brand mb-3">$45</p>
          <p className="text-gray-300 max-w-lg mx-auto mb-8">
            Try any of our programs for two full weeks. Experience the Team Curran difference — no
            long-term commitment required.
          </p>
          <a
            href="https://teamcurran.sites.zenplanner.com/sign-up-now.cfm"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-brand hover:bg-blue-800 text-white font-black uppercase tracking-widest px-10 py-4 rounded transition-colors shadow-lg shadow-blue-900/50"
          >
            Sign Up Now
          </a>
        </div>
      </div>
    </section>
  );
}
