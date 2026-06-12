import { useEffect, useState } from "react";
import { useContent } from "./lib/useContent";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import VideoSection from "./components/VideoSection";
import DasProblem from "./components/DasProblem";
import Prozess from "./components/Prozess";
import Leistungen from "./components/Leistungen";
import Versprechen from "./components/Versprechen";
import WarumWir from "./components/WarumWir";
import Vergleich from "./components/Vergleich";
import ErgebnisWall from "./components/ErgebnisWall";
import UeberUns from "./components/UeberUns";
import Faq from "./components/Faq";
import Kontakt from "./components/Kontakt";
import LegalPage from "./components/LegalPage";
import Admin from "./components/admin/Admin";

function useRoute(): string {
  const [path, setPath] = useState(() =>
    typeof window === "undefined" ? "/" : window.location.pathname
  );
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  return path;
}

function Marketing() {
  const { content: c } = useContent();
  return (
    <>
      <CustomCursor />
      <Navbar
        brand={c.brand}
        logoUrl={c.logoUrl}
        navigation={c.navigation}
        calendlyUrl={c.calendlyUrl}
        ctaLabel={c.ctaPrimary}
      />
      <main>
        <Hero data={c.hero} calendlyUrl={c.calendlyUrl} />
        <VideoSection data={c.videoSection} />
        <DasProblem data={c.dasProblem} calendlyUrl={c.calendlyUrl} />
        <Leistungen data={c.leistungen} calendlyUrl={c.calendlyUrl} />
        <Prozess data={c.prozess} />
        <ErgebnisWall data={c.ergebnisse} />
        <Versprechen data={c.versprechen} calendlyUrl={c.calendlyUrl} />
        <WarumWir data={c.warumWir} />
        <Vergleich data={c.vergleich} calendlyUrl={c.calendlyUrl} />
        <UeberUns data={c.team} />
        <Faq data={c.faq} />
        <Kontakt
          data={c.kontakt}
          calendlyUrl={c.calendlyUrl}
          socials={c.socials}
          brand={c.brand}
        />
      </main>
    </>
  );
}

export default function App() {
  const path = useRoute();

  if (path.startsWith("/admin")) return <Admin />;
  if (path === "/impressum") return <LegalPage slug="impressum" />;
  if (path === "/datenschutz") return <LegalPage slug="datenschutz" />;
  if (path === "/agb") return <LegalPage slug="agb" />;

  return <Marketing />;
}
