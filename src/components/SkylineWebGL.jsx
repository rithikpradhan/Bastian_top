import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform sampler2D uTexA;
  uniform sampler2D uTexB;
  uniform float uTexARatio;
  uniform float uTexBRatio;
  uniform float uCanvasRatio;
  uniform float uMix;
  uniform float uScrollReveal;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uHover;

  varying vec2 vUv;

  // Aspect-ratio preserving object-fit: cover UV calculation
  vec2 coverUv(vec2 uv, float imgRatio, float boxRatio) {
    vec2 s = vec2(1.0);
    if (boxRatio > imgRatio) {
      s.y = imgRatio / boxRatio;
    } else {
      s.x = boxRatio / imgRatio;
    }
    return (uv - 0.5) * s + 0.5;
  }

  // Smooth procedural organic wave field for liquid silk distortion
  float liquidField(vec2 p, float t) {
    float n = sin(p.x * 5.2 + t * 0.7) * cos(p.y * 4.4 - t * 0.55);
    n += 0.5 * sin((p.x + p.y) * 9.0 + t * 0.9);
    n += 0.25 * cos((p.x - p.y) * 14.0 - t * 1.15);
    return n * 0.57;
  }

  void main() {
    vec2 uv = vUv;

    // 1. Scroll-entry liquid materialization strength (1 -> 0 as section arrives)
    float revealInv = clamp(1.0 - uScrollReveal, 0.0, 1.0);

    // 2. Live cursor ripple refraction
    vec2 mDelta = uv - uMouse;
    mDelta.x *= uCanvasRatio;
    float mDist = length(mDelta);
    float mWave = sin(mDist * 26.0 - uTime * 3.4) * exp(-mDist * 4.8) * uHover;
    vec2 mOffset = normalize(mDelta + vec2(0.0001)) * mWave * 0.011;

    // 3. Organic wave displacement shared across scroll entry & slide transitions
    float field = liquidField(uv, uTime);
    float transPeak = sin(uMix * 3.14159265); // peaks smoothly mid-transition

    vec2 scrollDisp = vec2(field * 0.055, cos(uv.x * 6.0 + uTime * 0.5) * 0.04) * revealInv;
    vec2 transDisp = vec2(field * 0.042, sin(uv.y * 7.5 - uTime * 0.8) * 0.028) * transPeak;

    vec2 uvA = coverUv(uv + mOffset + scrollDisp + transDisp * uMix, uTexARatio, uCanvasRatio);
    vec2 uvB = coverUv(uv + mOffset + scrollDisp - transDisp * (1.0 - uMix), uTexBRatio, uCanvasRatio);

    // Gentle zoom settle on entry
    float zoom = 1.0 + revealInv * 0.08 + uHover * 0.012;
    uvA = (uvA - 0.5) / zoom + 0.5;
    uvB = (uvB - 0.5) / zoom + 0.5;

    // Subtle RGB chromatic dispersion strictly during motion (razor-sharp at rest!)
    float chroma = revealInv * 0.012 + transPeak * 0.0085;
    vec3 colA = vec3(
      texture2D(uTexA, uvA + vec2(chroma, 0.0)).r,
      texture2D(uTexA, uvA).g,
      texture2D(uTexA, uvA - vec2(chroma, 0.0)).b
    );
    vec3 colB = vec3(
      texture2D(uTexB, uvB + vec2(chroma, 0.0)).r,
      texture2D(uTexB, uvB).g,
      texture2D(uTexB, uvB - vec2(chroma, 0.0)).b
    );

    // Smooth liquid mask wipe for experience switches
    float wipeEdge = smoothstep(
      uMix - 0.24,
      uMix + 0.24,
      uv.y * 0.72 + uv.x * 0.28 + field * 0.16
    );
    vec3 color = mix(colB, colA, wipeEdge);

    // Subtle warm champagne-gold crest shimmer along the moving liquid wave edge
    float crest = smoothstep(0.45, 0.0, abs(wipeEdge - 0.5)) * transPeak;
    color += vec3(0.95, 0.76, 0.48) * crest * 0.34;

    // Soft scroll-entry dark molten curtain unveiling into full HD clarity
    float revealMask = smoothstep(
      revealInv * 1.15 - 0.28,
      revealInv * 1.15 + 0.12,
      (1.0 - uv.y) * 0.8 + field * 0.14 + 0.1
    );
    float goldSeam = smoothstep(0.22, 0.0, abs(revealMask - 0.5)) * revealInv;
    color *= mix(0.18, 1.0, revealMask);
    color += vec3(0.95, 0.79, 0.6) * goldSeam * 0.42;

    // Soft warm candlelit cursor pool
    float lightPool = exp(-mDist * 3.4) * uHover;
    color += vec3(0.96, 0.72, 0.42) * lightPool * 0.16;

    // Slight crisp contrast polish
    color = clamp((color - 0.5) * 1.04 + 0.5, 0.0, 1.0);

    gl_FragColor = vec4(color, 1.0);
  }
