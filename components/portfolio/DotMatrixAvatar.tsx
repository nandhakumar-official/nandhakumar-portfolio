"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

/**
 * 110x86 calibrated halftone dot-matrix portrait derived from Nandhakumar's portrait.
 * Pure SVG circles only (no raster image shipped):
 *  '.' = background matrix dot
 *  '1'..'9' = quantized luminance weight (light highlight -> deep shadow)
 */
export const PORTRAIT_ROWS = [
  ".............................................124565544431.....................................................",
  "........................................245666667867887676655532..............................................",
  ".....................................3667677777778789977777767666641..........................................",
  ".................................1567777788889898888998888887777778741........................................",
  "...............................2678888888898999999999999999988889877764.......................................",
  "..............................378899999999999999999999999999998999888776......................................",
  ".............................28788899999999999999999988889999999999887776.....................................",
  ".............................68888888888888887666665555556678889999988787.....................................",
  ".............................78888888888887643332322222333445667899888884.....................................",
  ".............................78888889999875433332222222222333335788878883.....................................",
  ".............................88889999976544333322222221122223334788777783.....................................",
  ".............................3999888875444332211111111111111122346777787......................................",
  "...............................89888864444444433333333455666664322577785......................................",
  "................................8888546777778887754457788876654542147783......................................",
  "................................6885466666667887752236777677666553215782......................................",
  ".................................874456776887676631125666676666543214761......................................",
  "................................277444556666654443111333455544222222443463....................................",
  "..............................26556543334444333432111132111111111122453143....................................",
  "..............................36335643322111223321111111221111111223355241....................................",
  "...............................444655432221123445443465333322111223332332.....................................",
  "................................4444544333333336777777753233333333333222......................................",
  ".................................44454444444455677767677666654334433421.......................................",
  "..................................3355455557877777666666678875334333..........................................",
  ".....................................3555678887655554444555666544355..........................................",
  "......................................455677655555445544333456555663..........................................",
  ".......................................576666556678887655555566677531.........................................",
  "........................................4777666666787655555567777532483.......................................",
  ".........................................2888766667887666777887754324775......................................",
  "..........................................57888888999899998887655434776762....................................",
  "...........................................56788999999999887765544677777774...................................",
  "...........................................65666788888877766665567777777777652................................",
  "..........................................89555666777777666666678777777777778766542...........................",
  ".........................................69985556667777666666788777777777788887777776542......................",
  ".......................................169999755566777766666787777777777778887777777777766531.................",
  "....................................467788999876666666666667777777777777788877777777777766666542..............",
  "................................147887678899987766666666789887777777777788887777777777777777766665531.........",
  ".............................466788876788899987776566678999999887777777888877777777777777777777777776652......",
  "........................134677778887789988889976665546999999999999877778887777777777777777777777777766665.....",
  ".....................4667777767888778899988899864444378889999999999998888777777777777777787777777777777666....",
  "..................36777777777888887889999999888863343488999989888888888877777777777777778877777777777777666...",
  "................36777777777788888778888888899998875347999988888888887778777777777777877887888877777777777676..",
  "...............6777787877788888777888888888889999987899988888888888777777777777777778788888887777777777777672.",
  ".............177777888778888887777778888888888889899988888887888777777777777777777787888888877777777777777775.",
  "............2777777887788878877777777777777888888877888888777887777777777777777778888888888788888777777777776.",
  "...........17777787877788778777777777777777788888877888887777777777777777777777788888888888888888887777777776.",
  "...........77788787777888777777777777777777777888888887777777777777777777777777888888888888888888777777777776.",
  "..........678878888778888777777777777777777778888788887777777777777777777777778888889888888888877777777777777.",
  ".........5878888888788887777777777777777777788888788888877777777777777777777888888889888888888888878888777777.",
  ".........7888888888888888877777777777777777788878888888777777777777777788888888888899888888888888888887777777.",
  "........287888888888888888877777777777777778888887888887777777777777788888888888889988888888888888887777777771",
  "........587888888898888888888777777777777788888887788887777777777788888888888888889988888887888888888888777772",
  "........787888888889888888888887777777778888888778788888887777788888888888888888899888888888888888888887777774",
  ".......4888888888889888888888887777777778888887888888888888888888888888888888988898888888888878888887777777774",
  "........888888888888988888888888888888788888888778888888888888888888888888888998998888888887888887777777777773",
  ".......5888888888888988888888888888888888888888878888888888888888888888888888899988888888788887777777777777773",
  ".......6777788888888898888888888888888888888888888888888888888888888888888888899889999888888777777777777777772",
  "......2777888888888889988888888888888888888888888888888888888888888888888889999988752586546888777777777777777.",
  "......6777778888888888988888888888888888888888888888888888888888888888998888999975312331115877777777777777776.",
  ".....57777777788888888998888888888888888888888888888888888888888888888899988897544334444212787777777777777776.",
  "....177777777788888888999988888888888888888888888888888888888888888888889999843332235532124787777777777777775.",
  "....677777777888888888999998888888888888888888888888888888888888888888889998544334432345678877777777777777772.",
  "...477777777888888888899999888888888888888888888888888888888888888888889999543444322442278777777777777777777..",
  "...777777888888888888899999999988888888888888888888888888888888888888899996444543344312478888887777777777774..",
  "..487777778888888888889999877888998888888888887778888888888888888888899985334434543446788888888888888887777...",
  "..777888887888888888898874222345678988888888888888888888888888888888889855556666656688888888888888888777774...",
  ".287777788888888888885333222323344556777778887888888888888888888888877777788777778788888877777778777777777....",
  ".587778888888889888974333322245556536677777777777777788877777777777777777777888888788888888777777777777783....",
  ".67778888888888888985534333246555663777777777777777788778777787787777888888888888888888888888777888777776.....",
  ".6899888898888888886454443335555654577777777777778788877888777888888888888888888888888889888898778887777......",
  "39988888888888888898665444445556557888888888877788888888788887788888888888888888888888888988889977787784......",
  "7888888888888877777877665444676668769999888888888887888888888888888888888888888888888888889888889778786.......",
  "788898888888877777777787655666777887899998888888888878899888888888888888888888888888888888888888888887........",
  "68898888888888888888888888888889999989999999988888888788899988888888888888888888888888888888888888888.........",
  "49988888888888888888888888889999999999999998898898999888888999888888888888888888888888888888888888882.........",
  ".88888888888888888888888888888888888889999999999998899998888888998888888888888888888888888888888886...........",
  ".7888888888888888888888888888888888888888888899999988899998888888888988888888898888999999998888862............",
  ".58888888888888888888888888888888888888888888888899889988888888888888888888888899999999988998898..............",
  "..8888888888888888888888888889988888888888888888888889998889999999999999999999999999988888888897..............",
  "..3988888888889999989999889998888888888888888888888899998777889999999999999999999999888888887893..............",
  "...48999999999999888888999998888888888999889999999999999888899999999999999999999999999888888787...............",
  ".....34555567788999999999999999999999999999999999999999999999999999999999999999999988888888887................",
  "..................3346899999999999999999999999999999999999999999999999999999999988888888888886................",
  "......................8899999999999999999998888888888888888888999998899998888888888888888888883...............",
  "......................8889999999999988888888888888888888888888888888888888888888888888888888887...............",
  ".....................388888888888888888888888888888888888888888888888888888888888888888888888776..............",
  "....................4788888888888888888888777888888888888888888888888888888888888888888888888777..............",
] as const;

