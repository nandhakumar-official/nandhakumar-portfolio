"use client";

import { useCallback, useState } from "react";
import CinematicLoader from "./CinematicLoader";
import CustomCursor from "./CustomCursor";
import Navbar from "./Navbar";
import PortfolioPage from "./PortfolioPage";

let hasPlayedLoader = false;

export default function PortfolioClientShell() {
  const [skipIntro] = useState(() => hasPlayedLoader);
  const [heroReady, setHeroReady] = useState(() => hasPlayedLoader);
  const [loaderMounted, setLoaderMounted] = useState(() => !hasPlayedLoader);

  const handleRevealStart = useCallback(() => {
    hasPlayedLoader = true;
    setHeroReady(true);
  }, []);

  const handleComplete = useCallback(() => {
    hasPlayedLoader = true;
    setLoaderMounted(false);
  }, []);

  return (
    <>
      {loaderMounted && (
        <CinematicLoader
          onRevealStart={handleRevealStart}
          onComplete={handleComplete}
        />
      )}
      <CustomCursor />
      <Navbar ready={heroReady} skipIntro={skipIntro} />
      <PortfolioPage ready={heroReady} skipIntro={skipIntro} />
    </>
  );
}
