import { useEffect, useRef } from 'react'

const VERT = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`

const FRAG = `
precision highp float;

uniform vec2  u_resolution;
uniform float u_time;
uniform float u_grain;
uniform float u_intensity;
uniform vec3  u_colors[4];
uniform vec3  u_bg;

vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                     -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
                   + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  float ratio = u_resolution.x / u_resolution.y;
  vec2 p = uv - 0.5;
  p.x *= ratio;

  float t = u_time * 0.055;

  // 三层域扭曲噪声：缓慢流动的雾
  float n1 = snoise(p * 0.55 + vec2(t * 0.38, -t * 0.24));
  float n2 = snoise(p * 0.9 + vec2(-t * 0.3, t * 0.19) + n1 * 0.35);
  float n3 = snoise(p * 1.45 + vec2(t * 0.22, -t * 0.17) + n2 * 0.28);

  vec3 col = u_bg;

  // 柔光云团（mix 而不是叠加，保证整体始终压得很暗）
  col = mix(col, u_colors[0], smoothstep(0.30, 0.95, n1) * 0.20);
  col = mix(col, u_colors[1], smoothstep(0.10, 0.90, n2) * 0.22);
  col = mix(col, u_colors[2], smoothstep(0.20, 0.98, n3) * 0.16);
  col = mix(col, u_colors[3], smoothstep(0.40, 1.00, n1 * n2 * 1.6) * 0.12);

  // 光波：两条横贯画面、被噪声推着走的软带
  float wave = sin(p.x * 1.9 + n2 * 2.1 + t * 2.4) * 0.5 + 0.5;
  wave = wave * wave;
  float bandA = smoothstep(0.34, 0.0, abs(p.y + 0.10 - n1 * 0.26));
  float bandB = smoothstep(0.26, 0.0, abs(p.y - 0.26 - n2 * 0.20));
  float band = clamp(bandA * wave * 0.9 + bandB * (1.0 - wave) * 0.7, 0.0, 1.0);

  col = mix(col, u_colors[1], band * 0.34);
  col = mix(col, u_colors[2], band * band * 0.16);

  // 中心稍暗、四周更暗，保证文字压在背景上依然清楚
  float dist = length(p * vec2(0.75, 1.0));
  float vig = 1.0 - smoothstep(0.28, 1.05, dist);
  col *= mix(0.30, 1.0, vig);
  col *= u_intensity;

  // 胶片颗粒
  float grain = fract(sin(dot(uv, vec2(12.9898, 78.233)) + u_time * 0.7) * 43758.5453);
  col += (grain - 0.5) * u_grain * 0.03;

  gl_FragColor = vec4(max(col, 0.0), 1.0);
}
`

const COLORS = ['#CFF75B', '#6FE3C0', '#4FC3E8', '#7C6BFF']

function hexToRgb(hex) {
  const h = hex.replace('#', '')
  return [
    parseInt(h.slice(0, 2), 16) / 255,
    parseInt(h.slice(2, 4), 16) / 255,
    parseInt(h.slice(4, 6), 16) / 255,
  ]
}

export default function ShaderBackdrop() {
  const hostRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const host = hostRef.current
    if (!canvas || !host) return

    const gl =
      canvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        powerPreference: 'low-power',
      }) || canvas.getContext('experimental-webgl')
    if (!gl) return

    const compile = (type, src) => {
      const shader = gl.createShader(type)
      gl.shaderSource(shader, src)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('compile failed', gl.getShaderInfoLog(shader))
        return null
      }
      return shader
    }

    const vs = compile(gl.VERTEX_SHADER, VERT)
    const fs = compile(gl.FRAGMENT_SHADER, FRAG)
    if (!vs || !fs) return

    const program = gl.createProgram()
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn(gl.getProgramInfoLog(program))
      return
    }
    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)

    const position = gl.getAttribLocation(program, 'position')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

    const uniforms = {
      resolution: gl.getUniformLocation(program, 'u_resolution'),
      time: gl.getUniformLocation(program, 'u_time'),
      grain: gl.getUniformLocation(program, 'u_grain'),
      intensity: gl.getUniformLocation(program, 'u_intensity'),
      colors: gl.getUniformLocation(program, 'u_colors'),
      bg: gl.getUniformLocation(program, 'u_bg'),
    }

    const palette = new Float32Array(COLORS.flatMap(hexToRgb))
    const bg = hexToRgb('#08090a')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      // 着色器是柔和的渐变，按 0.8 倍分辨率渲染再放大，肉眼几乎无差但省一半像素
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5) * 0.8
      const width = Math.max(1, Math.round(host.clientWidth * dpr))
      const height = Math.max(1, Math.round(host.clientHeight * dpr))
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
        gl.viewport(0, 0, width, height)
      }
    }

    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(host)

    const draw = (seconds) => {
      gl.uniform2f(uniforms.resolution, canvas.width, canvas.height)
      gl.uniform1f(uniforms.time, seconds)
      gl.uniform1f(uniforms.grain, 0.55)
      gl.uniform1f(uniforms.intensity, 1.0)
      gl.uniform3fv(uniforms.colors, palette)
      gl.uniform3f(uniforms.bg, bg[0], bg[1], bg[2])
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }

    if (reduceMotion) {
      draw(12)
      return () => observer.disconnect()
    }

    let raf = 0
    const start = performance.now()
    const loop = (now) => {
      draw((now - start) / 1000)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [])

  return (
    <div className="shader-backdrop" ref={hostRef} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  )
}
