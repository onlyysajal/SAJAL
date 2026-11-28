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
  // Characteristic cherry blossom notch at the tip
  shape.lineTo(0, 0.085);
  shape.lineTo(-0.06, 0.13);
  shape.bezierCurveTo(-0.14, 0.04, -0.11, -0.09, 0, -0.14);
  return new THREE.ShapeGeometry(shape, 6);
}

export default function ThreeCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);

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
            particle: 0xf59e0b,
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

    // 1. Cyber-Anime Breathing Seal & Crystal Core
    const sealGroup = new THREE.Group();
    sealGroup.position.set(isMobile ? 0 : 1.9, isMobile ? 0.85 : 0.12, -0.5);
    scene.add(sealGroup);

    const coreGeo = new THREE.OctahedronGeometry(0.86, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: palette.secondary,
      wireframe: true,
      transparent: true,
      opacity: 0.48,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sealGroup.add(coreMesh);

    const outerGeo = new THREE.IcosahedronGeometry(1.52, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: palette.primary,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    sealGroup.add(outerMesh);

    const innerRingGeo = new THREE.TorusGeometry(1.88, 0.016, 12, 96);
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: palette.ring,
      transparent: true,
      opacity: 0.42,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.rotation.x = Math.PI / 2.8;
    sealGroup.add(innerRing);

    const outerRingGeo = new THREE.TorusGeometry(2.38, 0.014, 10, 64);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: palette.primary,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.x = -Math.PI / 3.2;
    outerRing.rotation.y = Math.PI / 6;
    sealGroup.add(outerRing);

    // 2. Three.js Falling Sakura Petals
    const petalGeo = createSakuraPetalGeometry();
    const petalMats = palette.petalColors.map(
      (hex) =>
        new THREE.MeshBasicMaterial({
          color: hex,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.82,
        })
    );

    const petalCount = isMobile ? 42 : 90;
    const petals: PetalData[] = [];
    const petalGroup = new THREE.Group();
    scene.add(petalGroup);

    const spawnBounds = { x: 11, y: 7.5, z: 5.5 };

    for (let i = 0; i < petalCount; i++) {
      const mat = petalMats[i % petalMats.length];
      const mesh = new THREE.Mesh(petalGeo, mat);
      const scale = 0.55 + Math.random() * 0.75;
      mesh.scale.set(scale, scale, scale);
      mesh.position.set(
        (Math.random() - 0.5) * spawnBounds.x * 2,
        (Math.random() - 0.5) * spawnBounds.y * 2,
        (Math.random() - 0.5) * spawnBounds.z - 0.5
      );
      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      petalGroup.add(mesh);

      petals.push({
        mesh,
        speedY: 0.012 + Math.random() * 0.018,
        speedX: -0.005 - Math.random() * 0.01,
        swayFreq: 0.9 + Math.random() * 1.4,
        swayAmp: 0.008 + Math.random() * 0.014,
        rotSpeedX: (Math.random() - 0.5) * 0.03,
        rotSpeedY: (Math.random() - 0.5) * 0.035,
        rotSpeedZ: (Math.random() - 0.5) * 0.025,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // 3. Fireflies (Night) / Sunlit Motes (Day)
    const particleCount = isMobile ? 220 : 480;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2.5;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particlesMat = new THREE.PointsMaterial({
      color: palette.particle,
      size: isMobile ? 0.05 : 0.04,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // Cursor + Scroll Reactivity
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let pointerVelocityX = 0;
    let scrollFactor = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const nextX = (e.clientX / window.innerWidth) * 2 - 1;
      const nextY = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerVelocityX = Math.max(-0.08, Math.min(0.08, (nextX - targetPointer.x) * 0.6));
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
      sealGroup.position.set(mobileNow ? 0 : 1.9, mobileNow ? 0.85 : 0.12, -0.5);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const themeObserver = new MutationObserver(() => {
      palette = getPalette();
      outerMat.color.setHex(palette.primary);
      outerRingMat.color.setHex(palette.primary);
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
        // Cyber-Breathing 3D Seal rotation
        outerMesh.rotation.y = elapsed * 0.18 + currentPointer.x * 0.5;
        outerMesh.rotation.x = elapsed * 0.11 + currentPointer.y * 0.35;

        coreMesh.rotation.y = -elapsed * 0.32 + currentPointer.x * 0.65;
        coreMesh.rotation.z = elapsed * 0.22;

        innerRing.rotation.z = elapsed * 0.26;
        innerRing.rotation.y = currentPointer.x * 0.35;

        outerRing.rotation.z = -elapsed * 0.15;
        outerRing.rotation.y = Math.PI / 6 + currentPointer.x * 0.3;

        sealGroup.position.y =
          (window.innerWidth < 768 ? 0.85 : 0.12) +
          Math.sin(elapsed * 0.95) * 0.15 -
          scrollFactor * 0.45;

        // Falling Sakura Petals physics
        for (let i = 0; i < petals.length; i++) {
          const p = petals[i];
          p.mesh.position.y -= p.speedY;
          p.mesh.position.x +=
            p.speedX +
            Math.sin(elapsed * p.swayFreq + p.phase) * p.swayAmp +
            pointerVelocityX * 0.45;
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

        particles.rotation.y = elapsed * 0.02 + currentPointer.x * 0.08;
        particles.rotation.x = currentPointer.y * 0.05;

        camera.position.x = currentPointer.x * 0.3;
        camera.position.y = currentPointer.y * 0.24;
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
      outerRingGeo.dispose();
      outerRingMat.dispose();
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
      {/* Night & Day Anime Sky Layer */}
      <div className="anime-sky" />
      <div className="anime-celestial" />
      <div className="anime-clouds">
        <span className="cloud cloud-1" />
        <span className="cloud cloud-2" />
        <span className="cloud cloud-3" />
      </div>
      <div className="anime-stars" />
      <div className="cyber-grid-floor" />

      {/* Layered Demon-Slayer Inspired Mountain & Torii Horizon Silhouette */}
      <svg
        className="anime-horizon"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          className="horizon-far"
          d="M0,245 L160,185 L310,220 L480,150 L670,210 L860,140 L1060,205 L1250,155 L1440,215 L1440,320 L0,320 Z"
        />
        <path
          className="horizon-mid"
          d="M0,275 L120,235 L280,265 L440,215 L610,260 L790,225 L980,270 L1180,220 L1340,260 L1440,245 L1440,320 L0,320 Z"
        />
        {/* Subtle Torii gate silhouette on the right ridge */}
        <g className="horizon-torii" transform="translate(1155, 168)">
          <rect x="6" y="14" width="6" height="58" rx="1" />
          <rect x="44" y="14" width="6" height="58" rx="1" />
          <path d="M-4,10 Q28,16 60,10 L58,17 Q28,21 -2,17 Z" />
          <rect x="2" y="25" width="52" height="4" rx="1" />
        </g>
        <path
          className="horizon-near"
          d="M0,295 L220,272 L490,296 L760,274 L1040,294 L1290,276 L1440,292 L1440,320 L0,320 Z"
        />
      </svg>

      {/* Three.js WebGL Layer (3D Sakura Petals + Cyber Seal + Particles) */}
      <div ref={mountRef} className="three-canvas-layer" />
    </div>
  );
}
