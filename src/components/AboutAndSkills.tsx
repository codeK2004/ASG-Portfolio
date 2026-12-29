import { ACHIEVEMENTS, ENGINEERING_PROJECTS, SKILL_GROUPS } from '../data/portfolioData';

export function AboutAndSkills() {
  return (
    <section id="skills" className="border-b border-white/10 bg-[#0B0B10] py-20 sm:py-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 space-y-20">
        {/* Skills Matrix */}
        <div>
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#D4FF00]">04. Skills & Tools</p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,2.85rem)] font-bold tracking-tight text-[#F4F4F0]">
              Creative craft backed by structured execution.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category} className="border-t border-white/15 pt-5">
                <h3 className="text-sm font-bold text-[#F4F4F0]">{group.category}</h3>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="text-sm text-[#A1A1AA]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Beyond Creativity — Secondary Technical Background */}
        <div className="grid grid-cols-1 gap-12 border-t border-white/10 pt-16 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#A1A1AA]">05. Beyond Creativity</p>
              <h2
                className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F4F4F0] sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                An engineer's perspective. A creator's mindset.
              </h2>
            </div>

            <div className="space-y-2 text-sm text-[#D4D4D8]">
              <p>
                <span className="font-semibold text-[#F4F4F0]">
                  B.Tech Computer Science and Engineering
                </span>{' '}
                · Graduated 2026 ·{' '}
                <span className="font-mono-tech text-[#D4FF00]">CGPA 9.29/10</span>
              </p>
              <p className="text-[#A1A1AA]">
                AI Engineer Intern at GenAI Lakes · May–July 2025
              </p>
            </div>

            <p className="max-w-xl text-sm leading-relaxed text-[#A1A1AA]">
              My engineering training helps me approach content production with calm structure,
              curiosity, fast experimentation, and clear problem-solving — keeping creative ideas
              organized from brief to publish.
            </p>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {ENGINEERING_PROJECTS.map((proj) => (
                <div key={proj.title} className="py-3.5">
                  <p className="text-sm font-semibold text-[#F4F4F0]">{proj.title}</p>
                  <p className="mt-0.5 text-xs text-[#A1A1AA]">{proj.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership & Achievements */}
          <div className="lg:col-span-6 lg:border-l lg:border-white/10 lg:pl-12">
            <p className="text-xs font-medium text-[#A1A1AA]">06. Leadership & Achievements</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F4F4F0] sm:text-3xl">
              Recognized for design, voice & coordination.
            </h2>

            <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {ACHIEVEMENTS.map((item) => (
                <div
                  key={`${item.title}-${item.detail}`}
                  className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline"
                >
                  <span className="text-base font-semibold text-[#F4F4F0]">{item.title}</span>
                  <span className="text-xs text-[#A1A1AA] sm:text-right">{item.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