const CELL_X = 10;
const CELL_Y = 13.5;
const PAD_Y = 24;
const COLS = PORTRAIT_ROWS[0].length;
const ROWS = PORTRAIT_ROWS.length;
const WIDTH = COLS * CELL_X;
const HEIGHT = ROWS * CELL_Y + PAD_Y * 2;

type ParsedDot = {
  key: string;
  index: number;
  cx: number;
  cy: number;
  level: number; // 0 = backdrop, 1..9 = foreground weight
  r: number;
  baseFillOpacity: number;
};

const PARSED_DOTS: ParsedDot[] = (() => {
  const dots: ParsedDot[] = [];
  for (let r = 0; r < ROWS; r++) {
    const row = PORTRAIT_ROWS[r];
    for (let c = 0; c < COLS; c++) {
      const ch = row[c];
      const cx = c * CELL_X + CELL_X / 2;
      const cy = PAD_Y + r * CELL_Y + CELL_Y / 2;
      const index = r * COLS + c;
      if (ch === ".") {
        dots.push({
          key: `${r}-${c}`,
          index,
          cx,
          cy,
          level: 0,
          r: 0.75,
          baseFillOpacity: 0.08,
        });
      } else {
        const level = Number(ch);
        dots.push({
          key: `${r}-${c}`,
          index,
          cx,
          cy,
          level,
          r: Number((0.85 + (level / 9) * 3.65).toFixed(2)),
          baseFillOpacity: 0.94,
        });
      }
    }
  }
  return dots;
})();

