'use client';

import { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Sparkles } from '@react-three/drei';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';

type Locale = 'en' | 'ar';

const worlds = [
  { en: 'Websites', ar: 'المواقع', detailEn: 'Fast, responsive sites built to convert.', detailAr: 'مواقع سريعة ومتجاوبة مبنية للتحويل.', icon: '⌘' },
  { en: 'AI', ar: 'الذكاء الاصطناعي', detailEn: 'Assistants that qualify leads and answer customers.', detailAr: 'مساعدون يؤهّلون العملاء ويجيبون عن أسئلتهم.', icon: '✳' },
  { en: 'Marketing', ar: 'التسويق', detailEn: 'Ads and funnels that bring the right customers.', detailAr: 'إعلانات ومسارات تجلب العملاء المناسبين.', icon: '↗' },
  { en: 'E-commerce', ar: 'التجارة الإلكترونية', detailEn: 'Stores designed from product page to checkout.', detailAr: 'متاجر مصممة من صفحة المنتج حتى الدفع.', icon: '◇' },
  { en: 'Creative', ar: 'الإنتاج الإبداعي', detailEn: 'Photography and video that make products sell.', detailAr: 'تصوير وفيديو يجعل المنتج يبيع.', icon: '◉' },
];

function ScreenContent({ locale }: { locale: Locale }) {
  const ar = locale === 'ar';
  const tags = ar ? ['مواقع', 'Shopify', 'أتمتة ذكاء اصطناعي', 'إعلانات', 'محتوى', 'تصوير'] : ['Web', 'Shopify', 'AI Automation', 'Ads', 'Content', 'Photography'];
  const lines = ar
    ? ['> جارٍ تشغيل منظومة النمو الرقمي…', '> الحالة: جاهز ✓']
    : ['> booting digital growth system…', '> status: ready ✓'];
  return (
    <div className="laptop-screen-copy" dir={ar ? 'rtl' : 'ltr'}>
      <div className="laptop-screen-top"><span>AM / DIGITAL SYSTEM</span><span className="laptop-screen-live">● {ar ? 'متصل' : 'ONLINE'}</span></div>
      <div className="laptop-terminal">
        {lines.map((line, index) => <p key={line} className="laptop-type-line" style={{ animationDelay: (index * 1.45) + 's' }}>{line}</p>)}
      </div>
      <h2 className="laptop-screen-name">{ar ? 'أهلًا، أنا أحمد.' : "Hello, I'm Ahmed."}</h2>
      <p className="laptop-screen-description">{ar ? 'أبني مواقع تحوّل الزوّار إلى عملاء، ومتاجر تبيع، وذكاءً اصطناعيًا يردّ على عملائك.' : 'I build websites that convert, stores that sell, and AI that answers your customers.'}</p>
      <div className="laptop-screen-tags">{tags.map((tag, index) => <span key={tag} style={{ animationDelay: (3.1 + index * .16) + 's' }}>{tag}</span>)}</div>
      <p className="laptop-screen-prompt">{ar ? '> مرّر للأسفل لدخول المنظومة ↓' : '> scroll to enter the system ↓'}<i /></p>
    </div>
  );
}

