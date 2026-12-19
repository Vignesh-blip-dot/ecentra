import { Environment, Lightformer } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import type { Group } from "three";

const ORANGE = "#FF603E";
const CREAM = "#E9E4D9";
const pins = Array.from({ length: 6 }, (_, i) => -0.88 + i * 0.352);

function Chip({ compact, pointer }: { compact: boolean; pointer: { x: number; y: number } }) {
  const root = useRef<Group>(null);
  const { size } = useThree();
  const portrait = size.width / size.height < 0.9;
  useFrame(({ clock }, delta) => {
    const chip = root.current;
    if (!chip) return;
    const t = clock.elapsedTime;
    const k = 1 - Math.exp(-Math.min(delta, 0.05) * 4);
    const scroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);
    chip.rotation.x += (-0.39 + pointer.y * 0.23 - chip.rotation.x) * k;
    chip.rotation.y += (-0.38 + pointer.x * 0.48 + scroll * 0.9 - chip.rotation.y) * k;
    chip.rotation.z += (-0.12 + Math.sin(t * 0.65) * 0.035 - chip.rotation.z) * k;
    chip.position.y +=
      ((portrait ? 0.65 : 0.3) + Math.sin(t * 0.8) * 0.1 + scroll * 0.65 - chip.position.y) * k;
  });
  return (
    <group
      ref={root}
      position={[portrait ? 0 : 1.52, portrait ? 0.65 : 0.3, 0]}
      scale={portrait ? 0.51 : 0.79}
      rotation={[-0.39, -0.38, -0.12]}
    >
      {/* Ceramic chip package, inset metal heat spreader and orange die. */}
      <mesh>
        <boxGeometry args={[2.4, 2.4, 0.25]} />
        <meshStandardMaterial color="#27272b" metalness={0.35} roughness={0.38} />
      </mesh>
      <mesh position={[0, 0, 0.145]}>
        <boxGeometry args={[2.16, 2.16, 0.06]} />
        <meshStandardMaterial color={CREAM} metalness={compact ? 0.34 : 0.87} roughness={0.23} />
      </mesh>
      <mesh position={[0, 0, 0.19]}>
        <boxGeometry args={[1.46, 1.46, 0.06]} />
        <meshStandardMaterial color="#18181c" metalness={0.45} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0, 0.23]}>
        <boxGeometry args={[0.95, 0.95, 0.035]} />
        <meshStandardMaterial
          color={ORANGE}
          metalness={compact ? 0.35 : 0.6}
          roughness={0.26}
          emissive={ORANGE}
          emissiveIntensity={0.2}
        />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh position={[side * 0.6, 0, 0.222]}>
            <boxGeometry args={[0.018, 1.24, 0.012]} />
            <meshBasicMaterial color="#d28a57" />
          </mesh>
          <mesh position={[0, side * 0.6, 0.222]}>
            <boxGeometry args={[1.24, 0.018, 0.012]} />
            <meshBasicMaterial color="#d28a57" />
          </mesh>
        </group>
      ))}
      <mesh position={[-0.89, 0.89, 0.19]}>
        <cylinderGeometry args={[0.045, 0.045, 0.018, 12]} />
        <meshStandardMaterial color="#28282d" />
      </mesh>
      {/* Pin geometry is deliberately simple: 24 pins and one small die. */}
      {pins.map((n) => (
        <group key={n}>
          {[-1, 1].map((side) => (
            <group key={side}>
              <mesh position={[n, side * 1.33, -0.06]}>
                <boxGeometry args={[0.12, 0.42, 0.09]} />
                <meshStandardMaterial
                  color="#c8c1b5"
                  metalness={compact ? 0.35 : 0.88}
                  roughness={0.26}
                />
              </mesh>
              <mesh position={[side * 1.33, n, -0.06]}>
                <boxGeometry args={[0.42, 0.12, 0.09]} />
                <meshStandardMaterial
                  color="#c8c1b5"
                  metalness={compact ? 0.35 : 0.88}
                  roughness={0.26}
                />
              </mesh>
            </group>
          ))}
        </group>
      ))}
      {!compact && (
        <mesh position={[0, 0, -0.2]} rotation={[0, 0, Math.PI / 4]}>
          <torusGeometry args={[2.05, 0.012, 8, 64]} />
          <meshBasicMaterial color={ORANGE} transparent opacity={0.55} />
        </mesh>
      )}
    </group>
  );
}

class SceneBoundary extends Component<
  { children: ReactNode; onFailure: () => void },
  { failed: boolean }
> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override componentDidCatch() {
    this.props.onFailure();
  }
  override render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [enabled, setEnabled] = useState(false);
  const [compact, setCompact] = useState(true);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(pointer: coarse), (max-width: 768px)");
    const update = () => {
      setCompact(mobile.matches);
      setEnabled(!reduced.matches);
    };
    update();
    reduced.addEventListener("change", update);
    mobile.addEventListener("change", update);
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.buttons === 0) return;
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    const io = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? true));
    if (wrap.current) io.observe(wrap.current);
    return () => {
      reduced.removeEventListener("change", update);
      mobile.removeEventListener("change", update);
      window.removeEventListener("pointermove", move);
      io.disconnect();
    };
  }, []);
  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden>
      {(!enabled || !ready) && (
        <div className="hero-chip-fallback">
          <div className="hero-chip-die" />
        </div>
      )}
      {enabled && (
        <SceneBoundary
          onFailure={() => {
            setReady(false);
            setEnabled(false);
          }}
        >
          <Canvas
            dpr={compact ? 1 : [1, 1.5]}
            camera={{ position: [0, 0, 7], fov: 38 }}
            gl={{ antialias: !compact, alpha: true, powerPreference: "default" }}
            frameloop={visible ? "always" : "never"}
            onCreated={() => setReady(true)}
            fallback={
              <div className="hero-chip-fallback">
                <div className="hero-chip-die" />
              </div>
            }
          >
            <ambientLight intensity={0.65} />
            <directionalLight color={CREAM} intensity={2.6} position={[3, 5, 7]} />
            <pointLight color={ORANGE} intensity={12} distance={8} position={[-3, -1, 3]} />
            {!compact && (
              <Environment resolution={128} frames={1}>
                <Lightformer
                  form="rect"
                  intensity={5}
                  color={CREAM}
                  position={[0, 3, 4]}
                  scale={[5, 3, 1]}
                />
                <Lightformer
                  form="rect"
                  intensity={4}
                  color={ORANGE}
                  position={[-4, 0, 2]}
                  rotation-y={Math.PI / 2}
                  scale={[4, 2, 1]}
                />
              </Environment>
            )}
            <Chip compact={compact} pointer={pointer.current} />
          </Canvas>
        </SceneBoundary>
      )}
    </div>
  );
}
