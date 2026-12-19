"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface Vec2 {
  x: number;
  y: number;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function quadBezier(p0: Vec2, p1: Vec2, p2: Vec2, t: number): Vec2 {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
  };
}

function sampleSegment(
  out: number[],
  a: Vec2,
  b: Vec2,
  steps: number,
  z = 0
) {
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    out.push(lerp(a.x, b.x, t), lerp(a.y, b.y, t), z);
  }
}

function sampleQuadCurve(
  out: number[],
  p0: Vec2,
  p1: Vec2,
  p2: Vec2,
  steps: number,
  z = 0
) {
  for (let i = 0; i <= steps; i++) {
    const p = quadBezier(p0, p1, p2, i / steps);
    out.push(p.x, p.y, z);
  }
}

function createCircleDotTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(16, 16, 1, 16, 16, 15);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.55, "rgba(255,255,255,0.85)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(16, 16, 15, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Populates dotted contour coordinates for an articulated galloping horse facing +X.
 * Splits dots into primary skeleton/contour points and secondary mane/tail/accent points.
 */
function buildGallopHorsePoints(
  primaryOut: number[],
  accentOut: number[],
  phase: number
) {
  primaryOut.length = 0;
  accentOut.length = 0;

  const strideBounce = Math.sin(phase * 2) * 0.085;
  const bodyPitch = Math.cos(phase * 2 - 0.5) * 0.055;

  const rotateBody = (p: Vec2): Vec2 => {
    const c = Math.cos(bodyPitch);
    const s = Math.sin(bodyPitch);
    return {
      x: p.x * c - p.y * s,
      y: p.x * s + p.y * c + strideBounce,
    };
  };

  // Core anatomical anchors (facing right +X)
  const shoulder = rotateBody({ x: 0.72, y: 0.25 });
  const withers = rotateBody({ x: 0.58, y: 0.62 });
  const midBack = rotateBody({ x: -0.08, y: 0.54 + Math.sin(phase * 2) * 0.04 });
  const croup = rotateBody({ x: -0.78, y: 0.58 });
  const hip = rotateBody({ x: -0.82, y: 0.26 });
  const chest = rotateBody({ x: 0.98, y: 0.14 });
  const belly = rotateBody({ x: -0.05, y: -0.02 + Math.sin(phase * 2) * 0.02 });
  const flank = rotateBody({ x: -0.68, y: 0.04 });

  // Head & neck articulation
  const neckBob = Math.sin(phase - 0.4) * 0.09;
  const poll: Vec2 = { x: 1.24, y: 1.24 + strideBounce + neckBob };
  const throat: Vec2 = { x: 1.18, y: 0.88 + strideBounce + neckBob * 0.8 };
  const noseTip: Vec2 = { x: 1.72, y: 0.92 + strideBounce + neckBob * 0.95 };
  const chin: Vec2 = { x: 1.56, y: 0.78 + strideBounce + neckBob * 0.95 };
  const earTip: Vec2 = { x: 1.18, y: 1.44 + strideBounce + neckBob };
  const eyePos: Vec2 = { x: 1.42, y: 1.11 + strideBounce + neckBob * 0.95 };

  // 1. Torso dotted contour curves
  sampleQuadCurve(primaryOut, withers, midBack, croup, 18, 0.02); // Spine
  sampleQuadCurve(primaryOut, chest, belly, flank, 18, 0.02); // Chest to belly
  sampleQuadCurve(primaryOut, withers, { x: 1.05, y: 0.42 + strideBounce }, chest, 11, 0.02); // Breast curve
  sampleQuadCurve(primaryOut, croup, { x: -1.06, y: 0.4 + strideBounce }, hip, 11, 0.02); // Hindquarter curve
  sampleSegment(primaryOut, hip, flank, 7, 0.02);

  // Subtle inner rib & shoulder contour dotted arcs
  sampleQuadCurve(
    accentOut,
    { x: shoulder.x - 0.1, y: shoulder.y + 0.16 },
    { x: 0.05, y: 0.3 + strideBounce },
    { x: hip.x + 0.16, y: hip.y + 0.12 },
    14,
    -0.06
  );
  sampleSegment(accentOut, withers, shoulder, 6, 0.05);
  sampleSegment(accentOut, croup, hip, 6, 0.05);

  // 2. Neck & Head dotted contours
  sampleQuadCurve(
    primaryOut,
    withers,
    { x: 0.92, y: 1.05 + strideBounce + neckBob * 0.5 },
    poll,
    14,
    0.02
  );
  sampleQuadCurve(
    primaryOut,
    chest,
    { x: 1.16, y: 0.52 + strideBounce + neckBob * 0.4 },
    throat,
    12,
    0.02
  );
  sampleQuadCurve(
    primaryOut,
    poll,
    { x: 1.5, y: 1.14 + strideBounce + neckBob },
    noseTip,
    10,
    0.03
  );
  sampleSegment(primaryOut, noseTip, chin, 4, 0.03);
  sampleSegment(primaryOut, chin, throat, 7, 0.03);
  sampleSegment(primaryOut, poll, earTip, 4, 0.01);
  sampleSegment(primaryOut, earTip, { x: poll.x + 0.1, y: poll.y + 0.04 }, 4, 0.01);
  accentOut.push(eyePos.x, eyePos.y, 0.08);

  // 3. Flowing dotted Mane strands along neck crest
  for (let m = 0; m < 6; m++) {
    const t = (m + 1) / 7;
    const base = quadBezier(
      withers,
      { x: 0.92, y: 1.05 + strideBounce + neckBob * 0.5 },
      poll,
      t
    );
    const wave = Math.sin(phase * 2 - m * 0.7) * 0.08;
    sampleQuadCurve(
      accentOut,
      base,
      { x: base.x - 0.18, y: base.y + 0.14 + wave },
      { x: base.x - 0.34, y: base.y + 0.06 - wave },
      5,
      -0.04
    );
  }

  // 4. Flowing dotted Tail (3 expressive trailing curved lines)
  const tailRoot: Vec2 = { x: croup.x - 0.1, y: croup.y - 0.05 };
  for (let s = 0; s < 3; s++) {
    const spreadY = (s - 1) * 0.09;
    const waveA = Math.sin(phase - s * 0.55) * 0.14;
    const waveB = Math.cos(phase - s * 0.7) * 0.18;
    sampleQuadCurve(
      accentOut,
      tailRoot,
      { x: tailRoot.x - 0.45, y: tailRoot.y + 0.12 + spreadY + waveA },
      { x: tailRoot.x - 0.95, y: tailRoot.y - 0.24 + spreadY * 1.4 + waveB },
      13,
      (s - 1) * 0.05
    );
  }

  // 5. Four Articulated 3-Segment Galloping Legs
  const addFrontLeg = (
    target: number[],
    legPhase: number,
    zDepth: number
  ) => {
    const swing = Math.sin(legPhase);
    const lift = Math.max(0, Math.cos(legPhase));

    const shoulderJoint: Vec2 = { x: shoulder.x, y: shoulder.y };
    const elbowAngle = -1.48 + swing * 0.62;
    const knee: Vec2 = {
      x: shoulderJoint.x + Math.cos(elbowAngle) * 0.46,
      y: shoulderJoint.y + Math.sin(elbowAngle) * 0.46 + lift * 0.1,
    };

    const forearmBend = elbowAngle - (0.15 + lift * 1.15 - Math.max(0, swing) * 0.35);
    const fetlock: Vec2 = {
      x: knee.x + Math.cos(forearmBend) * 0.44,
      y: knee.y + Math.sin(forearmBend) * 0.44,
    };

    const hoofAngle = forearmBend - 0.25 + lift * 0.35;
    const hoof: Vec2 = {
      x: fetlock.x + Math.cos(hoofAngle) * 0.17,
      y: Math.max(-0.86, fetlock.y + Math.sin(hoofAngle) * 0.17),
    };

    sampleSegment(target, shoulderJoint, knee, 7, zDepth);
    sampleSegment(target, knee, fetlock, 7, zDepth);
    sampleSegment(target, fetlock, hoof, 4, zDepth);
  };

  const addHindLeg = (
    target: number[],
    legPhase: number,
    zDepth: number
  ) => {
    const swing = Math.sin(legPhase);
    const drive = Math.max(0, Math.cos(legPhase));

    const hipJoint: Vec2 = { x: hip.x, y: hip.y };
    const thighAngle = -1.72 + swing * 0.56;
    const hock: Vec2 = {
      x: hipJoint.x + Math.cos(thighAngle) * 0.49,
      y: hipJoint.y + Math.sin(thighAngle) * 0.49 + drive * 0.08,
    };

    const cannonAngle = thighAngle + (0.48 - drive * 0.4 + Math.max(0, -swing) * 0.45);
    const fetlock: Vec2 = {
      x: hock.x + Math.cos(cannonAngle) * 0.46,
      y: hock.y + Math.sin(cannonAngle) * 0.46,
    };

    const hoofAngle = cannonAngle - 0.3;
    const hoof: Vec2 = {
      x: fetlock.x + Math.cos(hoofAngle) * 0.16,
      y: Math.max(-0.86, fetlock.y + Math.sin(hoofAngle) * 0.16),
    };

    sampleSegment(target, hipJoint, hock, 7, zDepth);
    sampleSegment(target, hock, fetlock, 7, zDepth);
    sampleSegment(target, fetlock, hoof, 4, zDepth);
  };

  // Transverse gallop phase offsets (rear pair + front pair)
  addFrontLeg(primaryOut, phase + 0.15, 0.12); // Near front
  addFrontLeg(accentOut, phase + 0.95, -0.14); // Far front
  addHindLeg(primaryOut, phase + Math.PI + 0.1, 0.12); // Near hind
  addHindLeg(accentOut, phase + Math.PI + 0.85, -0.14); // Far hind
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
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.1, isMobile ? 8.6 : 6.6);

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

    const dotTexture = createCircleDotTexture();

    const getPalette = () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      return isDark
        ? {
            primaryDots: 0x94a3b8,
            accentDots: 0xfbbf24,
            groundDots: 0x475569,
            stars: 0xe2e8f0,
            primaryOpacity: 0.34,
            accentOpacity: 0.32,
            groundOpacity: 0.18,
            starOpacity: 0.25,
          }
        : {
            primaryDots: 0x334155,
            accentDots: 0xb45309,
            groundDots: 0x64748b,
            stars: 0x94a3b8,
            primaryOpacity: 0.24,
            accentOpacity: 0.22,
            groundOpacity: 0.12,
            starOpacity: 0.16,
          };
    };

    let palette = getPalette();

    // 1. Dotted-Line Running Horse Group
    const horseGroup = new THREE.Group();
    horseGroup.position.set(isMobile ? 0 : 0.75, isMobile ? -0.55 : -0.35, -0.6);
    horseGroup.scale.setScalar(isMobile ? 1.0 : 1.38);
    scene.add(horseGroup);

    const primaryCoords: number[] = [];
    const accentCoords: number[] = [];
    buildGallopHorsePoints(primaryCoords, accentCoords, 0);

    const primaryGeo = new THREE.BufferGeometry();
    const primaryBuf = new Float32Array(primaryCoords.length);
    primaryBuf.set(primaryCoords);
    primaryGeo.setAttribute("position", new THREE.BufferAttribute(primaryBuf, 3));

    const primaryMat = new THREE.PointsMaterial({
      color: palette.primaryDots,
      size: isMobile ? 0.068 : 0.064,
      map: dotTexture,
      transparent: true,
      opacity: palette.primaryOpacity,
      alphaTest: 0.05,
      depthWrite: false,
    });
    const horsePrimaryDots = new THREE.Points(primaryGeo, primaryMat);
    horseGroup.add(horsePrimaryDots);

    const accentGeo = new THREE.BufferGeometry();
    const accentBuf = new Float32Array(accentCoords.length);
    accentBuf.set(accentCoords);
    accentGeo.setAttribute("position", new THREE.BufferAttribute(accentBuf, 3));

    const accentMat = new THREE.PointsMaterial({
      color: palette.accentDots,
      size: isMobile ? 0.058 : 0.054,
      map: dotTexture,
      transparent: true,
      opacity: palette.accentOpacity,
      alphaTest: 0.05,
      depthWrite: false,
    });
    const horseAccentDots = new THREE.Points(accentGeo, accentMat);
    horseGroup.add(horseAccentDots);

    // 2. Scrolling Dotted Ground Track & Hoof-Dust Trail
    const trackCount = 130;
    const trackPositions = new Float32Array(trackCount * 3);
    for (let i = 0; i < trackCount; i++) {
      const row = i % 2;
      trackPositions[i * 3] = ((i / trackCount) - 0.5) * 14;
      trackPositions[i * 3 + 1] = -0.92 - row * 0.14;
      trackPositions[i * 3 + 2] = row === 0 ? 0.05 : -0.35;
    }
    const trackGeo = new THREE.BufferGeometry();
    trackGeo.setAttribute("position", new THREE.BufferAttribute(trackPositions, 3));
    const trackMat = new THREE.PointsMaterial({
      color: palette.groundDots,
      size: 0.045,
      map: dotTexture,
      transparent: true,
      opacity: palette.groundOpacity,
      alphaTest: 0.05,
      depthWrite: false,
    });
    const trackDots = new THREE.Points(trackGeo, trackMat);
    horseGroup.add(trackDots);

    // Hoof dust dots kicking backwards beneath the hooves
    const dustCount = 36;
    const dustPositions = new Float32Array(dustCount * 3);
    const dustLife = new Float32Array(dustCount);
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = -0.6 - Math.random() * 2.2;
      dustPositions[i * 3 + 1] = -0.88 + Math.random() * 0.25;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
      dustLife[i] = Math.random();
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: palette.accentDots,
      size: 0.04,
      map: dotTexture,
      transparent: true,
      opacity: 0.45,
      alphaTest: 0.05,
      depthWrite: false,
    });
    const dustDots = new THREE.Points(dustGeo, dustMat);
    horseGroup.add(dustDots);

    // 3. Ambient Sky Starfield Dots
    const starCount = isMobile ? 110 : 210;
    const starPositions = new Float32Array(starCount * 3);
    const starSeeds = new Float32Array(starCount);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 18;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2.5;
      starSeeds[i] = Math.random() * Math.PI * 2;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: palette.stars,
      size: 0.042,
      map: dotTexture,
      transparent: true,
      opacity: palette.starOpacity,
      alphaTest: 0.05,
      depthWrite: false,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const observer = new MutationObserver(() => {
      palette = getPalette();
      primaryMat.color.setHex(palette.primaryDots);
      primaryMat.opacity = palette.primaryOpacity;
      accentMat.color.setHex(palette.accentDots);
      accentMat.opacity = palette.accentOpacity;
      trackMat.color.setHex(palette.groundDots);
      trackMat.opacity = palette.groundOpacity;
      dustMat.color.setHex(palette.accentDots);
      starMat.color.setHex(palette.stars);
      starMat.opacity = palette.starOpacity;
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let targetScroll = window.scrollY;
    let currentScroll = window.scrollY;

    const onPointerMove = (e: PointerEvent) => {
      targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      targetScroll = window.scrollY;
    };

    const onResize = () => {
      const mobileNow = window.innerWidth < 768;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.position.z = mobileNow ? 8.6 : 6.6;
      camera.updateProjectionMatrix();
      horseGroup.position.x = mobileNow ? 0 : 0.75;
      horseGroup.scale.setScalar(mobileNow ? 1.0 : 1.38);
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();
      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05;
      currentScroll += (targetScroll - currentScroll) * 0.06;

      if (!reducedMotion) {
        const gallopSpeed = 5.6;
        const phase = elapsed * gallopSpeed;
        const scrollRatio = Math.min(currentScroll / 1600, 1.5);

        // Update dotted-line horse skeleton & contours
        buildGallopHorsePoints(primaryCoords, accentCoords, phase);

        const pAttr = primaryGeo.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < primaryBuf.length; i++) {
          primaryBuf[i] = primaryCoords[i];
        }
        pAttr.needsUpdate = true;

        const aAttr = accentGeo.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < accentBuf.length; i++) {
          accentBuf[i] = accentCoords[i];
        }
        aAttr.needsUpdate = true;

        // Subtle forward-backward cadence + cursor 3D parallax
        horseGroup.rotation.y = -0.18 + currentPointer.x * 0.22;
        horseGroup.rotation.x = currentPointer.y * 0.08;
        horseGroup.position.x =
          (window.innerWidth < 768 ? 0 : 0.75) + Math.sin(elapsed * 0.55) * 0.38;
        horseGroup.position.y =
          (window.innerWidth < 768 ? -0.55 : -0.35) - scrollRatio * 0.22;

        // Scroll ground dotted track rapidly backwards beneath hooves
        const tAttr = trackGeo.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < trackCount; i++) {
          trackPositions[i * 3] -= 0.052;
          if (trackPositions[i * 3] < -7) {
            trackPositions[i * 3] += 14;
          }
        }
        tAttr.needsUpdate = true;

        // Update hoof dust particles streaming behind
        const dAttr = dustGeo.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < dustCount; i++) {
          dustPositions[i * 3] -= 0.06 + (i % 3) * 0.012;
          dustPositions[i * 3 + 1] += 0.004;
          if (dustPositions[i * 3] < -3.2) {
            dustPositions[i * 3] = -0.45 + Math.random() * 1.1;
            dustPositions[i * 3 + 1] = -0.9 + Math.random() * 0.08;
          }
        }
        dAttr.needsUpdate = true;

        // Gentle sky constellation drift
        stars.rotation.y = elapsed * 0.012 + currentPointer.x * 0.05;
        const sAttr = starGeo.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < starCount; i++) {
          starPositions[i * 3 + 1] += Math.sin(elapsed * 0.7 + starSeeds[i]) * 0.001;
        }
        sAttr.needsUpdate = true;

        camera.position.x = currentPointer.x * 0.24;
        camera.position.y = 0.1 + currentPointer.y * 0.16;
        camera.lookAt(0, -0.05, 0);
      }

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderFrame);
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      dotTexture.dispose();
      primaryGeo.dispose();
      primaryMat.dispose();
      accentGeo.dispose();
      accentMat.dispose();
      trackGeo.dispose();
      trackMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="scene-backdrop" aria-hidden="true">
      <div className="ambient-radial ambient-radial--top" />
      <div className="ambient-radial ambient-radial--bottom" />
      <div className="dot-matrix-overlay" />
      <div ref={mountRef} className="three-canvas-layer" />
    </div>
  );
}