const BASE_INK = "var(--ink)";

function mixInkToAcid(mix: number): string {
  const red = Math.round(17 + 238 * mix);
  const green = Math.round(17 + 60 * mix);
  const blue = Math.round(17 - 17 * mix);
  return `rgb(${red},${green},${blue})`;
}

function resetCircleToRest(el: SVGCircleElement, dot: ParsedDot) {
  el.setAttribute("cx", String(dot.cx));
  el.setAttribute("cy", String(dot.cy));
  el.setAttribute("r", String(dot.r));
  el.setAttribute("fill", BASE_INK);
  el.setAttribute("fill-opacity", String(dot.baseFillOpacity));
}

type DotMatrixAvatarProps = {
  size?: "sm" | "lg";
  bordered?: boolean;
  className?: string;
};

export default function DotMatrixAvatar({
  size = "lg",
  bordered = true,
  className = "",
}: DotMatrixAvatarProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const circleRefs = useRef<(SVGCircleElement | null)[]>([]);
  const [hovered, setHovered] = useState(false);

  const animRef = useRef({
    rafId: 0,
    touchTimerId: 0,
    targetX: WIDTH / 2,
    targetY: HEIGHT / 2,
    curX: WIDTH / 2,
    curY: HEIGHT / 2,
    targetStrength: 0,
    strength: 0,
    frameStamp: 0,
    stamps: new Uint32Array(PARSED_DOTS.length),
    dirtyIndices: [] as number[],
  });

  const stopAndResetAll = useCallback(() => {
    const state = animRef.current;
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = 0;
    }
    if (state.touchTimerId) {
      window.clearTimeout(state.touchTimerId);
      state.touchTimerId = 0;
    }
    for (const idx of state.dirtyIndices) {
      const el = circleRefs.current[idx];
      if (el) resetCircleToRest(el, PARSED_DOTS[idx]);
    }
    state.dirtyIndices.length = 0;
    state.stamps.fill(0);
    state.frameStamp = 0;
    state.strength = 0;
    state.targetStrength = 0;
  }, []);

  useEffect(() => stopAndResetAll, [stopAndResetAll]);

  const startLoop = useCallback(() => {
    const state = animRef.current;
    if (state.rafId) return;

    const influenceRadius = size === "lg" ? 175 : 275;
    const radiusSq = influenceRadius * influenceRadius;
    const maxPush = size === "lg" ? 4.2 : 5.0;

    const tick = () => {
      state.curX += (state.targetX - state.curX) * 0.24;
      state.curY += (state.targetY - state.curY) * 0.24;
      state.strength += (state.targetStrength - state.strength) * 0.18;

      if (state.strength < 0.004 && state.targetStrength === 0) {
        for (const idx of state.dirtyIndices) {
          const el = circleRefs.current[idx];
          if (el) resetCircleToRest(el, PARSED_DOTS[idx]);
        }
        state.dirtyIndices.length = 0;
        state.strength = 0;
        state.rafId = 0;
        return;
      }

      if (state.frameStamp === 0xffffffff) {
        state.stamps.fill(0);
        state.frameStamp = 0;
      }
      const stamp = ++state.frameStamp;
      const prevDirty = state.dirtyIndices;
      const nextDirty: number[] = [];

      const minCol = Math.max(0, Math.floor((state.curX - influenceRadius) / CELL_X));
      const maxCol = Math.min(COLS - 1, Math.ceil((state.curX + influenceRadius) / CELL_X));
      const minRow = Math.max(0, Math.floor((state.curY - PAD_Y - influenceRadius) / CELL_Y));
      const maxRow = Math.min(ROWS - 1, Math.ceil((state.curY - PAD_Y + influenceRadius) / CELL_Y));

      for (let r = minRow; r <= maxRow; r++) {
        const rowOffset = r * COLS;
        for (let c = minCol; c <= maxCol; c++) {
          const idx = rowOffset + c;
          const dot = PARSED_DOTS[idx];
          const dx = dot.cx - state.curX;
          const dy = dot.cy - state.curY;
          const distSq = dx * dx + dy * dy;
          if (distSq >= radiusSq) continue;

          const el = circleRefs.current[idx];
          if (!el) continue;

          const dist = Math.sqrt(distSq);
          const u = 1 - dist / influenceRadius;
          const falloff = u * u * (3 - 2 * u);
          const localStrength = falloff * state.strength;

          const push =
            Math.sin(u * Math.PI) * state.strength * (dot.level === 0 ? 2.4 : maxPush);
          const invDist = dist > 0.001 ? 1 / dist : 0;
          const nextCx = dot.cx + dx * invDist * push;
          const nextCy = dot.cy + dy * invDist * push;

          const isBackdrop = dot.level === 0;
          const nextR = isBackdrop
            ? dot.r + localStrength * 1.15
            : Math.min(4.85, dot.r + (dot.level <= 4 ? 1.15 : 0.72) * localStrength);
          const mix = isBackdrop
            ? Math.min(1, localStrength * 1.15)
            : Math.min(
                1,
                Math.pow(falloff, 0.75) * state.strength * (0.58 + (dot.level / 9) * 0.55)
              );
          const nextOpacity = dot.baseFillOpacity + localStrength * (isBackdrop ? 0.42 : 0.06);

          el.setAttribute("cx", nextCx.toFixed(2));
          el.setAttribute("cy", nextCy.toFixed(2));
          el.setAttribute("r", nextR.toFixed(2));
          el.setAttribute("fill", mixInkToAcid(mix));
          el.setAttribute("fill-opacity", nextOpacity.toFixed(2));

          state.stamps[idx] = stamp;
          nextDirty.push(idx);
        }
      }

      for (const idx of prevDirty) {
        if (state.stamps[idx] !== stamp) {
          const el = circleRefs.current[idx];
          if (el) resetCircleToRest(el, PARSED_DOTS[idx]);
        }
      }

      state.dirtyIndices = nextDirty;
      state.rafId = requestAnimationFrame(tick);
    };

    state.rafId = requestAnimationFrame(tick);
  }, [size]);

  const updatePointerTarget = useCallback(
    (clientX: number, clientY: number, snap = false) => {
      const svg = svgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const x = Math.max(0, Math.min(WIDTH, ((clientX - rect.left) / rect.width) * WIDTH));
      const y = Math.max(0, Math.min(HEIGHT, ((clientY - rect.top) / rect.height) * HEIGHT));
      const state = animRef.current;
      state.targetX = x;
      state.targetY = y;
      if (snap) {
        state.curX = x;
        state.curY = y;
      }
      state.targetStrength = 1;
      startLoop();
    },
    [startLoop]
  );

  const handlePointerEnter = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    setHovered(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    updatePointerTarget(event.clientX, event.clientY, true);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    updatePointerTarget(event.clientX, event.clientY);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const state = animRef.current;
    if (state.touchTimerId) {
      window.clearTimeout(state.touchTimerId);
    }
    updatePointerTarget(event.clientX, event.clientY, true);
    state.touchTimerId = window.setTimeout(() => {
      state.targetStrength = 0;
      state.touchTimerId = 0;
    }, 280);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    animRef.current.targetStrength = 0;
  };

  const staticDots = useMemo(
    () =>
      PARSED_DOTS.map((dot) => (
        <circle
          key={dot.key}
          ref={(el) => {
            circleRefs.current[dot.index] = el;
          }}
          cx={dot.cx}
          cy={dot.cy}
          r={dot.r}
          fill={BASE_INK}
          fillOpacity={dot.baseFillOpacity}
        />
      )),
    []
  );

  return (
    <div
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      style={size === "lg" ? { aspectRatio: `${WIDTH} / ${HEIGHT}` } : undefined}
      className={`relative select-none overflow-hidden transition-colors duration-300 ${
        size === "sm"
          ? `h-[104px] w-[95px] rounded-xl max-[560px]:h-[92px] max-[560px]:w-[84px] ${
              bordered ? "bg-[var(--soft)] p-1" : "bg-transparent p-0"
            }`
          : `w-full rounded-2xl ${
              bordered ? "bg-[var(--soft)] p-3 sm:p-4" : "bg-transparent p-0"
            }`
      } ${
        bordered
          ? `border ${
              hovered
                ? "border-[var(--acid)]/60"
                : "border-[var(--line)] group-hover:border-[var(--acid)]/60"
            }`
          : "border-0"
      } ${className}`}
      aria-label="Halftone dot-matrix portrait of Nandhakumar"
      role="img"
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="h-full w-full"
        aria-hidden="true"
      >
        {staticDots}
      </svg>
    </div>
  );
}
