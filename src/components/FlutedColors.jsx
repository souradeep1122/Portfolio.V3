import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const shader = {
  vertex: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragment: `
    #ifdef GL_ES
    precision mediump float;
    #endif

    uniform vec2 iResolution;
    uniform vec2 iMouse;
    uniform float columns;
    uniform vec3 uColors[6];
    uniform int uColorCount;

    varying vec2 vUv;

    vec3 getMultiColor(float t)
    {
      float clamped = clamp(t, 0.0, 1.0);
      float seg = clamped * float(uColorCount - 1);
      int idx = int(floor(seg));
      float f = smoothstep(0.0, 1.0, fract(seg));
      vec3 c = uColors[0];
      for (int i = 0; i < 5; i++) {
        if (i == idx && i + 1 < uColorCount) {
          c = mix(uColors[i], uColors[i + 1], f);
        }
      }
      if (idx >= uColorCount - 1) {
        c = uColors[uColorCount - 1];
      }
      return c;
    }

    void mainImage(out vec4 fragColor, in vec2 fragCoord)
    {
      vec2 uv = fragCoord.xy / iResolution.xy;
      vec3 col = getMultiColor(uv.y * 0.8 + uv.x * 0.2);
      vec2 offset = vec2(iMouse.x / iResolution.x, iMouse.y / iResolution.y);
      vec3 cir = 1.0 - vec3(length(uv - offset)) - length(uv - offset);
      vec3 ran = vec3(fract(uv.x * columns));
      col = cir + col - ran;
      fragColor = vec4(col, 1.0);
    }

    void main() {
      mainImage(gl_FragColor, vUv * iResolution.xy);
    }
  `,
};

/**
 * Fluted Colors Shader (adapted from Framer Colors module)
 */
export default function FlutedColors({
  columns = 12,
  colors = ['#012924', '#013E37', '#0A7A6C', '#46B39D', '#FFEFB4'],
  className = '',
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(
      width / -2,
      width / 2,
      height / 2,
      height / -2,
      0.1,
      10
    );
    camera.position.z = 1;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const palette = colors.slice(0, 6);
    const colorUniformArray = Array.from({ length: 6 }, (_, i) => {
      const hex = palette[Math.min(i, palette.length - 1)] || '#013E37';
      return new THREE.Color(hex);
    });

    const uniforms = {
      iResolution: { value: new THREE.Vector2(width, height) },
      iMouse: { value: new THREE.Vector2(width * 0.5, height * 0.55) },
      columns: { value: columns },
      uColors: { value: colorUniformArray },
      uColorCount: { value: Math.max(palette.length, 2) },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: shader.vertex,
      fragmentShader: shader.fragment,
    });

    const plane = new THREE.PlaneGeometry(width, height);
    const mesh = new THREE.Mesh(plane, material);
    scene.add(mesh);

    let rafId = 0;
    const animate = () => {
      renderer.render(scene, camera);
      if (!prefersReduced) {
        rafId = requestAnimationFrame(animate);
      }
    };
    animate();

    const updatePointer = (clientX, clientY) => {
      if (prefersReduced) return;
      const rect = container.getBoundingClientRect();
      uniforms.iMouse.value.x = clientX - rect.left;
      uniforms.iMouse.value.y = rect.height - (clientY - rect.top);
    };

    const onMouseMove = (event) => {
      updatePointer(event.clientX, event.clientY);
    };

    const onTouchMove = (event) => {
      if (event.touches && event.touches[0]) {
        updatePointer(event.touches[0].clientX, event.touches[0].clientY);
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchstart', onTouchMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth || window.innerWidth;
      const newHeight = container.clientHeight || window.innerHeight;
      camera.left = newWidth / -2;
      camera.right = newWidth / 2;
      camera.top = newHeight / 2;
      camera.bottom = newHeight / -2;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
      uniforms.iResolution.value.set(newWidth, newHeight);
      mesh.geometry.dispose();
      mesh.geometry = new THREE.PlaneGeometry(newWidth, newHeight);
      if (prefersReduced) renderer.render(scene, camera);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchstart', onTouchMove);
      window.removeEventListener('touchmove', onTouchMove);
      resizeObserver.disconnect();
      mesh.geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [columns, colors]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
