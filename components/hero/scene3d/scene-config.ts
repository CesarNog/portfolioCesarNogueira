// Must stay free of three.js imports: IntroSequence reads SCENE statically, and
// anything imported here ships in the initial bundle instead of the lazy
// HeroCanvas chunk.

export type Theme = "light" | "dark";

export const ACCENT_BLUE = "#3b82f6";
export const ACCENT_CYAN = "#22b8c4";
export const ACCENT_ORANGE = "#f59e5b";

export type Domain = "blue" | "cyan" | "orange";

// Per-theme lighting, bloom, and the core's ignite/point-light ranges. Dark
// leans on a strong rim + generous bloom to carve glowing edges out of the
// void; light leans on high even ambient fill (so the grey tiles read as lit
// hardware, not shadowed) with a restrained rim and bloom so white doesn't
// turn to muddy haze.
export const SCENE: Record<
  Theme,
  {
    ambient: number;
    dir: number;
    rim: number;
    rimColor: string;
    bloom: { intensity: number; threshold: number };
    point: { base: number; ignite: number; color: string };
    coreIgnite: { base: number; scale: number };
    /**
     * The 2D DOM wrapper's rest-state opacity (IntroSequence's canvasWrapRef,
     * before the GSAP timeline ramps it to 1 in segment B) — how much of the
     * scattered, not-yet-assembled blocks shows through at progress=0. Dark
     * was 0.16 site-wide; combined with a near-black chassis on a near-black
     * background that's effectively invisible, so the assembly has no visible
     * "before" to animate from. Raised per-theme rather than to one shared
     * value: dark needs the bigger jump (worst contrast case), light's grey-
     * on-white chassis already has some natural presence at low opacity.
     */
    restOpacity: number;
  }
> = {
  dark: {
    ambient: 0.3,
    dir: 0.7,
    rim: 0.9,
    rimColor: ACCENT_BLUE,
    bloom: { intensity: 0.5, threshold: 0.35 },
    point: { base: 1.2, ignite: 6, color: ACCENT_BLUE },
    coreIgnite: { base: 0.6, scale: 3 },
    restOpacity: 0.34,
  },
  light: {
    ambient: 0.92,
    dir: 0.5,
    rim: 0.38,
    rimColor: "#1f6fe0",
    bloom: { intensity: 0.22, threshold: 0.68 },
    point: { base: 0.55, ignite: 2.4, color: "#1f6fe0" },
    coreIgnite: { base: 0.5, scale: 1.6 },
    restOpacity: 0.24,
  },
};
