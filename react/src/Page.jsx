import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import BlogMarkup from "./pages/BlogMarkup.jsx";
import HomeMarkup from "./pages/HomeMarkup.jsx";
import NotFoundMarkup from "./pages/NotFoundMarkup.jsx";

const pages = { home: HomeMarkup, blog: BlogMarkup };

export default function Page({ name }) {
  const Markup = pages[name] ?? NotFoundMarkup;
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <Markup />
      </MotionConfig>
    </LazyMotion>
  );
}
