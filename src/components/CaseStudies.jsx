import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Section from "../layout/Section";
import SectionTitle from "./SectionTitle";
import { caseStudies } from "../data/caseStudies";

export default function CaseStudies() {
  return (
    <Section
      id="case-studies"
      maxWidth="max-w-6xl"
      className="border-b border-white/10"
    >
      <SectionTitle
        eyebrow="Technical case studies"
        title="Diagnosing and solving real-world problems"
        description="Documented technical investigations demonstrating systematic troubleshooting, root cause analysis, and validated solutions."
        align="left"
      />

      <div className="space-y-8">
        {caseStudies.map((study) => (
          <article
            key={study.id}
            id={study.id}
            className="surface-card overflow-hidden p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-blueglow">
                {study.category}
              </p>

              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                {study.status}
              </span>
            </div>

            <h3 className="mt-4 font-display text-3xl font-bold text-white">
              {study.title}
            </h3>

            <time
              dateTime={study.date}
              className="mt-2 block text-sm text-slate-400"
            >
              {study.date}
            </time>

            <p className="mt-6 leading-7 text-slate-300">
              {study.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {study.skills.map((skill) => (
                <span key={skill} className="tech-pill">
                  {skill}
                </span>
              ))}
            </div>

            <details className="mt-8 border-t border-white/10 pt-6">
              <summary className="cursor-pointer font-semibold text-blueglow hover:text-blueglow-light">
                Read full case study
              </summary>

              <div className="case-study-content mt-8 text-slate-300">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {study.content}
                </ReactMarkdown>
              </div>
            </details>
          </article>
        ))}
      </div>
    </Section>
  );
}