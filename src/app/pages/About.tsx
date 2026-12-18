import { motion, useReducedMotion } from "framer-motion";
import { isProfessional } from "../professional";

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <h2 className="inline-block border-b border-black pb-2 text-xl">About</h2>

      <div className="grid max-w-[1280px] items-start gap-10 md:grid-cols-[minmax(0,1fr)_20rem] lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
        <div className="space-y-6 text-[1.08rem] text-neutral-700 md:pt-2">
          {isProfessional ? <>
            <p>I’m Irene, and my background in computer science and business administration has shaped my interest in how data can inform real-world decisions. I enjoy being involved in the entire analytical process, from asking the right questions and determining what information is needed to uncovering patterns and communicating what they mean.</p>
            <p>My experience spans qualitative and quantitative research, statistical analysis, and computational modeling. I like to look beyond what the data suggests and consider whether a solution is feasible given the circumstances in which it would be implemented.</p>
            <p>My complementary background in web development, design, and marketing has also shaped how I approach data storytelling. I enjoy finding thoughtful ways to present complex information, whether through an interactive dashboard, a visualization, or a written narrative, so that it is accessible and useful to the people it is intended for.</p>
          </> : <><p>
            I am a graduate student with a background in computer science and business. I am interested in how electricity systems can integrate renewable generation and storage reliably and affordably. My research interests include electricity market design and co-optimized dispatch, with a focus on stochastic optimization for storage dispatch under renewable generation and demand uncertainty.
          </p>
          <p>
            I am also interested in how policy shapes the implementation of market designs, particularly where local priorities and regulatory constraints impede renewable and storage projects.
          </p>
          </>}
        </div>

        <figure className="relative isolate order-first w-[min(100%,22rem)] justify-self-center md:order-none md:justify-self-end">
          <div
            className="absolute inset-0 translate-x-2 translate-y-2 bg-primary"
            aria-hidden="true"
          />
          <img
            src="/images/irene-huang-portrait.JPG"
            alt="Portrait of Irene Huang against a gray studio background."
            className="relative h-auto w-full border border-black object-contain"
            loading="eager"
            decoding="async"
          />
        </figure>
      </div>
    </motion.div>
  );
}
