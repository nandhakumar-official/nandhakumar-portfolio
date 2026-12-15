"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type MotionRef = React.RefObject<{ x: number; y: number }>;
type ScrollRef = React.RefObject<number>;

interface SceneProps {
  active: boolean;
  mobile: boolean;
  pointerRef: MotionRef;
  scrollRef: ScrollRef;
}

export default function HeroOrbitalScene({
  active,
  mobile,
  pointerRef,
  scrollRef,
}: SceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.3);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.domElement.className = "hero-orbital-canvas";
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    group.rotation.set(-0.12, -0.35, 0.08);
    scene.add(group);

    // Outer icosahedron wireframe
    const coreGeo = new THREE.IcosahedronGeometry(1.45, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: "#111111",
      wireframe: true,
      transparent: true,
      opacity: 0.52,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Inner octahedron wireframe
    const innerGeo = new THREE.OctahedronGeometry(1.35, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: "#ff4d00",
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    innerMesh.rotation.set(0.55, 0.22, 0.65);
    innerMesh.scale.setScalar(0.68);
    group.add(innerMesh);

    // Orbital torus rings
    const ringsGroup = new THREE.Group();
    const tubularSegments = mobile ? 112 : 144;

    const ring1Geo = new THREE.TorusGeometry(2.05, 0.009, 5, tubularSegments);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: "#111111",
      transparent: true,
      opacity: 0.42,
    });
    const ring1Mesh = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1Mesh.rotation.set(1.1, 0.2, 0.18);

    const ring2Geo = new THREE.TorusGeometry(2.38, 0.007, 5, tubularSegments);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: "#111111",
      transparent: true,
      opacity: 0.2,
    });
    const ring2Mesh = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2Mesh.rotation.set(0.35, 1.02, -0.28);

    ringsGroup.add(ring1Mesh, ring2Mesh);
    group.add(ringsGroup);

    // Orbital particles
    const count = mobile ? 28 : 64;
    const positions = new Float32Array(count * 3);
    for (let index = 0; index < count; index += 1) {
      const radius = 2.15 + ((index * 17) % 19) / 32;
      const angle = index * 2.39996;
      const elevation = ((index * 13) % count) / count - 0.5;
      positions[index * 3] = Math.cos(angle) * radius;
      positions[index * 3 + 1] = elevation * 3.2;
      positions[index * 3 + 2] = Math.sin(angle) * radius;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particlesMat = new THREE.PointsMaterial({
      color: "#ff4d00",
      size: mobile ? 0.045 : 0.055,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.78,
    });
    const particlesPoints = new THREE.Points(particlesGeo, particlesMat);
    group.add(particlesPoints);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const nextWidth = Math.max(entry.contentRect.width, 1);
      const nextHeight = Math.max(entry.contentRect.height, 1);
      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(nextWidth, nextHeight, false);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    const response = mobile ? 0.05 : 0.2;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (!activeRef.current) return;

      elapsed += delta;
      const pointer = pointerRef.current ?? { x: 0, y: 0 };
      const scroll = scrollRef.current ?? 0;

      group.rotation.y = THREE.MathUtils.damp(
        group.rotation.y,
        elapsed * 0.08 + pointer.x * response,
        2.8,
        delta
      );
      group.rotation.x = THREE.MathUtils.damp(
        group.rotation.x,
        -0.12 + pointer.y * response - scroll * 0.16,
        2.8,
        delta
      );
      group.position.y =
        Math.sin(elapsed * 0.55) * (mobile ? 0.035 : 0.09) - scroll * 0.32;
      coreMesh.rotation.z = elapsed * 0.045;
      ringsGroup.rotation.z = -elapsed * 0.035;

      renderer.render(scene, camera);
    };

    // Initial frame render
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      coreGeo.dispose();
      coreMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [mobile, pointerRef, scrollRef]);

  return <div ref={mountRef} className="h-full w-full" />;
}
