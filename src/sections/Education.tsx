import { motion } from "framer-motion";
import { Shell, SectionHeader } from "@/components/Layout";
import { site } from "@/config/site";

export function Education() {
  if (!site.education.length) return null;

  return (
    <section id="education" aria-label="Education">
      <SectionHeader title="Education" />
      <Shell>
        {site.education.map((entry) => (
          <motion.div key={entry.degree + entry.university}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border-b border-[var(--line)] px-6 py-6 last:border-0 hover:bg-[var(--hover)] sm:px-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[15.5px] font-semibold">{entry.degree}</h3>
              <span className="font-mono text-xs text-[var(--soft)]">{entry.year}</span>
            </div>
            <p className="mt-2 text-sm text-[var(--muted)]">{entry.university} · CGPA {entry.cgpa}</p>
          </motion.div>
        ))}
      </Shell>
    </section>
  );
}
