import * as m from "motion/react-m";

/* The one scroll animation on the site: a section settles into place as it
   enters. It moves but never fades, so content stays readable without
   JavaScript, or if the in-view trigger never fires. */
export default function Reveal({ children, className }) {
  return (
    <m.div
      className={className}
      initial={{ y: 24 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
