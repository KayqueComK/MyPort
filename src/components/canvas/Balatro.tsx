"use client";

import { Renderer, Program, Mesh, Triangle } from "ogl";
import { useEffect, useRef } from "react";

import "./Balatro.css";

function hexToVec4(hex: string): [number, number, number, number] {
  const hexStr = hex.replace("#", "");
  let r = 0,
    g = 0,
    b = 0,
    a = 1;
  if (hexStr.length === 6) {
    r = parseInt(hexStr.slice(0, 2), 16) / 255;
    g = parseInt(hexStr.slice(2, 4), 16) / 255;
    b = parseInt(hexStr.slice(4, 6), 16) / 255;
  } else if (hexStr.length === 8) {
    r = parseInt(hexStr.slice(0, 2), 16) / 255;
    g = parseInt(hexStr.slice(2, 4), 16) / 255;
    b = parseInt(hexStr.slice(4, 6), 16) / 255;
    a = parseInt(hexStr.slice(6, 8), 16) / 255;
  }
  return [r, g, b, a];
}

const vertexShader = `
attribute vec2 uv;
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0, 1);
}
`;

const fragmentShader = `
precision highp float;

#define PI 3.14159265359

uniform float iTime;
uniform vec3 iResolution;
uniform float uSpinRotation;
uniform float uSpinSpeed;
uniform vec2 uOffset;
uniform vec4 uColor1;
uniform vec4 uColor2;
uniform vec4 uColor3;
uniform float uContrast;
uniform float uLighting;
uniform float uSpinAmount;
uniform float uPixelFilter;
uniform float uSpinEase;
uniform bool uIsRotate;
uniform vec2 uMouse;

varying vec2 vUv;

vec4 effect(vec2 screenSize, vec2 screen_coords) {
    float pixel_size = length(screenSize.xy) / uPixelFilter;
    vec2 uv = (floor(screen_coords.xy * (1.0 / pixel_size)) * pixel_size - 0.5 * screenSize.xy) / length(screenSize.xy) - uOffset;
    float uv_len = length(uv);
    
    float speed = (uSpinRotation * uSpinEase * 0.2);
    if(uIsRotate){
       speed = iTime * speed;
    }
    speed += 302.2;
    
    float mouseInfluence = (uMouse.x * 2.0 - 1.0);
    speed += mouseInfluence * 0.1;
    
    float new_pixel_angle = atan(uv.y, uv.x) + speed - uSpinEase * 20.0 * (uSpinAmount * uv_len + (1.0 - uSpinAmount));
    vec2 mid = (screenSize.xy / length(screenSize.xy)) / 2.0;
    uv = (vec2(uv_len * cos(new_pixel_angle) + mid.x, uv_len * sin(new_pixel_angle) + mid.y) - mid);
    
    uv *= 30.0;
    float baseSpeed = iTime * uSpinSpeed;
    speed = baseSpeed + mouseInfluence * 2.0;
    
    vec2 uv2 = vec2(uv.x + uv.y);
    
    for(int i = 0; i < 5; i++) {
        uv2 += sin(max(uv.x, uv.y)) + uv;
        uv += 0.5 * vec2(
            cos(5.1123314 + 0.353 * uv2.y + speed * 0.131121),
            sin(uv2.x - 0.113 * speed)
        );
        uv -= cos(uv.x + uv.y) - sin(uv.x * 0.711 - uv.y);
    }
    
    float contrast_mod = (0.25 * uContrast + 0.5 * uSpinAmount + 1.2);
    float paint_res = min(2.0, max(0.0, length(uv) * 0.035 * contrast_mod));
    float c1p = max(0.0, 1.0 - contrast_mod * abs(1.0 - paint_res));
    float c2p = max(0.0, 1.0 - contrast_mod * abs(paint_res));
    float c3p = 1.0 - min(1.0, c1p + c2p);
    float light = (uLighting - 0.2) * max(c1p * 5.0 - 4.0, 0.0) + uLighting * max(c2p * 5.0 - 4.0, 0.0);
    
    return (0.3 / uContrast) * uColor1 + (1.0 - 0.3 / uContrast) * (uColor1 * c1p + uColor2 * c2p + vec4(c3p * uColor3.rgb, c3p * uColor1.a)) + light;
}

void main() {
    vec2 uv = vUv * iResolution.xy;
    gl_FragColor = effect(iResolution.xy, uv);
}
`;

