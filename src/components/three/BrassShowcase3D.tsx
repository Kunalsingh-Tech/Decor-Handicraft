'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface BrassShowcase3DProps {
  preset?: 'bowl' | 'vase' | 'tray' | 'candle' | 'sculpture' | 'box';
  className?: string;
  interactive?: boolean;
}

export default function BrassShowcase3D({
  preset = 'bowl',
  className = '',
  interactive = true,
}: BrassShowcase3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      setSupported(false);
      return;
    }

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 420;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.55, 4.1);
    camera.lookAt(0, 0, 0);

    // Luxury warm studio lighting
    const ambient = new THREE.AmbientLight(0xf5efe6, 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffe5b4, 2.8);
    keyLight.position.set(3.5, 4.2, 3.2);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xc9a96e, 4.5, 12);
    rimLight.position.set(-2.6, 1.8, -1.8);
    scene.add(rimLight);

    const copperFill = new THREE.PointLight(0xb87333, 2.4, 10);
    copperFill.position.set(2.4, -1.2, 2.2);
    scene.add(copperFill);

    const brassMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#C9A96E'),
      metalness: 0.9,
      roughness: 0.22,
      side: THREE.DoubleSide,
    });

    const obsidianMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#191716'),
      metalness: 0.45,
      roughness: 0.35,
    });

    const group = new THREE.Group();

    if (preset === 'vase') {
      const pts = [
        new THREE.Vector2(0.01, -1.05),
        new THREE.Vector2(0.45, -1.05),
        new THREE.Vector2(0.72, -0.35),
        new THREE.Vector2(0.68, 0.28),
        new THREE.Vector2(0.32, 0.78),
        new THREE.Vector2(0.42, 1.05),
      ];
      const geo = new THREE.LatheGeometry(pts, 48);
      group.add(new THREE.Mesh(geo, brassMaterial));
    } else if (preset === 'tray') {
      const pts = [
        new THREE.Vector2(0.01, -0.14),
        new THREE.Vector2(1.02, -0.14),
        new THREE.Vector2(1.18, 0.08),
        new THREE.Vector2(1.14, 0.14),
        new THREE.Vector2(0.98, -0.06),
        new THREE.Vector2(0.01, -0.06),
      ];
      const geo = new THREE.LatheGeometry(pts, 56);
      const mesh = new THREE.Mesh(geo, brassMaterial);
      mesh.rotation.x = 0.35;
      group.add(mesh);
    } else if (preset === 'candle') {
      const pts = [
        new THREE.Vector2(0.01, -1.05),
        new THREE.Vector2(0.54, -1.05),
        new THREE.Vector2(0.48, -0.92),
        new THREE.Vector2(0.14, -0.78),
        new THREE.Vector2(0.11, 0.35),
        new THREE.Vector2(0.42, 0.65),
        new THREE.Vector2(0.46, 0.98),
        new THREE.Vector2(0.40, 0.98),
        new THREE.Vector2(0.34, 0.68),
      ];
      group.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 44), brassMaterial));
    } else if (preset === 'sculpture') {
      const torus1 = new THREE.Mesh(new THREE.TorusKnotGeometry(0.64, 0.14, 128, 28, 2, 3), brassMaterial);
      torus1.position.y = 0.18;
      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.52, 0.24, 32), obsidianMaterial);
      plinth.position.y = -0.88;
      group.add(torus1, plinth);
    } else if (preset === 'box') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.68, 1.0), obsidianMaterial);
      const lid = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.16, 1.06), brassMaterial);
      lid.position.y = 0.42;
      const finial = new THREE.Mesh(new THREE.SphereGeometry(0.11, 24, 24), brassMaterial);
      finial.position.y = 0.56;
      group.add(body, lid, finial);
    } else {
      // Sculptural pedestal bowl (default)
      const pts = [
        new THREE.Vector2(0.01, -0.88),
        new THREE.Vector2(0.46, -0.88),
        new THREE.Vector2(0.38, -0.76),
        new THREE.Vector2(0.24, -0.45),
        new THREE.Vector2(0.32, -0.35),
        new THREE.Vector2(0.95, 0.08),
        new THREE.Vector2(1.12, 0.54),
        new THREE.Vector2(1.05, 0.56),
        new THREE.Vector2(0.86, 0.14),
        new THREE.Vector2(0.01, -0.26),
      ];
      const bowl = new THREE.Mesh(new THREE.LatheGeometry(pts, 56), brassMaterial);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.09, 0.025, 16, 64), brassMaterial);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.55;
      group.add(bowl, ring);
    }

    // Subtle floating gold dust particles
    const particleCount = 64;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 4.2;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 3.0;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2.5;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({ color: 0xe6c487, size: 0.026, transparent: true, opacity: 0.65 });
    const dust = new THREE.Points(pGeo, pMat);
    scene.add(dust);
    scene.add(group);

    let isVisible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    let dragActive = false;
    let prevX = 0;
    let targetRotY = 0;
    let targetRotX = 0.08;

    const onPointerDown = (e: PointerEvent) => {
      if (!interactive) return;
      dragActive = true;
      prevX = e.clientX;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!interactive) return;
      if (dragActive) {
        const dx = e.clientX - prevX;
        prevX = e.clientX;
        targetRotY += dx * 0.012;
      } else {
        const rect = container.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetRotX = 0.08 + ny * 0.28;
        rimLight.position.x = -2.6 + nx * 3.0;
      }
    };
    const onPointerUp = () => {
      dragActive = false;
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let raf = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (!isVisible) return;
      const t = clock.getElapsedTime();
      if (!dragActive) targetRotY += 0.0045;
      group.rotation.y += (targetRotY - group.rotation.y) * 0.08;
      group.rotation.x += (targetRotX - group.rotation.x) * 0.08;
      group.position.y = Math.sin(t * 1.1) * 0.05;
      dust.rotation.y = t * 0.05;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, [preset, interactive]);

  if (!supported) return null;

  return (
    <div
      ref={containerRef}
      className={`touch-pan-y select-none ${interactive ? 'cursor-grab active:cursor-grabbing' : ''} ${className}`}
      aria-label="Interactive 3D metallic vessel preview"
    />
  );
}
