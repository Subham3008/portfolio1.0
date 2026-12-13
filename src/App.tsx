import { site } from "@/config/site";
import { lazy, Suspense, useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Navigate,
  Route,
  useLocation,
} from "react-router-dom";

import { ThemeProvider } from "@/components/theme-provider";
import { VisitorProvider } from "@/context/VisitorContext";

import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { SideIndex } from "@/components/SideIndex";
import { CommandPalette } from "@/components/command-palette";
import { LenisProvider } from "./components/LenisProvider";

import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Contact } from "@/sections/Contact";
import { Projects } from "@/sections/Projects";
import { Education } from "@/sections/Education";
import { Experience } from "@/sections/Experience";
import { OpenSource } from "@/sections/OpenSource";
import { TechStack } from "@/sections/TechStack";
import { Writing } from "@/sections/Writing";
import { GithubActivity } from "@/sections/GithubActivity";

import { WritingPage } from "@/pages/WritingPage";
import { ContactPage } from "./pages/ContactPage";
import { ExperimentsPage } from "@/pages/ExperimentsPage";
import { MemoryBoxPage } from "@/pages/experiments/MemoryBoxPage";
import VendingMachine from "./pages/experiments/VendingMachine";
import CrowdPage from "./pages/experiments/CrowdPage";
import { NotFoundSign } from "@/components/NotFoundSign";

import { Analytics } from "@vercel/analytics/react";
import CursorGuide from "./components/CursorGuide";
import Preloader from "./components/Preloader";
import BottomBlur from "./components/BottomBlur";
import { SoundEffects } from "@/components/Sound";

// The sticker library contains embedded artwork used only by this experiment.
const SubhamTypeMotion = lazy(() => import("./pages/experiments/SubhamTypeMotion"));

const LEGACY_TYPE_ROUTE = "/experiments/harshit-type-motion";

const VALID_ROUTES = [
  "/",
  "/projects",
  "/experience",
  "/contact",
  "/writing",
  "/experiments",
  "/experiments/memory-box",
  "/experiments/vending-machine",
  LEGACY_TYPE_ROUTE, // Preserve existing bookmarks.
  "/experiments/subham-type-motion",
  "/experiments/crowd",
];

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!site.url || !VALID_ROUTES.includes(pathname) || pathname === LEGACY_TYPE_ROUTE) return;
    const url = new URL(pathname, site.url).href;
    const canonical = document.createElement("link");
    canonical.rel = "canonical";
    canonical.href = url;
    const ogUrl = document.createElement("meta");
    ogUrl.setAttribute("property", "og:url");
    ogUrl.content = url;
    document.head.append(canonical, ogUrl);
    return () => { canonical.remove(); ogUrl.remove(); };
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const element = document.getElementById(id);

      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "auto" });
        }, 100);

        return;
      }
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function MainLayout({
  onOpenPalette,
}: {
  onOpenPalette: () => void;
}) {
  return (
    <>
      <Hero onOpenPalette={onOpenPalette} />

      <About />

      <Contact />

      <Projects isSearchable={false} limit={4} />

      <Experience isDetailed={false} />
      <Education />

      <OpenSource />

      <TechStack />

      <Writing limit={4} />

      <GithubActivity />
    </>
  );
}

function NotFoundPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--bg)] text-[var(--fg)]">
      <NotFoundSign />
    </div>
  );
}

function AppContent() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { pathname } = useLocation();

  // Only individual experiment pages use the standalone layout.
  // The /experiments gallery keeps the normal portfolio layout.
  const isStandaloneExperiment =
    pathname.startsWith("/experiments/");

  const is404 = !VALID_ROUTES.includes(pathname);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        (e.metaKey || e.ctrlKey) &&
        e.key.toLowerCase() === "k"
      ) {
        e.preventDefault();

        if (!isStandaloneExperiment && !is404) {
          setPaletteOpen((prev) => !prev);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () =>
      window.removeEventListener("keydown", handleKeyDown);
  }, [isStandaloneExperiment, is404]);

  useEffect(() => {
    if (isStandaloneExperiment || is404) {
      setPaletteOpen(false);
    }
  }, [isStandaloneExperiment, is404]);

  return (
    <div
      className={
        isStandaloneExperiment
          ? "relative min-h-screen bg-[var(--bg)] text-[var(--fg)]"
          : "relative min-h-screen bg-[var(--bg)] font-sans text-[var(--fg)] antialiased transition-colors duration-300"
      }
    >
      {!is404 && !isStandaloneExperiment && (
        <Nav onOpenPalette={() => setPaletteOpen(true)} />
      )}

      {!is404 && !isStandaloneExperiment && <SideIndex />}

      <main className={is404 ? "relative" : "relative z-10"}>
        <Routes>
          <Route
            path="/"
            element={
              <MainLayout
                onOpenPalette={() => setPaletteOpen(true)}
              />
            }
          />

          <Route
            path="/projects"
            element={<Projects isSearchable={true} />}
          />

          <Route
            path="/experience"
            element={
              <>
                <Experience isDetailed={true} />
                <Education />
                <OpenSource />
              </>
            }
          />

          <Route path="/contact" element={<ContactPage />} />

          <Route path="/writing" element={<WritingPage />} />

          <Route
            path="/experiments"
            element={<ExperimentsPage />}
          />

          <Route
            path="/experiments/memory-box"
            element={<MemoryBoxPage />}
          />

          <Route
            path="/experiments/vending-machine"
            element={<VendingMachine />}
          />
          <Route
            path={LEGACY_TYPE_ROUTE}
            element={<Navigate replace to="/experiments/subham-type-motion" />}
          />
          <Route path="/experiments/subham-type-motion" element={
            <Suspense fallback={<p role="status" className="p-6 font-mono text-sm">Loading type motion…</p>}>
              <SubhamTypeMotion />
            </Suspense>
          }
          />
          <Route
            path="/experiments/crowd"
            element={<CrowdPage />}
          />
          <Route
            path="/experiments/404"
            element={<NotFoundPage />}
          />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {!is404 && !isStandaloneExperiment && <Footer />}

      {!is404 && !isStandaloneExperiment && (
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
        />
      )}
    </div>
  );
}

function RouteEffects() {
  const { pathname } = useLocation();

  const isStandaloneExperiment =
    pathname.startsWith("/experiments/");

  return isStandaloneExperiment ? null : <BottomBlur />;
}

export function App() {
  const [loading, setLoading] = useState(true);

  return (
    <SoundEffects>
      <ThemeProvider>
        <LenisProvider>
          <VisitorProvider>
            <BrowserRouter>
              {loading && (
                <Preloader onDone={() => setLoading(false)} />
              )}

              <CursorGuide />

              {site.analyticsEnabled && <Analytics />}

              <ScrollToTop />

              <AppContent />

              <RouteEffects />
            </BrowserRouter>
          </VisitorProvider>
        </LenisProvider>
      </ThemeProvider>
    </SoundEffects>
  );
}

export default App;