`;

const SkylineWebGL = ({ images, activeIndex, containerRef }) => {
  const canvasRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  const stateRef = useRef({
    currentIndex: activeIndex,
    mixTween: null,
    uniforms: null,
    textures: [],
    ratios: [],
    mouseTarget: new THREE.Vector2(0.62, 0.48),
    mouseCurrent: new THREE.Vector2(0.62, 0.48),
    hoverTarget: 0,
    hoverCurrent: 0,
  });

  // 1. Initialize Three.js WebGL scene once
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      setFallback(true);
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const loader = new THREE.TextureLoader();
    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    const textures = images.map((src, i) => {
      const tex = loader.load(src, (loaded) => {
        if (loaded.image?.width && loaded.image?.height) {
          const ratio = loaded.image.width / loaded.image.height;
          stateRef.current.ratios[i] = ratio;
          if (uniforms) {
            if (uniforms.uTexA.value === tex) uniforms.uTexARatio.value = ratio;
            if (uniforms.uTexB.value === tex) uniforms.uTexBRatio.value = ratio;
          }
        }
      });
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.anisotropy = maxAniso;
      tex.colorSpace = THREE.NoColorSpace;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      return tex;
    });

    stateRef.current.textures = textures;
    stateRef.current.ratios = images.map(() => 1.5);

    const uniforms = {
      uTexA: { value: textures[activeIndex] || textures[0] },
      uTexB: { value: textures[activeIndex] || textures[0] },
      uTexARatio: { value: 1.5 },
      uTexBRatio: { value: 1.5 },
      uCanvasRatio: {
        value: Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      },
      uMix: { value: 0 },
      uScrollReveal: { value: 0 },
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.62, 0.48) },
      uHover: { value: 0 },
    };

    stateRef.current.uniforms = uniforms;

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Responsive sizing
    const resize = () => {
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      renderer.setSize(w, h, false);
      uniforms.uCanvasRatio.value = w / h;
    };
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    // GSAP ScrollTrigger drives the liquid shader unveil synced with Lenis
    const scrollTween = gsap.fromTo(
      uniforms.uScrollReveal,
      { value: 0 },
      {
        value: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: container,
          start: "top 95%",
          end: "top 16%",
          scrub: 0.55,
        },
      }
    );

    // Pointer listeners for live liquid cursor ripple
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      stateRef.current.mouseTarget.set(
        (e.clientX - rect.left) / rect.width,
        1 - (e.clientY - rect.top) / rect.height
      );
      stateRef.current.hoverTarget = 1;
    };

    const onPointerLeave = () => {
      stateRef.current.hoverTarget = 0;
    };

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);

    // Animation loop
    let rafId = 0;
    const clock = new THREE.Clock();

    const render = () => {
      const st = stateRef.current;
      uniforms.uTime.value = clock.getElapsedTime();

      st.mouseCurrent.lerp(st.mouseTarget, 0.08);
      uniforms.uMouse.value.copy(st.mouseCurrent);

      st.hoverCurrent += (st.hoverTarget - st.hoverCurrent) * 0.07;
      uniforms.uHover.value = st.hoverCurrent;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      scrollTween.scrollTrigger?.kill();
      scrollTween.kill();
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      stateRef.current.mixTween?.kill();
      textures.forEach((t) => t.dispose());
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 2. Liquid GLSL morph whenever activeIndex changes
  useEffect(() => {
    const st = stateRef.current;
    if (!st.uniforms || !st.textures.length) return;
    if (activeIndex === st.currentIndex) return;

    const prevIdx = st.currentIndex;
    st.currentIndex = activeIndex;

    st.mixTween?.kill();

    st.uniforms.uTexA.value = st.textures[prevIdx];
    st.uniforms.uTexARatio.value = st.ratios[prevIdx] || 1.5;
    st.uniforms.uTexB.value = st.textures[activeIndex];
    st.uniforms.uTexBRatio.value = st.ratios[activeIndex] || 1.5;
    st.uniforms.uMix.value = 0;

    st.mixTween = gsap.to(st.uniforms.uMix, {
      value: 1,
      duration: 1.05,
      ease: "power3.inOut",
      onComplete: () => {
        if (!st.uniforms) return;
        st.uniforms.uTexA.value = st.textures[activeIndex];
        st.uniforms.uTexARatio.value = st.ratios[activeIndex] || 1.5;
        st.uniforms.uMix.value = 0;
      },
    });
  }, [activeIndex]);

  if (fallback) {
    return (
      <img
        src={images[activeIndex]}
        alt=""
        className="ember-bg-image"
      />
    );
  }

  return <canvas ref={canvasRef} className="ember-webgl-canvas" />;
};

export default SkylineWebGL;
