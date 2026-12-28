const SOFTWARE_RENDERER = /swiftshader|llvmpipe|softpipe|basic render|software/i;

/**
 * False when WebGL is unavailable or only software-rendered (no GPU, VDI,
 * blocked driver), where the 3D intro would freeze the page instead of animating.
 */
export function hasFastWebGL(): boolean {
  const gl = document
    .createElement("canvas")
    .getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  if (!gl) return false;
  // Chrome can hand out a SwiftShader context despite the flag above, so the
  // renderer name has the final say.
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return !SOFTWARE_RENDERER.test(renderer);
}
