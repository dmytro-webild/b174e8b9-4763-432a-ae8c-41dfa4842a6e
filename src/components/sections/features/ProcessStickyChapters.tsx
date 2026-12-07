import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { usePreloadImages } from "@/components/kit/kitMotion";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
const POWER2_OUT: [number, number, number, number] = [0.33, 1, 0.68, 1];
const POWER2_IN: [number, number, number, number] = [0.32, 0, 0.67, 0];
const POWER3_OUT: [number, number, number, number] = [0.215, 0.61, 0.355, 1];

type Chapter = {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt?: string;
};

type ProcessStickyChaptersProps = {
  items: Chapter[];
  ariaLabel?: string;
  className?: string;
};

const ProcessStickyChapters = ({ items, ariaLabel = "Our story", className }: ProcessStickyChaptersProps) => {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const photoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  usePreloadImages(sectionRef);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", () => {
    const centre = window.innerHeight / 2;
    let best = 0;
    let bestDistance = Infinity;
    photoRefs.current.forEach((photo, index) => {
      if (!photo || !photo.offsetParent) return;
      const rect = photo.getBoundingClientRect();
      const distance = Math.abs(rect.top + rect.height / 2 - centre);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = index;
      }
    });
    setActive((prev) => (prev === best ? prev : best));
  });

  const longestWord = Math.max(8, ...items.flatMap((item) => item.title.split(/\s+/).map((word) => word.length)));
  const total = items.length;

  return (
    <section ref={sectionRef} data-scene data-surface="deep" aria-label={ariaLabel} className={cn("relative bg-deep text-deep-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(4rem,10vw,6rem)] py-[var(--section-space)] lg:hidden">
        {items.map((item, index) => (
          <article key={index} className="flex flex-col gap-6">
            <MaskedLineReveal
              tag="h2"
              text={item.title}
              duration={0.6}
              stagger={0.06}
              ease={EXPO_OUT}
              className="text-[length:var(--text-h1)] leading-none [overflow-wrap:anywhere]"
            />
            <motion.div
              initial={reduce ? false : { opacity: 0.2, filter: "saturate(0)" }}
              whileInView={{ opacity: 1, filter: "saturate(1)" }}
              viewport={{ amount: 0.6, margin: "-20% 0px -20% 0px" }}
              transition={{ duration: 0.4, ease: POWER2_OUT }}
              className="relative aspect-square w-full overflow-hidden rounded-[var(--radius-image)]"
            >
              <Media src={item.imageSrc} alt={item.imageAlt ?? ""} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
            </motion.div>
            <p className="text-pretty text-[length:var(--text-body)] leading-[1.4] text-deep-foreground/80">{item.description}</p>
          </article>
        ))}
      </div>

      <div className="relative hidden lg:block">
        <div className="pointer-events-none absolute inset-0 z-10">
          <div className="sticky top-0 h-screen">
            <div className="mx-auto grid h-full w-[var(--container)] grid-cols-[minmax(0,1fr)_clamp(14rem,21vw,19rem)_minmax(0,1fr)] items-center gap-x-[clamp(2rem,5vw,6rem)]">
              <div className="[container-type:inline-size]">
                <div className="grid">
                  {items.map((item, index) => {
                    const on = index === active;
                    return (
                      <h2
                        key={index}
                        aria-hidden={!on}
                        style={{ fontSize: `min(var(--text-h1), calc(220cqi / ${longestWord}))` }}
                        className={cn("[grid-area:1/1] self-center leading-none", on && "pointer-events-auto")}
                      >
                        <div className="sr-only">{item.title}</div>
                        <div aria-hidden="true" className="contents">
                          {item.title.split(/\s+/).map((word, wordIndex, words) => (
                            <div key={wordIndex} className="-mb-[0.1em] inline-block overflow-hidden pb-[0.1em] align-top">
                              <motion.div
                                initial={false}
                                animate={{ y: on ? "0%" : "110%" }}
                                transition={
                                  reduce
                                    ? { duration: 0 }
                                    : on
                                      ? { duration: 0.6, ease: EXPO_OUT, delay: 0.3 + wordIndex * 0.06 }
                                      : { duration: 0.35, ease: POWER2_IN, delay: wordIndex * 0.04 }
                                }
                                className="inline-block whitespace-pre"
                              >
                                {wordIndex < words.length - 1 ? `${word} ` : word}
                              </motion.div>
                            </div>
                          ))}
                        </div>
                      </h2>
                    );
                  })}
                </div>
              </div>
              <div />
              <div className="grid justify-items-end">
                {items.map((item, index) => {
                  const on = index === active;
                  return (
                    <motion.p
                      key={index}
                      aria-hidden={!on}
                      initial={false}
                      animate={{ opacity: on ? 1 : 0, y: on ? "0rem" : "1.25rem" }}
                      transition={
                        reduce
                          ? { duration: 0 }
                          : on
                            ? { duration: 0.6, ease: EXPO_OUT, delay: 0.3 }
                            : { duration: 0.35, ease: POWER2_IN }
                      }
                      className={cn("[grid-area:1/1] w-full max-w-[26rem] text-pretty text-[length:var(--text-body)] leading-[1.4] text-deep-foreground/80", on && "pointer-events-auto")}
                    >
                      {item.description}
                    </motion.p>
                  );
                })}
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-[clamp(2.5rem,7vh,5rem)] mx-auto flex w-[var(--container)] items-center justify-end gap-[clamp(0.75rem,1.2vw,1rem)]">
              <div aria-hidden="true" className="grid size-[1.4rem] grid-cols-2 grid-rows-2">
                <div className="bg-accent" />
                <div />
                <div />
                <div className="bg-accent" />
              </div>
              <div aria-hidden="true" className="flex items-baseline font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase leading-none tabular-nums">
                <div className="relative inline-block h-[1em] overflow-hidden">
                  <motion.div
                    initial={false}
                    animate={{ y: `-${active}em` }}
                    transition={reduce ? { duration: 0 } : { duration: 0.55, ease: POWER3_OUT }}
                    className="flex flex-col"
                  >
                    {items.map((_, index) => (
                      <div key={index} className="h-[1em] leading-none">
                        {index + 1}
                      </div>
                    ))}
                  </motion.div>
                </div>
                <p>/{total}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative mx-auto grid w-[var(--container)] grid-cols-[minmax(0,1fr)_clamp(14rem,21vw,19rem)_minmax(0,1fr)] gap-x-[clamp(2rem,5vw,6rem)]">
          <div className="col-start-2 flex flex-col gap-[clamp(4rem,7vw,6.5rem)] py-[calc(50vh-clamp(14rem,21vw,19rem)/2)]">
            {items.map((item, index) => {
              const on = index === active;
              return (
                <div
                  key={index}
                  ref={(node) => {
                    photoRefs.current[index] = node;
                  }}
                  style={{
                    opacity: on ? 1 : 0.2,
                    filter: on ? "saturate(1)" : "saturate(0)",
                    transition: reduce ? "none" : "opacity 0.4s cubic-bezier(0.33, 1, 0.68, 1), filter 0.4s cubic-bezier(0.33, 1, 0.68, 1)",
                  }}
                  className="relative aspect-square w-full overflow-hidden rounded-[var(--radius-image)]"
                >
                  <Media src={item.imageSrc} alt={item.imageAlt ?? item.title} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessStickyChapters;
