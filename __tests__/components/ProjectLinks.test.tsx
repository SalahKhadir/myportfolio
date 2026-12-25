import React from "react";
import { existsSync } from "fs";
import { join } from "path";
import { render, screen } from "@testing-library/react";
import ArchitectureCard from "@/components/ArchitectureCard";
import CertificationCard from "@/components/CertificationCard";
import { LanguageProvider } from "@/components/LanguageContext";
import { content } from "@/resources/content";

const github = /^https:\/\/github\.com\/SalahKhadir\/[\w-]+$/;
const { en, fr } = content;

describe("project and certification links", () => {
  it.each(["en", "fr"] as const)("gives every %s project a repository and an existing image", (lang) => {
    for (const project of content[lang].architectures) {
      expect(project.github).toMatch(github);
      expect(existsSync(join(process.cwd(), "public", project.image))).toBe(true);
    }
    for (const project of content[lang].moreProjects) expect(project.github).toMatch(github);
  });

  it("keeps both languages in sync", () => {
    const projects = (t: typeof en) => t.architectures.map(({ title, github, live, image, stack }) => ({ title, github, live, image, stack }));
    expect(projects(fr)).toEqual(projects(en));
    expect(fr.moreProjects.map((p) => p.github)).toEqual(en.moreProjects.map((p) => p.github));
    expect(fr.certifications.map((c) => [c.code, c.url])).toEqual(en.certifications.map((c) => [c.code, c.url]));
  });

  it("numbers projects in order and puts a live site among the three on the home page", () => {
    expect(en.architectures.map((p) => p.index)).toEqual(en.architectures.map((_, i) => String(i + 1).padStart(2, "0")));
    expect(en.architectures.slice(0, 3).some((p) => p.live)).toBe(true);
  });

  it("states one internship length everywhere, matching the CV", () => {
    for (const lang of [en, fr]) {
      const text = JSON.stringify([lang.profile, lang.faqs]);
      expect(text).toMatch(/\b6[- ]mo/);
      expect(text).not.toMatch(/4 (to|à) 6/);
    }
  });

  it("links each certification to its own Oracle badge", () => {
    const urls = en.certifications.map((cert) => cert.url);
    expect(new Set(urls).size).toBe(3);
    render(<>{en.certifications.map((cert) => <CertificationCard key={cert.code} cert={cert} issuerLabel="ISSUER:" verifyLabel="Verify credential" />)}</>);
    for (const cert of en.certifications) {
      expect(cert.url).toMatch(/^https:\/\/catalog-education\.oracle\.com\/ords\/certview\/sharebadge\?id=[0-9A-F]{64}$/);
      expect(screen.getByRole("link", { name: `Verify credential: ${cert.title}` })).toHaveAttribute("href", cert.url);
    }
  });

  it("shows the live link only for deployed projects", () => {
    render(<LanguageProvider>{en.architectures.map((project) => <ArchitectureCard key={project.title} {...project} />)}</LanguageProvider>);
    for (const project of en.architectures) {
      expect(screen.getByRole("link", { name: `Source Code: ${project.title}` })).toHaveAttribute("href", project.github);
      const live = screen.queryByRole("link", { name: `Live Site: ${project.title}` });
      if (project.live) expect(live).toHaveAttribute("href", project.live);
      else expect(live).toBeNull();
    }
  });
});
