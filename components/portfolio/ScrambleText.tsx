"use client";

import {
  type FocusEventHandler,
  type MouseEventHandler,
  type PointerEventHandler,
  type ReactNode,
  useEffect,
  useRef,
} from "react";
import gsap from "gsap";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";

gsap.registerPlugin(ScrambleTextPlugin);

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_";

type ScrambleTextProps = {
  text: string;
  as?: "a" | "span";
  ariaCurrent?: "page" | "step" | "location" | "date" | "time" | true | false;
  ariaLabel?: string;
  className?: string;
  focusable?: boolean;
  href?: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export default function ScrambleText({
  text,
  as = "span",
  ariaCurrent,
  ariaLabel = text,
  className = "",
  focusable = false,
  href,
  prefix,
  suffix,
  onClick,
}: ScrambleTextProps) {
  const visualRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = visualRef.current;
    return () => {
      if (el) {
        gsap.killTweensOf(el);
        el.textContent = text;
      }
    };
  }, [text]);

  const run = () => {
    const el = visualRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = text;
      return;
    }

    gsap.killTweensOf(el);
    gsap.to(el, {
      duration: 0.52,
      ease: "none",
      scrambleText: {
        text,
        chars: SCRAMBLE_CHARS,
        speed: 0.6,
        revealDelay: 0.08,
        tweenLength: false,
      },
    });
  };

  const handlePointerDown: PointerEventHandler<HTMLElement> = (event) => {
    if (event.pointerType === "touch") run();
  };
  const handleMouseEnter: MouseEventHandler<HTMLElement> = () => run();
  const handleFocus: FocusEventHandler<HTMLElement> = () => run();

  const content = (
    <>
      {prefix}
      <span ref={visualRef} className="scramble-visual" aria-hidden="true">
        {text}
      </span>
      {suffix}
    </>
  );

  const sharedProps = {
    "aria-label": ariaLabel,
    "aria-current": ariaCurrent,
    className: `scramble-target ${className}`.trim(),
    onFocus: handleFocus,
    onMouseEnter: handleMouseEnter,
    onPointerDown: handlePointerDown,
  };

  if (as === "a") {
    return (
      <a {...sharedProps} href={href} onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <span {...sharedProps} tabIndex={focusable ? 0 : undefined}>
      {content}
    </span>
  );
}
