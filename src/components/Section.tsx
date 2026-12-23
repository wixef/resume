import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  id?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  variant?: string;
};

export default function Section({ id, title, subtitle, children, variant }: Props) {
  return (
    <section id={id} className="w-full px-3 py-6 md:px-8 md:py-12 xl:px-14">
      <div
        className={`section-shell ${variant ?? ""} relative overflow-hidden rounded-[26px] px-4 py-10 md:rounded-[34px] md:px-8 md:py-16 xl:px-10`}
      >
        <motion.div
          className="section-heading mb-7 md:mb-10"
          initial={{ y: 12 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white md:text-5xl">
              <span className="glitch" data-text={title}>
                {title}
              </span>
            </h2>
            {subtitle ? (
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65 md:text-lg">
                {subtitle}
              </p>
            ) : null}
          </div>
        </motion.div>
        {/* A section may span many screens. Never hide its contents behind an intersection threshold or composite the entire body. */}
        <div className="min-w-0 w-full">
          {children}
        </div>
      </div>
    </section>
  );
}
