
"use client";

import Link from "next/link";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, Stars } from "@react-three/drei";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  Globe2,
  HeartHandshake,
  MessageCircle,
  Radio,
  ShieldCheck,
  Sparkles,
  Video,
  Zap,
} from "lucide-react";

const cities = [
  { lat: 13.08, lon: 80.27 },
  { lat: 40.71, lon: -74.0 },
  { lat: 51.5, lon: -0.12 },
  { lat: 35.68, lon: 139.69 },
  { lat: -33.86, lon: 151.2 },
  { lat: 25.2, lon: 55.27 },
  { lat: -23.55, lon: -46.63 },
];

const connections = [
  [0, 1],
  [0, 2],
  [0, 3],
  [1, 2],
  [2, 5],
  [3, 4],
  [4, 6],
  [5, 6],
];

function globePoint(lat: number, lon: number, radius = 1.54) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;

  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function DigitalGlobe() {
  const group = useRef<THREE.Group>(null);
  const reduceMotion = useReducedMotion();

  const points = useMemo(
    () => cities.map((city) => globePoint(city.lat, city.lon)),
    []
  );

  const arcs = useMemo(
    () =>
      connections.map(([start, end]) => {
        const a = points[start];
        const b = points[end];

        return Array.from({ length: 45 }, (_, index) => {
          const t = index / 44;

          return a
            .clone()
            .lerp(b, t)
            .normalize()
            .multiplyScalar(1.55 + Math.sin(Math.PI * t) * 0.35);
        });
      }),
    [points]
  );

  useFrame((_, delta) => {
    if (group.current && !reduceMotion) {
      group.current.rotation.y += delta * 0.085;
    }
  });

  return (
    <group ref={group} rotation={[0.17, 0.3, 0]}>
      <mesh>
        <sphereGeometry args={[1.5, 64, 64]} />
        <meshStandardMaterial
          color="#0a1939"
          emissive="#091738"
          emissiveIntensity={0.35}
          metalness={0.55}
          roughness={0.5}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[1.515, 36, 28]} />
        <meshBasicMaterial
          color="#2998fa"
          wireframe
          transparent
          opacity={0.17}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[1.61, 48, 48]} />
        <meshBasicMaterial
          color="#1f7aff"
          transparent
          opacity={0.055}
          depthWrite={false}
          side={THREE.BackSide}
        />
      </mesh>

      {arcs.map((arc, index) => (
        <Line
          key={index}
          points={arc}
          color={index % 2 === 0 ? "#51edff" : "#b49aff"}
          lineWidth={1.35}
          transparent
          opacity={0.84}
        />
      ))}

      {points.map((point, index) => (
        <group key={index} position={point}>
          <mesh>
            <sphereGeometry args={[0.034, 12, 12]} />
            <meshBasicMaterial color="#86f7ff" />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.065, 12, 12]} />
            <meshBasicMaterial
              color="#57eaff"
              transparent
              opacity={0.2}
            />
          </mesh>
        </group>
      ))}

      <mesh rotation={[0.38, 0.25, 0]}>
        <torusGeometry args={[1.93, 0.006, 6, 130]} />
        <meshBasicMaterial
          color="#5ce2ff"
          transparent
          opacity={0.33}
        />
      </mesh>

      <mesh rotation={[1.1, -0.4, 0.2]}>
        <torusGeometry args={[2.12, 0.004, 6, 130]} />
        <meshBasicMaterial
          color="#8e79ff"
          transparent
          opacity={0.24}
        />
      </mesh>
    </group>
  );
}

