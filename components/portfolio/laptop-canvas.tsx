'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useRef } from 'react';
import type { MutableRefObject } from 'react';

import { cinematicCopy, type PortfolioLocale } from '@/locales/portfolio-copy';
type Locale = PortfolioLocale;

function ScreenContent({ locale, screenRef }: { locale: Locale; screenRef: MutableRefObject<HTMLDivElement | null> }) {
  const screen = cinematicCopy[locale].screen;
  const ar = locale === 'ar';
  const segments = [...screen.lines, screen.title, screen.description, ...screen.tags, screen.prompt];
  return (
    <div ref={screenRef} className="laptop-screen-copy" dir={ar ? 'rtl' : 'ltr'}>
      <div className="laptop-screen-top"><span>AM / DIGITAL SYSTEM</span><span className="laptop-screen-live">● {screen.status}</span></div>
      <div className="laptop-terminal">
        {segments.slice(0, 2).map((line, index) => <p key={index} className="laptop-type-line" data-type-text={line} data-type-segment />)}
      </div>
      <h2 className="laptop-screen-name" data-type-text={segments[2]} data-type-segment />
      <p className="laptop-screen-description" data-type-text={segments[3]} data-type-segment />
      <div className="laptop-screen-tags">{screen.tags.map((tag, index) => <span key={tag} className="laptop-screen-tag-line" data-type-text={tag} data-type-segment />)}</div>
      <p className="laptop-screen-prompt"><span data-type-text={segments[4 + screen.tags.length]} data-type-segment /><i aria-hidden="true" /></p>
    </div>
  );
}

