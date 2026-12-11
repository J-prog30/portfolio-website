"use client";

import { useEffect, useRef, type MouseEventHandler, type ReactNode } from "react";

export type MetalConfig = {
  colorBack: string;
  colorTint: string;
};

type LiquidMetalButtonProps = {
  children: ReactNode;
  href?: string;
  icon?: ReactNode;
  metalConfig?: MetalConfig;
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

const defaultMetalConfig: MetalConfig = {
  colorBack: "#3b82f6",
  colorTint: "#93c5fd",
};

const vertexShaderSource = `
attribute vec2 a_position;
varying vec2 v_uv;

void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const fragmentShaderSource = `
precision mediump float;

varying vec2 v_uv;
uniform vec2 u_resolution;
uniform float u_time;
uniform vec3 u_colorBack;
uniform vec3 u_colorTint;

float hash(vec2 point) {
  return fract(sin(dot(point, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 point) {
  vec2 cell = floor(point);
  vec2 local = fract(point);
  local = local * local * (3.0 - 2.0 * local);
  float lower = mix(hash(cell), hash(cell + vec2(1.0, 0.0)), local.x);
  float upper = mix(hash(cell + vec2(0.0, 1.0)), hash(cell + vec2(1.0)), local.x);
  return mix(lower, upper, local.y);
}

float fbm(vec2 point) {
  float value = 0.0;
  float amplitude = 0.5;

  for (int octave = 0; octave < 4; octave++) {
    value += noise(point) * amplitude;
    point = point * 2.03 + vec2(17.1, 9.2);
    amplitude *= 0.5;
  }

  return value;
}

void main() {
  vec2 uv = v_uv;
  uv.x *= u_resolution.x / max(u_resolution.y, 1.0);
  float time = u_time * 0.42;
  float flow = fbm(uv * vec2(2.4, 5.6) + vec2(time, -time * 0.7));
  float detail = fbm(uv * vec2(6.2, 2.1) + vec2(-time * 0.55, time * 0.36));
  float ribbon = sin((uv.x * 2.8 + uv.y * 4.5 + flow * 1.5 + detail * 0.65 + time) * 6.28318);
  float highlight = pow(max(0.0, 1.0 - abs(ribbon)), 10.0);
  float depth = smoothstep(0.18, 0.82, flow * 0.7 + detail * 0.3);

  vec3 color = mix(u_colorBack * 0.32, u_colorBack, depth);
  color = mix(color, u_colorTint, smoothstep(0.4, 0.82, detail) * 0.55);
  color += u_colorTint * highlight * 0.72;

  float edge = min(min(v_uv.x, 1.0 - v_uv.x), min(v_uv.y, 1.0 - v_uv.y));
  float rim = 1.0 - smoothstep(0.0, 0.12, edge);
  color = mix(color, color * 0.7, rim * 0.18);

  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) {
    console.error("Unable to create the liquid-metal shader.");
    return null;
  }

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error("Liquid-metal shader compilation failed:", gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }

  return shader;
}

function parseHexColor(hex: string): [number, number, number] | null {
  const match = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!match) {
    console.error(`Invalid liquid-metal color "${hex}". Use a six-digit hex color.`);
    return null;
  }

  const value = Number.parseInt(match[1], 16);
  return [
    ((value >> 16) & 255) / 255,
    ((value >> 8) & 255) / 255,
    (value & 255) / 255,
  ];
}

export function LiquidMetalButton({
  children,
  href,
  icon,
  metalConfig = defaultMetalConfig,
  onClick,
}: LiquidMetalButtonProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: true,
      powerPreference: "low-power",
    });

    if (!gl) {
      console.warn("WebGL is unavailable; using the liquid-metal CSS fallback.");
      return;
    }

    const colorBack = parseHexColor(metalConfig.colorBack);
    const colorTint = parseHexColor(metalConfig.colorTint);
    if (!colorBack || !colorTint) return;

    const vertexShader = compileShader(gl, gl.VERTEX_SHADER, vertexShaderSource);
    const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSource);

    if (!vertexShader || !fragmentShader) {
      if (vertexShader) gl.deleteShader(vertexShader);
      if (fragmentShader) gl.deleteShader(fragmentShader);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      console.error("Unable to create the liquid-metal shader program.");
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      return;
    }

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Liquid-metal shader linking failed:", gl.getProgramInfoLog(program));
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      return;
    }

    const buffer = gl.createBuffer();
    if (!buffer) {
      console.error("Unable to create the liquid-metal shader buffer.");
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      return;
    }

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const positionLocation = gl.getAttribLocation(program, "a_position");
    const resolutionLocation = gl.getUniformLocation(program, "u_resolution");
    const timeLocation = gl.getUniformLocation(program, "u_time");
    const backColorLocation = gl.getUniformLocation(program, "u_colorBack");
    const tintColorLocation = gl.getUniformLocation(program, "u_colorTint");

    if (
      positionLocation < 0 ||
      !resolutionLocation ||
      !timeLocation ||
      !backColorLocation ||
      !tintColorLocation
    ) {
      console.error("Liquid-metal shader uniforms or attributes are unavailable.");
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      return;
    }

    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);
    gl.uniform3fv(backColorLocation, colorBack);
    gl.uniform3fv(tintColorLocation, colorTint);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frameId = 0;
    let visible = true;

    const render = (timestamp: number) => {
      gl.uniform1f(timeLocation, reducedMotion ? 0 : timestamp / 1000);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const animate = (timestamp: number) => {
      render(timestamp);
      frameId = window.requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (!reducedMotion && visible && frameId === 0) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const stopAnimation = () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };

    const resizeCanvas = () => {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(bounds.width * pixelRatio));
      canvas.height = Math.max(1, Math.round(bounds.height * pixelRatio));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
      render(performance.now());
    };

    const resizeObserver =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(resizeCanvas);
    const intersectionObserver =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible) startAnimation();
            else stopAnimation();
          });

    resizeCanvas();
    if (resizeObserver) resizeObserver.observe(canvas);
    else window.addEventListener("resize", resizeCanvas);

    if (intersectionObserver) intersectionObserver.observe(canvas);
    else startAnimation();

    return () => {
      stopAnimation();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener("resize", resizeCanvas);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, [metalConfig.colorBack, metalConfig.colorTint]);

  const content = (
    <>
      <canvas ref={canvasRef} className="liquid-metal-canvas" aria-hidden="true" />
      <span className="liquid-metal-content">
        <span>{children}</span>
        {icon ? <span className="liquid-metal-icon">{icon}</span> : null}
      </span>
    </>
  );

  return href ? (
    <a className="liquid-metal-button" href={href}>
      {content}
    </a>
  ) : (
    <button className="liquid-metal-button" type="button" onClick={onClick}>
      {content}
    </button>
  );
}
