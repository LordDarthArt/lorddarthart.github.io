import { useTheme } from "./hooks/useTheme";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Portfolio } from "./components/Portfolio";
import { Education } from "./components/Education";
import { Contacts } from "./components/Contacts";
import { Footer } from "./components/Footer";
import { BackToTop } from "./components/BackToTop";

export default function App() {
  const { theme, toggle } = useTheme();

  return (
    <>
      <Nav theme={theme} onToggleTheme={toggle} />
      <main>
        <Hero />
        <Portfolio />
        <Education />
        <Contacts />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