function LaptopScene({ progress, locale, staticMode }: { progress: MutableRefObject<{ value: number }>; locale: Locale; staticMode: boolean }) {
  const lid = useRef<THREE.Group>(null!);
  const chip = useRef<THREE.Mesh>(null!);
  const signal = useRef<THREE.Group>(null!);
  const keyboard = useRef<THREE.Group>(null!);
  const screenGlow = useRef<THREE.Mesh>(null!);
  const screenRef = useRef<HTMLDivElement | null>(null);

  useFrame(({ camera, clock }) => {
    const p = progress.current.value;
    const typingProgress = staticMode ? 1 : THREE.MathUtils.clamp((p - .28) / .36, 0, 1);
    const root = screenRef.current;
    if (root) {
      const segments = Array.from(root.querySelectorAll<HTMLElement>('[data-type-segment]'));
      const total = segments.reduce((sum, node) => sum + (node.dataset.typeText?.length ?? 0), 0);
      let remaining = Math.floor(total * typingProgress);
      for (const node of segments) {
        const text = node.dataset.typeText ?? '';
        const visible = Math.min(text.length, remaining);
        const nextText = text.slice(0, visible);
        if (node.textContent !== nextText) node.textContent = nextText;
        remaining -= visible;
      }
      root.classList.toggle('is-typing', typingProgress > 0 && typingProgress < 1);
    }

    if (staticMode) {
      if (lid.current) lid.current.rotation.x = THREE.MathUtils.lerp(-Math.PI / 2, .35, THREE.MathUtils.clamp((p - .12) / .28, 0, 1));
      camera.position.set(0, 2.15, 7.2);
      camera.lookAt(0, .36, 0);
      return;
    }
    if (lid.current) lid.current.rotation.x = THREE.MathUtils.lerp(lid.current.rotation.x, THREE.MathUtils.lerp(-Math.PI / 2, .35, THREE.MathUtils.clamp((p - .12) / .28, 0, 1)), .12);
    if (screenGlow.current) (screenGlow.current.material as THREE.MeshStandardMaterial).emissiveIntensity = .04 + THREE.MathUtils.clamp((p - .15) / .2, 0, 1) * 1.15;
    if (chip.current) {
      const reveal = THREE.MathUtils.clamp((p - .55) / .2, 0, 1);
      chip.current.scale.setScalar(.001 + reveal * .999);
      const material = chip.current.material as THREE.MeshStandardMaterial;
      material.emissiveIntensity = .15 + reveal * (1.2 + Math.sin(clock.elapsedTime * 3) * .25);
    }
    if (signal.current) {
      const reveal = THREE.MathUtils.clamp((p - .43) / .18, 0, 1);
      signal.current.scale.setScalar(.001 + reveal * .999);
      signal.current.children.forEach((child, index) => {
        child.visible = p > .43 + index * .018;
        child.position.y = .14 + Math.sin(clock.elapsedTime * 2.5 + index) * .025;
      });
    }
    if (keyboard.current) {
      const fade = THREE.MathUtils.clamp((p - .58) / .16, 0, 1);
      keyboard.current.scale.set(1 - fade * .08, 1, 1 - fade * .08);
    }
    const zoom = THREE.MathUtils.clamp((p - .52) / .35, 0, 1);
    camera.position.lerp(new THREE.Vector3(0, 2.15 - zoom * .55, 7.2 - zoom * 3.25), .045);
    camera.lookAt(0, .36, 0);
  });

  return (
    <>
      <ambientLight intensity={.8} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} />
      <pointLight position={[-3, 2, 2]} color="#56e5ff" intensity={8} distance={9} />
      <pointLight position={[3, 1, -2]} color="#8b5cf6" intensity={5} distance={8} />
      <group position={[0, -.45, 0]}>
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.05, .16, 2.65]} />
          <meshStandardMaterial color="#202a36" metalness={.86} roughness={.25} />
        </mesh>
        <mesh position={[0, -.095, .08]}>
          <boxGeometry args={[3.82, .035, 2.42]} />
          <meshStandardMaterial color="#0c1119" metalness={.35} roughness={.7} />
        </mesh>
        <mesh position={[0, .087, .45]}>
          <boxGeometry args={[1.1, .018, .55]} />
          <meshStandardMaterial color="#303b49" metalness={.5} roughness={.35} />
        </mesh>
        <group ref={keyboard} position={[0, .09, -.05]}>
          {Array.from({ length: 4 }).map((_, row) => Array.from({ length: 13 }).map((__, col) => (
            <mesh key={row + '-' + col} position={[-1.78 + col * .296, .025, -.83 + row * .31]}>
              <boxGeometry args={[.235, .045, .235]} />
              <meshStandardMaterial color="#536171" metalness={.6} roughness={.35} emissive="#153746" emissiveIntensity={.18} />
            </mesh>
          )))}
        </group>
        <group ref={signal} position={[0, .12, 0]}>
          {[-1.35, -.85, -.35, .35, .85, 1.35].map((x, i) => (
            <mesh key={i} position={[x, .14, i % 2 ? .55 : -.5]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[.012, .012, .9, 8]} />
              <meshBasicMaterial color={i % 2 ? '#56e5ff' : '#8b5cf6'} />
            </mesh>
          ))}
        </group>
        <mesh ref={chip} position={[0, .2, -.05]} scale={.001}>
          <boxGeometry args={[.62, .12, .62]} />
          <meshStandardMaterial color="#161c2b" metalness={.85} roughness={.2} emissive="#8b5cf6" emissiveIntensity={1} />
        </mesh>
        <mesh position={[0, .27, -.05]} scale={[.48, .012, .48]}>
          <boxGeometry />
          <meshBasicMaterial color="#56e5ff" wireframe />
        </mesh>
        <group ref={lid} position={[0, .07, 1.23]} rotation={[-Math.PI / 2, 0, 0]}>
          <mesh position={[0, 1.22, 0]} castShadow>
            <boxGeometry args={[4.05, 2.5, .12]} />
            <meshStandardMaterial color="#263444" metalness={.82} roughness={.25} />
          </mesh>
          <mesh ref={screenGlow} position={[0, 1.22, .067]}>
            <planeGeometry args={[3.82, 2.28]} />
            <meshStandardMaterial color="#07121d" emissive="#0b2635" emissiveIntensity={.8} roughness={.3} />
          </mesh>
          <mesh position={[0, 1.22, .075]}>
            <planeGeometry args={[3.7, 2.16]} />
            <meshBasicMaterial color="#06101a" />
          </mesh>
          <Html transform position={[0, 1.22, .085]} distanceFactor={140} center zIndexRange={[30, 0]}>
            <div className="laptop-screen-frame"><ScreenContent locale={locale} screenRef={screenRef} /></div>
          </Html>
        </group>
      </group>
    </>
  );
}

export function LaptopCanvas({ progress, locale, staticMode, active }: { progress: MutableRefObject<{ value: number }>; locale: 'en' | 'ar'; staticMode: boolean; active: boolean }) {
  const screen = cinematicCopy[locale].screen;
  return <Canvas frameloop={active ? 'always' : 'never'} fallback={<div className="laptop-canvas-fallback"><div className="laptop-fallback-screen" dir={locale === 'ar' ? 'rtl' : 'ltr'}><div className="laptop-fallback-terminal">{screen.lines.map((line) => <p key={line}>{line}</p>)}</div><strong>{screen.title}</strong><p>{screen.description}</p><div className="laptop-fallback-tags">{screen.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><small>{screen.prompt}</small></div></div>} camera={{ position: [0, 2.15, 7.2], fov: 37 }} dpr={staticMode ? [1, 1.15] : [1, 1.6]} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}><LaptopScene progress={progress} locale={locale} staticMode={staticMode} />{!staticMode && <><Sparkles count={64} scale={[8, 5, 6]} size={2} speed={.22} color="#56e5ff" opacity={.42} /><Sparkles count={28} scale={[5, 3, 5]} size={2.4} speed={.12} color="#8b5cf6" opacity={.28} /></>}</Canvas>;
}
