import BlogMarkup from "./pages/BlogMarkup.jsx";
import HomeMarkup from "./pages/HomeMarkup.jsx";
import NotFoundMarkup from "./pages/NotFoundMarkup.jsx";
import { cvUrl, headshotUrl } from "./assets.js";
import useReveal from "./components/useReveal.js";

function HomePage() {
  useReveal();
  return <HomeMarkup cvUrl={cvUrl} headshotUrl={headshotUrl} />;
}

function BlogPage() {
  useReveal();
  return <BlogMarkup />;
}

export default function Page({ name }) {
  if (name === "home") return <HomePage />;
  if (name === "blog") return <BlogPage />;
  return <NotFoundMarkup />;
}