function GlobeScene() {
  return (
    <div
      className="relative h-[370px] w-full sm:h-[480px] lg:h-[590px]"
      aria-label="Decorative rotating holographic globe"
    >
      <div className="pointer-events-none absolute inset-[12%] rounded-full bg-cyan-500/10 blur-[85px]" />

      <Canvas
        camera={{ position: [0, 0, 5.9], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={1.2} />
        <pointLight
          position={[3, 4, 5]}
          intensity={25}
          color="#45cbff"
        />
        <pointLight
          position={[-4, -2, 2]}
          intensity={12}
          color="#a06aff"
        />

        <Stars
          radius={45}
          depth={35}
          count={130}
          factor={2}
          saturation={0}
          fade
          speed={0.25}
        />

        <DigitalGlobe />
      </Canvas>

      <div className="pointer-events-none absolute left-[2%] top-[18%] rounded-2xl border border-cyan-300/20 bg-[#0b1730]/80 px-4 py-3 shadow-xl shadow-cyan-950/20 backdrop-blur-xl sm:left-[6%]">
        <div className="mb-1 flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] text-cyan-300">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
          CONNECTION NETWORK
        </div>
        <p className="text-sm font-semibold text-white">
          Beyond borders
        </p>
      </div>

      <div className="pointer-events-none absolute bottom-[12%] right-[1%] rounded-2xl border border-violet-300/20 bg-[#11132b]/85 px-4 py-3 shadow-xl backdrop-blur-xl sm:right-[4%]">
        <div className="flex items-center gap-2 text-violet-200">
          <Sparkles size={15} />
          <span className="text-xs font-semibold">
            Human connection, reimagined
          </span>
        </div>
        <p className="mt-1 text-[11px] text-slate-400">
          THE NEXT SOCIAL EXPERIENCE
        </p>
      </div>
    </div>
  );
}

const features = [
  {
    icon: Video,
    name: "Video portals",
    description:
      "Meet face-to-face through a beautifully designed conversation space.",
    label: "CORE EXPERIENCE",
    color: "cyan",
  },
  {
    icon: MessageCircle,
    name: "Instant text chat",
    description:
      "Start a conversation through messages, with no awkward introduction needed.",
    label: "CORE EXPERIENCE",
    color: "violet",
  },
  {
    icon: AudioLines,
    name: "Voice-first connections",
    description:
      "A camera-free way to connect through the power of conversation.",
    label: "ON OUR ROADMAP",
    color: "cyan",
  },
  {
    icon: Sparkles,
    name: "Intelligent matching",
    description:
      "A future system designed to connect people through shared interests.",
    label: "ON OUR ROADMAP",
    color: "violet",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-cyan-300">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-sm leading-7 text-slate-400 sm:text-base">
        {description}
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#060916] text-white">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-250px] top-[50px] h-[550px] w-[550px] rounded-full bg-blue-700/15 blur-[130px]" />
        <div className="absolute right-[-200px] top-[300px] h-[500px] w-[500px] rounded-full bg-violet-600/15 blur-[140px]" />
        <div className="absolute bottom-[10%] left-[25%] h-[450px] w-[450px] rounded-full bg-cyan-800/10 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(#6b8bc9 1px, transparent 1px), linear-gradient(90deg, #6b8bc9 1px, transparent 1px)",
            backgroundSize: "70px 70px",
            maskImage:
              "linear-gradient(to bottom, transparent, black 25%, transparent 85%)",
          }}
        />
      </div>

      {/* Navigation */}
      <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10 text-cyan-300 shadow-[0_0_25px_rgba(34,211,238,0.08)] transition group-hover:border-cyan-300/60">
            <Globe2 size={23} />
          </div>

          <div>
            <div className="text-base font-black tracking-[0.12em] sm:text-lg">
              TALK <span className="text-cyan-300">ANYONE</span>
            </div>
            <div className="text-[9px] font-semibold tracking-[0.34em] text-slate-500">
              CONNECTION UNIVERSE
            </div>
          </div>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 text-sm text-slate-400 md:flex"
        >
          <Link
            href="#experience"
            className="transition hover:text-white"
          >
            Experience
          </Link>
          <Link
            href="#features"
            className="transition hover:text-white"
          >
            Features
          </Link>
          <Link
            href="/about"
            className="transition hover:text-white"
          >
            About
          </Link>
          <Link
            href="/community-guidelines"
            className="transition hover:text-white"
          >
            Safety
          </Link>
        </nav>

        <Link
          href="/chat"
          className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2.5 text-xs font-bold text-cyan-200 transition hover:bg-cyan-300/20 sm:px-5 sm:text-sm"
        >
          Enter Portal
          <ArrowUpRight size={16} />
        </Link>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto grid max-w-7xl items-center px-5 pb-16 pt-8 sm:px-8 lg:min-h-[670px] lg:grid-cols-[1.03fr_0.97fr] lg:pb-24 lg:pt-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="relative z-10 max-w-2xl"
        >
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-cyan-300/15 bg-cyan-300/[0.06] px-4 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" />
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-200 sm:text-xs">
              Welcome to a new era of connection
            </span>
          </div>

          <h1 className="text-[clamp(3.4rem,6vw,6.3rem)] font-semibold leading-[1.02] tracking-[-0.06em]">
            Strangers
            <br />
            today.
            <br />
            <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-400 bg-clip-text text-transparent">
              Stories
            </span>
            <br />
            tomorrow.
          </h1>

          <p className="mt-8 max-w-lg text-base leading-8 text-slate-400 sm:text-lg">
            Step beyond your everyday world. Meet new people through
            spontaneous video and text conversations — one connection
            at a time.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/chat"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-cyan-300 to-sky-400 px-7 py-4 text-sm font-black text-[#061326] shadow-[0_10px_40px_rgba(34,211,238,0.18)] transition hover:scale-[1.03] hover:shadow-[0_10px_50px_rgba(34,211,238,0.3)]"
            >
              Start Connecting
              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="#experience"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-4 text-sm font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/5"
            >
              Explore the experience
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="mt-11 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-6 text-xs text-slate-400">
            <span className="flex items-center gap-2">
              <Zap size={15} className="text-cyan-300" />
              Spontaneous chats
            </span>
            <span className="flex items-center gap-2">
              <Globe2 size={15} className="text-cyan-300" />
              Meet across borders
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck size={15} className="text-cyan-300" />
              Safety-focused design
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mt-4 lg:mt-0"
        >
          <GlobeScene />
        </motion.div>
      </section>

      {/* Small statement strip */}
      <section className="relative z-10 border-y border-white/[0.07] bg-white/[0.015]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-5 py-7 sm:px-8">
          <div className="flex items-center gap-3">
            <Radio size={17} className="text-cyan-300" />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-300">
              Discover • Connect • Converse
            </p>
          </div>

          <p className="text-xs text-slate-500">
            Every conversation starts somewhere.
          </p>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32"
      >
        <SectionHeading
          eyebrow="Beyond ordinary chat"
          title="A new dimension of conversation."
          description="A familiar human experience, redesigned with a futuristic visual language. Here's what we're building toward."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                }}
                className="group relative overflow-hidden rounded-[26px] border border-white/10 bg-gradient-to-b from-white/[0.055] to-white/[0.015] p-6 transition hover:-translate-y-1 hover:border-cyan-300/25"
              >
                <div className="mb-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/15 bg-cyan-300/10 text-cyan-300">
                  <Icon size={23} strokeWidth={1.7} />
                </div>

                <p className="mb-3 text-[10px] font-bold tracking-[0.18em] text-cyan-300/75">
                  {feature.label}
                </p>

                <h3 className="mb-3 text-xl font-semibold tracking-tight text-white">
                  {feature.name}
                </h3>

                <p className="text-sm leading-7 text-slate-400">
                  {feature.description}
                </p>

                <div className="pointer-events-none absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-cyan-400/5 blur-[50px] transition group-hover:bg-cyan-400/10" />
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Experience */}
      <section
        id="experience"
        className="relative z-10 mx-auto max-w-7xl px-5 pb-24 sm:px-8 sm:pb-32"
      >
        <div className="overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#101b37] via-[#0b1127] to-[#170f30] p-6 sm:p-10 lg:p-14">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">
                <Sparkles size={15} />
                The Connection Portal
              </div>

              <h2 className="max-w-md text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                One click.
                <br />
                A whole new world.
              </h2>

              <p className="mt-6 max-w-md text-sm leading-8 text-slate-400 sm:text-base">
                We believe discovering people should feel exciting,
                simple, and personal. The portal brings video and
                conversation together in one immersive space.
              </p>

              <div className="mt-7 space-y-4">
                {[
                  "Enter the chat experience",
                  "Connect through video or messages",
                  "Move on when you're ready",
                ].map((text, index) => (
                  <div
                    key={text}
                    className="flex items-center gap-4 text-sm text-slate-200"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-300/10 text-xs font-bold text-cyan-300">
                      0{index + 1}
                    </span>
                    {text}
                  </div>
                ))}
              </div>

              <Link
                href="/chat"
                className="mt-9 inline-flex items-center gap-2 font-semibold text-cyan-300 transition hover:text-white"
              >
                Enter the portal <ArrowUpRight size={18} />
              </Link>
            </div>

            {/* Decorative preview, not a live chat */}
            <div className="relative rounded-[25px] border border-cyan-300/15 bg-[#060c1c] p-3 shadow-[0_20px_90px_rgba(0,0,0,0.35)] sm:p-5">
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-cyan-300" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.17em] text-slate-300">
                    Portal Preview
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-red-400/60" />
                  <span className="h-2 w-2 rounded-full bg-yellow-400/60" />
                  <span className="h-2 w-2 rounded-full bg-green-400/60" />
                </div>
              </div>

              <div className="grid min-h-[260px] grid-cols-2 gap-3 sm:min-h-[320px]">
                <div className="relative flex items-center justify-center overflow-hidden rounded-2xl border border-cyan-300/15 bg-gradient-to-br from-[#123f5e] to-[#081728]">
                  <div className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/20 px-3 py-1 text-[10px] text-white/80">
                    YOU
                  </div>

                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-cyan-300/25 bg-cyan-300/10 sm:h-24 sm:w-24">
                    <Video
                      size={30}
                      className="text-cyan-200/75"
                    />
                  </div>
                </div>

                <div className="relative flex items-center justify-center overflow-hidden rounded-2xl border border-violet-300/15 bg-gradient-to-br from-[#332257] to-[#10152d]">
                  <div className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/20 px-3 py-1 text-[10px] text-white/80">
                    NEW CONNECTION
                  </div>

                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-violet-300/25 bg-violet-300/10 sm:h-24 sm:w-24">
                    <HeartHandshake
                      size={32}
                      className="text-violet-200/75"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center gap-3">
                {[Video, AudioLines, MessageCircle].map(
                  (Icon, index) => (
                    <div
                      key={index}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-slate-300"
                    >
                      <Icon size={17} />
                    </div>
                  )
                )}
                <div className="flex h-10 items-center justify-center rounded-full bg-cyan-300 px-5 text-xs font-bold text-[#061326]">
                  NEXT
                </div>
              </div>

              <p className="mt-4 text-center text-[10px] uppercase tracking-widest text-slate-500">
                Interface concept — actual chat opens separately
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Safety */}
      <section className="relative z-10 mx-auto max-w-5xl px-5 pb-24 text-center sm:px-8 sm:pb-32">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-300">
          <ShieldCheck size={27} />
        </div>

        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Connection should feel respectful.
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
          TALK ANYONE is designed around respectful conversations.
          Review our community rules, protect your personal
          information, and use the available safety controls.
          Stronger moderation is part of our ongoing development.
        </p>

        <Link
          href="/community-guidelines"
          className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-cyan-300 hover:text-white"
        >
          Read Community Guidelines
          <ArrowUpRight size={17} />
        </Link>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="relative overflow-hidden rounded-[30px] border border-cyan-300/15 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-violet-500/15 px-6 py-14 text-center sm:py-20">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.12),transparent_60%)]" />

          <div className="relative">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-cyan-300">
              Your next story starts here
            </p>

            <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
              The world is waiting.
            </h2>

            <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-slate-400">
              Somewhere, someone has a story you've never heard.
              Maybe your next conversation starts today.
            </p>

            <Link
              href="/chat"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-cyan-300 px-8 py-4 text-sm font-black text-[#061326] transition hover:bg-white"
            >
              Enter TALK ANYONE
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-9 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-black tracking-wider text-white">
              TALK <span className="text-cyan-300">ANYONE</span>
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Meet beyond borders.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-3 text-xs text-slate-400">
            <Link href="/about" className="hover:text-white">
              About
            </Link>
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <Link
              href="/community-guidelines"
              className="hover:text-white"
            >
              Guidelines
            </Link>
            <Link href="/contact" className="hover:text-white">
              Contact
            </Link>
          </div>

          <p className="text-xs text-slate-600">
            © 2026 TALK ANYONE
          </p>
        </div>
      </footer>
    </main>
  );
}

