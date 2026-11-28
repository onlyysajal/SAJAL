"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface PetalData {
  mesh: THREE.Mesh;
  speedY: number;
  speedX: number;
  swayFreq: number;
  swayAmp: number;
  rotSpeedX: number;
  rotSpeedY: number;
  rotSpeedZ: number;
  phase: number;
}

function createSakuraPetalGeometry(): THREE.ShapeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.14);
  shape.bezierCurveTo(0.11, -0.09, 0.14, 0.04, 0.06, 0.13);
  shape.lineTo(0, 0.085);
  shape.lineTo(-0.06, 0.13);
  shape.bezierCurveTo(-0.14, 0.04, -0.11, -0.09, 0, -0.14);
  return new THREE.ShapeGeometry(shape, 6);
}

export default function ThreeCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const bgParallaxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, isMobile ? 8.6 : 6.8);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const getPalette = () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      return isLight
        ? {
            primary: 0xe11d48,
            secondary: 0x0284c7,
            ring: 0xec4899,
            particle: 0xfde047,
            petalColors: [0xf9a8d4, 0xf472b6, 0xfbcfe8, 0xfda4af],
          }
        : {
            primary: 0x38bdf8,
            secondary: 0xf43f5e,
            ring: 0xa855f7,
            particle: 0xfef08a,
            petalColors: [0xfda4af, 0xf9a8d4, 0xfbcfe8, 0xf472b6],
          };
    };

    let palette = getPalette();

    // 1. Delicate 3D Cyber-Breathing Seal (subtle so mountain & moon/sun stay vivid)
    const sealGroup = new THREE.Group();
    sealGroup.position.set(isMobile ? 0 : 2.1, isMobile ? 0.9 : 0.15, -0.8);
    scene.add(sealGroup);

    const coreGeo = new THREE.OctahedronGeometry(0.76, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: palette.secondary,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sealGroup.add(coreMesh);

    const outerGeo = new THREE.IcosahedronGeometry(1.36, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: palette.primary,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    sealGroup.add(outerMesh);

    const innerRingGeo = new THREE.TorusGeometry(1.75, 0.014, 12, 96);
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: palette.ring,
      transparent: true,
      opacity: 0.28,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.rotation.x = Math.PI / 2.8;
    sealGroup.add(innerRing);

    // 2. Three.js 3D Falling Sakura Petals (Mid amount for clean visual balance)
    const petalGeo = createSakuraPetalGeometry();
    const petalMats = palette.petalColors.map(
      (hex) =>
        new THREE.MeshBasicMaterial({
          color: hex,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.88,
        })
    );

    const petalCount = isMobile ? 24 : 48;
    const petals: PetalData[] = [];
    const petalGroup = new THREE.Group();
    scene.add(petalGroup);

    const spawnBounds = { x: 10.5, y: 7.2, z: 5.0 };

    for (let i = 0; i < petalCount; i++) {
      const mat = petalMats[i % petalMats.length];
      const mesh = new THREE.Mesh(petalGeo, mat);
      const scale = 0.62 + Math.random() * 0.72;
      mesh.scale.set(scale, scale, scale);
      mesh.position.set(
        (Math.random() - 0.5) * spawnBounds.x * 2,
        (Math.random() - 0.5) * spawnBounds.y * 2,
        (Math.random() - 0.5) * spawnBounds.z - 0.3
      );
      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      petalGroup.add(mesh);

      petals.push({
        mesh,
        speedY: 0.011 + Math.random() * 0.015,
        speedX: -0.004 - Math.random() * 0.008,
        swayFreq: 0.85 + Math.random() * 1.25,
        swayAmp: 0.007 + Math.random() * 0.012,
        rotSpeedX: (Math.random() - 0.5) * 0.028,
        rotSpeedY: (Math.random() - 0.5) * 0.032,
        rotSpeedZ: (Math.random() - 0.5) * 0.022,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // 3. Subtle Ambient Fireflies / Sunlit Motes
    const particleCount = isMobile ? 75 : 150;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 19;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 13;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 9 - 2;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particlesMat = new THREE.PointsMaterial({
      color: palette.particle,
      size: isMobile ? 0.05 : 0.04,
      transparent: true,
      opacity: 0.52,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let pointerVelocityX = 0;
    let scrollFactor = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const nextX = (e.clientX / window.innerWidth) * 2 - 1;
      const nextY = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerVelocityX = Math.max(-0.07, Math.min(0.07, (nextX - targetPointer.x) * 0.55));
      targetPointer.x = nextX;
      targetPointer.y = nextY;
    };

    const handleScroll = () => {
      scrollFactor = Math.min(window.scrollY / 900, 1.4);
    };

    const handleResize = () => {
      const mobileNow = window.innerWidth < 768;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.position.z = mobileNow ? 8.6 : 6.8;
      camera.updateProjectionMatrix();
      sealGroup.position.set(mobileNow ? 0 : 2.1, mobileNow ? 0.9 : 0.15, -0.8);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const themeObserver = new MutationObserver(() => {
      palette = getPalette();
      outerMat.color.setHex(palette.primary);
      coreMat.color.setHex(palette.secondary);
      innerRingMat.color.setHex(palette.ring);
      particlesMat.color.setHex(palette.particle);
      petalMats.forEach((mat, idx) => {
        mat.color.setHex(palette.petalColors[idx % palette.petalColors.length]);
      });
    });

    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.06;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.06;
      pointerVelocityX *= 0.92;

      if (!reducedMotion) {
        outerMesh.rotation.y = elapsed * 0.16 + currentPointer.x * 0.45;
        outerMesh.rotation.x = elapsed * 0.1 + currentPointer.y * 0.32;

        coreMesh.rotation.y = -elapsed * 0.28 + currentPointer.x * 0.6;
        coreMesh.rotation.z = elapsed * 0.2;

        innerRing.rotation.z = elapsed * 0.24;
        innerRing.rotation.y = currentPointer.x * 0.32;

        sealGroup.position.y =
          (window.innerWidth < 768 ? 0.9 : 0.15) +
          Math.sin(elapsed * 0.95) * 0.14 -
          scrollFactor * 0.4;

        // Subtle parallax shift on the anime background artwork
        if (bgParallaxRef.current) {
          const px = -currentPointer.x * 10;
          const py = currentPointer.y * 8;
          bgParallaxRef.current.style.transform = `translate3d(${px}px, ${py}px, 0) scale(1.04)`;
        }

        // Falling 3D Sakura Petals
        for (let i = 0; i < petals.length; i++) {
          const p = petals[i];
          p.mesh.position.y -= p.speedY;
          p.mesh.position.x +=
            p.speedX +
            Math.sin(elapsed * p.swayFreq + p.phase) * p.swayAmp +
            pointerVelocityX * 0.42;
          p.mesh.rotation.x += p.rotSpeedX;
          p.mesh.rotation.y += p.rotSpeedY;
          p.mesh.rotation.z += p.rotSpeedZ;

          if (p.mesh.position.y < -spawnBounds.y) {
            p.mesh.position.y = spawnBounds.y;
            p.mesh.position.x = (Math.random() - 0.5) * spawnBounds.x * 2;
          }
          if (p.mesh.position.x < -spawnBounds.x - 1) {
            p.mesh.position.x = spawnBounds.x;
          } else if (p.mesh.position.x > spawnBounds.x + 1) {
            p.mesh.position.x = -spawnBounds.x;
          }
        }

        particles.rotation.y = elapsed * 0.02 + currentPointer.x * 0.06;
        particles.rotation.x = currentPointer.y * 0.04;

        camera.position.x = currentPointer.x * 0.26;
        camera.position.y = currentPointer.y * 0.2;
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      themeObserver.disconnect();

      coreGeo.dispose();
      coreMat.dispose();
      outerGeo.dispose();
      outerMat.dispose();
      innerRingGeo.dispose();
      innerRingMat.dispose();
      petalGeo.dispose();
      petalMats.forEach((m) => m.dispose());
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="anime-world" aria-hidden="true">
      {/* Night & Day Anime Illustrated Backgrounds */}
      <div ref={bgParallaxRef} className="anime-bg-parallax">
        <div className="anime-bg-layer anime-bg-night" />
        <div className="anime-bg-layer anime-bg-day" />
      </div>
      <div className="anime-bg-scrim" />
      <div className="cyber-grid-floor" />

      {/* Three.js WebGL Layer (Mid-Amount Falling 3D Sakura Petals + Cyber Seal) */}
      <div ref={mountRef} className="three-canvas-layer" />
    </div>
  );
}