function LaptopScene({ progress, locale }: { progress: React.MutableRefObject<{ value: number }>; locale: Locale }) {
  const lid = useRef<THREE.Group>(null!);
  const chip = useRef<THREE.Mesh>(null!);
  const signal = useRef<THREE.Group>(null!);
  const keyboard = useRef<THREE.Group>(null!);

  useFrame(({ camera, clock }) => {
    const p = progress.current.value;
    if (lid.current) lid.current.rotation.x = THREE.MathUtils.lerp(lid.current.rotation.x, THREE.MathUtils.lerp(-Math.PI / 2, -0.12, THREE.MathUtils.clamp((p - .12) / .28, 0, 1)), .12);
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
          <mesh position={[0, 1.22, .067]}>
            <planeGeometry args={[3.82, 2.28]} />
            <meshStandardMaterial color="#07121d" emissive="#0b2635" emissiveIntensity={.8} roughness={.3} />
          </mesh>
          <mesh position={[0, 1.22, .075]}>
            <planeGeometry args={[3.7, 2.16]} />
            <meshBasicMaterial color="#06101a" />
          </mesh>
          <Html transform position={[0, 1.22, .085]} distanceFactor={140} center zIndexRange={[30, 0]}>
            <div className="laptop-screen-frame"><ScreenContent locale={locale} /></div>
          </Html>
        </group>
      </group>
      <Sparkles count={64} scale={[8, 5, 6]} size={2} speed={.22} color="#56e5ff" opacity={.42} />
      <Sparkles count={28} scale={[5, 3, 5]} size={2.4} speed={.12} color="#8b5cf6" opacity={.28} />
    </>
  );
}

export function CinematicLaptop({ locale }: { locale: Locale }) {
  const section = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const progress = useRef({ value: 0 });
  const worldCards = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobile = window.matchMedia('(max-width: 767px)').matches;
    if (reduced || mobile) {
      progress.current.value = .42;
      worldCards.current.forEach((node) => { if (node) gsap.set(node, { autoAlpha: 1, y: 0 }); });
      return;
    }
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: '+=350%',
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      timeline.to(progress.current, { value: 1, ease: 'none', duration: 1 }, 0);
      if (copy.current) timeline.to(copy.current, { autoAlpha: 0, y: -42, duration: .16, ease: 'power2.in' }, .1);
      timeline.fromTo(worldCards.current.filter(Boolean), { autoAlpha: 0, y: 28, scale: .92 }, { autoAlpha: 1, y: 0, scale: 1, duration: .12, stagger: .055, ease: 'power2.out' }, .73);
    }, section);
    return () => context.revert();
  }, []);

  const ar = locale === 'ar';
  return (
    <section ref={section} id="cinematic-hero" className="cinematic-hero relative isolate min-h-[100svh] overflow-hidden bg-[#0b0d12] text-white" aria-labelledby="cinematic-title">
      <div className="cinematic-grid" aria-hidden="true" />
      <div className="cinematic-atmosphere cinematic-atmosphere-one" aria-hidden="true" />
      <div className="cinematic-atmosphere cinematic-atmosphere-two" aria-hidden="true" />
      <div ref={copy} className="cinematic-copy">
        <p className="cinematic-eyebrow">{ar ? 'حلول رقمية · أتمتة الذكاء الاصطناعي · نمو' : 'Digital solutions · AI automation · Growth'}</p>
        <h1 id="cinematic-title">{ar ? <>نبني تجارب رقمية<br /><em>تدفع الأعمال للنمو.</em></> : <>Building Digital Experiences<br /><em>That Make Businesses Grow.</em></>}</h1>
        <p>{ar ? 'من المواقع والمتاجر الإلكترونية إلى أتمتة الذكاء الاصطناعي والإنتاج الإبداعي والتسويق القائم على الأداء — أجمع كل ذلك لمساعدة الأعمال على النمو.' : 'From websites and e-commerce to AI automation, creative production, and performance marketing — I bring everything together to help businesses grow.'}</p>
        <div className="cinematic-actions">
          <a href="#work">{ar ? 'استكشف أعمالي' : 'Explore My Work'} <span>↗</span></a>
          <a href="#contact">{ar ? 'لنبدأ مشروعاً' : "Let's Build Something"} <span>↗</span></a>
        </div>
      </div>
      <div className="cinematic-scene" aria-hidden="true">
        <Canvas camera={{ position: [0, 2.15, 7.2], fov: 37 }} dpr={[1, 1.6]} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
          <LaptopScene progress={progress} locale={locale} />
        </Canvas>
      </div>
      <div className="cinematic-worlds" aria-label={ar ? 'مجالات الحلول الرقمية' : 'Digital solution areas'}>
        {worlds.map((world, index) => (
          <div key={world.en} ref={(node) => { worldCards.current[index] = node; }} className={'cinematic-world cinematic-world-' + (index + 1)}>
            <span>{world.icon}</span>
            <div><strong>{ar ? world.ar : world.en}</strong><small>{ar ? world.detailAr : world.detailEn}</small></div>
          </div>
        ))}
      </div>
      <div className="cinematic-bottomline"><span>{ar ? 'مرّر للدخول إلى المنظومة' : 'SCROLL TO ENTER THE SYSTEM'} <b>↓</b></span><span>CAIRO, EGYPT · WORKING WORLDWIDE</span></div>
    </section>
  );
}
