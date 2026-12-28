import * as THREE from "three";
import { ACCENT_BLUE, ACCENT_CYAN, ACCENT_ORANGE, type Domain, type Theme } from "./scene-config";

// The Domain-Color Rule (DESIGN.md): blue = cloud architecture, cyan =
// platform engineering/DevOps/data, orange = FinOps/cost. The 3D assembly
// encodes this directly in its own geometry (see blocks-data.ts), not only in
// the 2D DOM icon overlay layered on top in intro-sequence.tsx. Architecture
// (blue) stays the dominant/majority domain — it's the chassis's "home" color
// and the core's color — cyan and orange appear only on a minority of accent
// strips, so the scene reads as one system with three legible specialities,
// not a rainbow.
//
// The scene has TWO deliberate material identities, one per theme, not one
// look that merely survives on both backgrounds:
//   • dark  — glowing modules in a data-center void: near-black metal chassis,
//             bright emissive accent strips, blue rim light, generous bloom.
//   • light — a crisp isometric architecture diagram on paper: light cool-grey
//             module tiles, saturated (not neon) painted indicator strips,
//             even ambient fill, restrained bloom. On white, the dark-void
//             recipe reads as heavy black bricks; this one reads as intentional
//             light-mode hardware.
// Both use the site's own accents (--color-blue/cyan/orange in globals.css) at
// each theme's value — kept as plain hex since three.js materials don't read
// CSS custom properties.

// Bright, glow-forward accents for the dark void.
const DOMAIN_COLOR_DARK: Record<Domain, string> = {
  blue: ACCENT_BLUE,
  cyan: ACCENT_CYAN,
  orange: ACCENT_ORANGE,
};
// The site's own light-mode accents — saturated enough to read as painted
// indicators on white without the neon glare the dark hexes get there.
const DOMAIN_COLOR_LIGHT: Record<Domain, string> = {
  blue: "#1f6fe0",
  cyan: "#0e9aa3",
  orange: "#e0641b",
};

export function domainColor(domain: Domain, theme: Theme = "dark"): string {
  return (theme === "light" ? DOMAIN_COLOR_LIGHT : DOMAIN_COLOR_DARK)[domain];
}

// Chassis stays a single neutral shell regardless of domain — the module's
// "body" is quiet by design; only its accent strip declares which domain it
// belongs to. Dark: near-black metal for the void (nudged one step up from
// pure void-black so a scattered, unlit block still has a sliver of presence
// against the near-black background at rest — see SCENE.restOpacity below).
// Light: a mid cool-grey tile that has real presence on white (darker than
// the page's surface-1) and reads as matte hardware, not a shiny black slab.
export function chassisMaterial(theme: Theme) {
  return theme === "light"
    ? new THREE.MeshStandardMaterial({ color: "#c2ccd8", metalness: 0.15, roughness: 0.62 })
    : new THREE.MeshStandardMaterial({ color: "#131b28", metalness: 0.6, roughness: 0.35 });
}

// The accent strip doesn't float on the chassis face as a flat decal — it
// sits inset in a recessed bezel, like a real panel-mounted status light.
// The bezel is a single shared material (it's domain-neutral, unlike the
// strip) sitting just behind the strip and slightly larger, so its edges
// read as a shadowed frame. This is the one "sharpen the detail" addition:
// it costs one extra mesh per block but is what makes the strip read as a
// mounted indicator rather than a sticker.
export function bezelMaterial(theme: Theme) {
  return theme === "light"
    ? new THREE.MeshStandardMaterial({ color: "#8b96a6", metalness: 0.1, roughness: 0.55 })
    : new THREE.MeshStandardMaterial({ color: "#05070c", metalness: 0.1, roughness: 0.85 });
}

export function accentMaterial(domain: Domain, theme: Theme) {
  const color = domainColor(domain, theme);
  // Lower emissive in light: on white the strip should read as a painted
  // indicator, not a glare; in the dark void it's a light coming online.
  return new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: theme === "light" ? 0.55 : 1.05,
    metalness: theme === "light" ? 0.1 : 0.2,
    roughness: theme === "light" ? 0.5 : 0.4,
  });
}

// The core is the architecture domain's hub — always blue, the dominant,
// central discipline the whole assembly orbits around. Softer emissive in
// light so it's a solid saturated hub rather than a bloom blaster on white.
export function coreMaterial(theme: Theme) {
  const color = domainColor("blue", theme);
  return new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: theme === "light" ? 0.7 : 1,
    metalness: 0.1,
    roughness: 0.2,
  });
}
