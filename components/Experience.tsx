
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { experience, selectedClients } from "@/data/site";

export default function Experience() {
  return (
    <section
      id="experience"
      className="shell scroll-mt-24 py-16 md:py-24"
    >
      <SectionHeading title="Experience" />

      <div className="mt-10 md:mt-12">
        {experience.map((item, index) => (
          <Reveal key={item.company} delay={index * 80}>
            <article
              className={`grid gap-6 py-9 md:grid-cols-12 md:gap-10 ${
                index > 0 ? "border-t border-line" : ""
              }`}
            >
              <div className="md:col-span-4">
                <h3 className="font-display text-xl font-semibold tracking-[-0.01em] text-ink sm:text-2xl">
                  {item.company}
                </h3>

                <p className="mt-2 text-sm text-muted">
                  {item.period}
                </p>
              </div>

              <div className="md:col-span-8">
                <p className="text-sm font-medium text-accent">
                  {item.role} · {item.type}
                </p>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/85">
                  {item.summary}
                </p>

                <ul className="mt-6 grid gap-y-2 sm:grid-cols-2 sm:gap-x-8">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-sm leading-relaxed text-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-px w-3 shrink-0 bg-accent/60"
                      />

                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* SELECTED CLIENT EXPERIENCE */}

      <div className="mt-16 border-t border-line pt-12 md:mt-24 md:pt-16">
        <Reveal>
          <div className="mb-8 md:mb-10">
            <p className="label text-accent">
              Client Work · BigBrainCo
            </p>

            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
              {selectedClients.title}
            </h3>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              {selectedClients.intro}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {selectedClients.clients.map((client, index) => (
            <Reveal
              key={client.name}
              delay={index * 80}
              className="h-full"
            >
              <article className="group flex h-full flex-col rounded-[6px] border border-line bg-card p-6 transition-colors duration-500 ease-editorial hover:border-accent/60 md:p-7">
                <span
                  aria-hidden="true"
                  className="mb-6 h-px w-8 bg-accent/70 transition-all duration-500 group-hover:w-14"
                />

                <h4 className="font-display text-xl font-semibold tracking-tight text-ink">
                  {client.name}
                </h4>

                <p className="mt-3 text-sm font-medium leading-relaxed text-accent">
                  {client.role}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {client.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