/**
 * true quando o WebGL só existe via renderização por software (CPU).
 * `failIfMajorPerformanceCaveat` faz o navegador recusar o contexto nesse caso.
 */
function isSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const fast = canvas.getContext("webgl", { failIfMajorPerformanceCaveat: true });
    if (!fast) return true;
    // Alguns navegadores não recusam o contexto: confere o nome do renderizador.
    const info = fast.getExtension("WEBGL_debug_renderer_info");
    const name = info ? String(fast.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    fast.getExtension("WEBGL_lose_context")?.loseContext();
    return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
  } catch {
    return true;
  }
}

interface BalatroPropTypes {
  spinRotation?: number;
  spinSpeed?: number;
  offset?: [number, number];
  color1?: string;
  color2?: string;
  color3?: string;
  contrast?: number;
  lighting?: number;
  spinAmount?: number;
  pixelFilter?: number;
  spinEase?: number;
  isRotate?: boolean;
  mouseInteraction?: boolean;
}

const DEFAULT_OFFSET: [number, number] = [0.0, 0.0];

export default function Balatro({
  spinRotation = -0.5,
  spinSpeed = 1.8,
  offset = DEFAULT_OFFSET,
  color1 = "#DE443B",
  color2 = "#006BB4",
  color3 = "#162325",
  contrast = 3.5,
  lighting = 0.4,
  spinAmount = 0.25,
  pixelFilter = 1200.0,
  spinEase = 1.0,
  isRotate = false,
  mouseInteraction = true,
}: BalatroPropTypes) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    // Sem aceleração de GPU (aceleração de hardware desligada, driver antigo,
    // VM/área de trabalho remota) o navegador roda o WebGL na CPU. O shader em
    // tela cheia derruba a página inteira para poucos FPS e trava as outras
    // animações. Detectamos esse caso para começar já em baixa resolução.
    const softwareGL = isSoftwareWebGL();

    let renderer: Renderer;
    try {
      renderer = new Renderer({ dpr: 1, alpha: true });
      if (!renderer.gl) throw new Error("WebGL indisponível");
    } catch {
      // Nenhum WebGL: mostra um fundo estático em CSS em vez de quebrar a página.
      container.classList.add("balatro-fallback");
      return () => container.classList.remove("balatro-fallback");
    }
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);

    const MAX_DPR = Math.min(window.devicePixelRatio, 1.5);
    const MIN_DPR = 0.15;
    // Em modo software, limita a quantidade de pixels renderizados por quadro.
    const SOFTWARE_PIXEL_BUDGET = 200_000;
    let dpr = MAX_DPR;

    // eslint-disable-next-line prefer-const
    let program: Program;

    function resize() {
      const w = container.offsetWidth || 1;
      const h = container.offsetHeight || 1;
      if (softwareGL) {
        dpr = Math.min(dpr, Math.max(MIN_DPR, Math.sqrt(SOFTWARE_PIXEL_BUDGET / (w * h))));
      }
      renderer.dpr = dpr;
      renderer.setSize(w, h);
      // O canvas pode ter resolução menor que a tela; o CSS o estica.
      gl.canvas.style.width = "100%";
      gl.canvas.style.height = "100%";
      if (program) {
        program.uniforms.iResolution.value = [
          gl.canvas.width,
          gl.canvas.height,
          gl.canvas.width / gl.canvas.height,
        ];
      }
    }
    window.addEventListener("resize", resize);
    resize();

    const geometry = new Triangle(gl);
    program = new Program(gl, {
      vertex: vertexShader,
      fragment: fragmentShader,
      uniforms: {
        iTime: { value: 0 },
        iResolution: {
          value: [gl.canvas.width, gl.canvas.height, gl.canvas.width / gl.canvas.height],
        },
        uSpinRotation: { value: spinRotation },
        uSpinSpeed: { value: spinSpeed },
        uOffset: { value: offset },
        uColor1: { value: hexToVec4(color1) },
        uColor2: { value: hexToVec4(color2) },
        uColor3: { value: hexToVec4(color3) },
        uContrast: { value: contrast },
        uLighting: { value: lighting },
        uSpinAmount: { value: spinAmount },
        uPixelFilter: { value: pixelFilter },
        uSpinEase: { value: spinEase },
        uIsRotate: { value: isRotate },
        uMouse: { value: [0.5, 0.5] },
      },
    });

    const mesh = new Mesh(gl, { geometry, program });
    let animationFrameId = 0;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Resolução adaptativa: mede o tempo entre quadros e, se o computador não
    // acompanhar, reduz a resolução interna do canvas até ficar fluido.
    const SAMPLE_FRAMES = 20;
    const SAMPLE_MS = 600; // avalia a cada 20 quadros ou 600 ms
    const TARGET_FRAME_MS = 22; // ~45 FPS
    const SLOW_FRAME_MS = 34; // abaixo de ~30 FPS
    let lastTime = 0;
    let frameCount = 0;
    let frameTimeSum = 0;
    let gaveUp = false;

    function adapt(time: number) {
      if (lastTime) {
        const delta = time - lastTime;
        // Ignora pausas longas (aba em segundo plano, etc.).
        if (delta < 1000) {
          frameTimeSum += delta;
          frameCount++;
        }
      }
      lastTime = time;
      if (frameCount < 3 || (frameCount < SAMPLE_FRAMES && frameTimeSum < SAMPLE_MS)) return;
      const avg = frameTimeSum / frameCount;
      frameCount = 0;
      frameTimeSum = 0;
      if (avg <= SLOW_FRAME_MS) return;
      if (dpr > MIN_DPR) {
        // O custo é proporcional ao número de pixels (dpr²).
        const scale = Math.min(0.8, Math.sqrt(TARGET_FRAME_MS / avg));
        dpr = Math.max(MIN_DPR, dpr * scale);
        resize();
      } else {
        // Nem em resolução mínima ficou fluido: para em um quadro estático
        // para não travar o resto do site.
        gaveUp = true;
      }
    }

    function update(time: number) {
      program.uniforms.iTime.value = time * 0.001;
      renderer.render({ scene: mesh });
      adapt(time);
      if (gaveUp) return;
      animationFrameId = requestAnimationFrame(update);
    }

    function isStatic() {
      return reducedMotion.matches || gaveUp;
    }

    function start() {
      cancelAnimationFrame(animationFrameId);
      lastTime = 0;
      frameCount = 0;
      frameTimeSum = 0;
      if (isStatic()) {
        // Movimento reduzido: desenha apenas um quadro estático.
        if (reducedMotion.matches) program.uniforms.iTime.value = 0;
        renderer.render({ scene: mesh });
        return;
      }
      animationFrameId = requestAnimationFrame(update);
    }

    function handleVisibility() {
      if (document.hidden) {
        cancelAnimationFrame(animationFrameId);
      } else {
        start();
      }
    }

    function redrawIfStatic() {
      if (isStatic()) renderer.render({ scene: mesh });
    }

    start();
    document.addEventListener("visibilitychange", handleVisibility);
    reducedMotion.addEventListener("change", start);
    window.addEventListener("resize", redrawIfStatic);
    container.appendChild(gl.canvas);

    function handleMouseMove(e: MouseEvent) {
      if (!mouseInteraction) return;
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = 1.0 - (e.clientY - rect.top) / rect.height;
      program.uniforms.uMouse.value = [x, y];
    }
    container.addEventListener("mousemove", handleMouseMove);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("resize", redrawIfStatic);
      document.removeEventListener("visibilitychange", handleVisibility);
      reducedMotion.removeEventListener("change", start);
      container.removeEventListener("mousemove", handleMouseMove);
      if (container.contains(gl.canvas)) {
        container.removeChild(gl.canvas);
      }
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [
    spinRotation,
    spinSpeed,
    offset,
    color1,
    color2,
    color3,
    contrast,
    lighting,
    spinAmount,
    pixelFilter,
    spinEase,
    isRotate,
    mouseInteraction,
  ]);

  return <div ref={containerRef} className="balatro-container" />;
}
