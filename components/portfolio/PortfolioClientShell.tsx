"use client";

import { useCallback, useState } from "react";
import CinematicLoader from "./CinematicLoader";
import CustomCursor from "./CustomCursor";
import Navbar from "./Navbar";
import PortfolioPage from "./PortfolioPage";

export default function PortfolioClientShell() {
  const [heroReady, setHeroReady] = useState(false);
  const [loaderMounted, setLoaderMounted] = useState(true);

  const handleRevealStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleComplete = useCallback(() => {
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
      <Navbar ready={heroReady} />
      <PortfolioPage ready={heroReady} />
    </>
  );
}
