"use client";

import { FaGithub } from "react-icons/fa";
import Navbar from "@/components/Navbar";
import ArchitectureCard from "@/components/ArchitectureCard";
import StickyCard from "@/components/StickyCard";
import { useLanguage } from "@/components/LanguageContext";

export default function ClientArchitectures() {
  const { t } = useLanguage();
  const { ui, architectures, moreProjects } = t;

  return (
    <>
      <Navbar />
      <main className="pt-48 pb-24 px-6 max-w-[90rem] mx-auto w-full">
        <header className="mb-24 border-b border-gray-alt/10 pb-12">
          <p className="font-mono text-accent uppercase tracking-widest text-xs mb-4 font-bold">
            {ui.architectures.tagline}
          </p>
          <h1 className="heading mb-6">{ui.architectures.title}</h1>
          <p className="text-gray-500 dark:text-gray-400 font-light text-lg md:text-xl max-w-3xl leading-relaxed">
            {ui.architectures.description}
          </p>
        </header>

        <div className="flex flex-col gap-14 relative">
          {architectures.map((arch, idx) => (
            <StickyCard
              key={arch.index}
              className="z-10 bg-white dark:bg-[#0c0c0e] rounded-3xl p-6 sm:p-10 border border-gray-200/80 dark:border-white/10 shadow-lg dark:shadow-2xl transition-all will-change-transform"
              top={`calc(6rem + ${idx * 24}px)`}
            >
              <ArchitectureCard 
                index={arch.index}
                category={arch.category}
                title={arch.title}
                description={arch.description}
                image={arch.image}
                stack={arch.stack}
                coreFeatures={arch.coreFeatures}
                github={arch.github}
                live={arch.live}
                isEven={idx % 2 !== 0}
                priority={idx === 0}
              />
            </StickyCard>
          ))}
        </div>

        <section className="mt-24 border-t border-gray-alt/10 pt-16">
          <h2 className="text-4xl md:text-5xl font-accent uppercase tracking-tight mb-2">
            {ui.architectures.moreTitle}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 font-light text-lg mb-10">
            {ui.architectures.moreDescription}
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {moreProjects.map((project) => (
              <li key={project.github}>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-[#0c0c0e] p-6 hover:border-accent/60 dark:hover:border-accent/60 transition-colors"
                >
                  <span className="flex items-start justify-between gap-4 mb-3">
                    <span className="text-xl font-bold dark:text-white group-hover:text-accent transition-colors">
                      {project.title}
                    </span>
                    <FaGithub className="w-5 h-5 mt-1 shrink-0 text-gray-400 group-hover:text-accent transition-colors" aria-hidden="true" />
                  </span>
                  <span className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
                    {project.description}
                  </span>
                  <span className="mt-auto font-mono text-[10px] uppercase tracking-widest text-gray-500">
                    {project.stack.join(" / ")}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
