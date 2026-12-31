import { useEffect, useRef } from 'react';
import type { WallpaperId } from '../data/portfolio';

interface PaletteColors {
  base: [number, number, number];
  c1: [number, number, number];
  c2: [number, number, number];
  c3: [number, number, number];
}

const PALETTES: Record<WallpaperId, PaletteColors> = {
  midnight: {
    base: [0.02, 0.032, 0.072],
    c1: [0.08, 0.2, 0.48],
    c2: [0.24, 0.12, 0.42],
    c3: [0.04, 0.34, 0.46],
  },
  sequoia: {
    base: [0.038, 0.022, 0.026],
    c1: [0.42, 0.14, 0.12],
    c2: [0.28, 0.09, 0.18],
    c3: [0.48, 0.24, 0.1],
  },
  sonoma: {
    base: [0.016, 0.048, 0.062],
    c1: [0.05, 0.28, 0.32],
    c2: [0.04, 0.2, 0.38],
    c3: [0.09, 0.36, 0.3],
  },
  ventura: {
    base: [0.028, 0.018, 0.064],
    c1: [0.28, 0.1, 0.48],
    c2: [0.4, 0.11, 0.32],
    c3: [0.1, 0.24, 0.52],
  },
};

const VERT_SHADER = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SHADER = `
precision highp float;

uniform vec2 u_res;
uniform float u_time;
uniform vec3 u_base;
uniform vec3 u_c1;
uniform vec3 u_c2;
uniform vec3 u_c3;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float aspect = u_res.x / max(1.0, u_res.y);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

  float t = u_time * 0.24;

  // Smooth domain-warped liquid-silk flow
  vec2 q = p;
  q.x += 0.34 * sin(q.y * 2.1 + t * 1.05) + 0.16 * cos(q.y * 3.4 - t * 0.72);
  q.y += 0.28 * cos(q.x * 1.9 - t * 0.92) + 0.14 * sin(q.x * 3.1 + t * 0.64);

  vec2 r = q;
  r.x += 0.24 * cos(q.y * 2.6 - t * 0.85 + 1.4);
  r.y += 0.24 * sin(q.x * 2.3 + t * 0.78 - 0.8);

  // Layered luminous silk ribbons
  float ribbonA = smoothstep(-0.7, 0.85, sin(r.x * 2.1 + r.y * 1.4 + t * 0.6));
  float ribbonB = smoothstep(-0.6, 0.9, cos(r.y * 2.5 - r.x * 1.5 - t * 0.48 + 1.2));
  float ribbonC = pow(0.5 + 0.5 * sin(r.x * 1.6 - r.y * 2.8 + t * 0.82), 2.4);

  // Soft studio highlight crest
  float crest = pow(max(0.0, 1.0 - abs(sin(r.x * 1.85 + r.y * 1.15 - t * 0.42))), 5.5);

  vec3 col = u_base;
  col = mix(col, u_c1, ribbonA * 0.62);
  col = mix(col, u_c2, ribbonB * 0.52);
  col = mix(col, u_c3, ribbonC * 0.44);
  col += (u_c1 * 0.22 + u_c3 * 0.28 + vec3(0.06)) * crest * 0.65;

  // Subtle corner vignette for depth & clock legibility
  float vig = smoothstep(1.38, 0.18, length((uv - 0.5) * vec2(1.12, 1.0)));
  col *= mix(0.68, 1.04, vig);

  // Fine anti-banding dither (±0.5 / 255)
  float dither = (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) / 255.0;
  col += dither;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function LiveWallpaperCanvas({ wallpaper }: { wallpaper: WallpaperId }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wallpaperRef = useRef(wallpaper);
  wallpaperRef.current = wallpaper;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const posLoc = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, 'u_res');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uBase = gl.getUniformLocation(program, 'u_base');
    const uC1 = gl.getUniformLocation(program, 'u_c1');
    const uC2 = gl.getUniformLocation(program, 'u_c2');
    const uC3 = gl.getUniformLocation(program, 'u_c3');

    const updateSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(canvas);

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    const start = performance.now();

    const draw = (now: number) => {
      const pal = PALETTES[wallpaperRef.current];
      const elapsed = reducedMotion ? 2.5 : (now - start) / 1000;

      gl.uniform1f(uTime, elapsed);
      gl.uniform3f(uBase, pal.base[0], pal.base[1], pal.base[2]);
      gl.uniform3f(uC1, pal.c1[0], pal.c1[1], pal.c1[2]);
      gl.uniform3f(uC2, pal.c2[0], pal.c2[1], pal.c2[2]);
      gl.uniform3f(uC3, pal.c3[0], pal.c3[1], pal.c3[2]);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="live-wallpaper-canvas"
      aria-hidden="true"
    />
  );
}
