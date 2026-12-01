import { Canvas, useFrame, useThree } from "@react-three/fiber";
import gsap from "gsap";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

export type UniverseMode = "init" | "forming" | "ready" | "transitioning" | "hero";

type NeuralUniverseCanvasProps = {
  mode: UniverseMode;
  isCompact: boolean;
  isDesktopHero: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
};

type EdgeSegment = {
  a: [number, number, number];
  b: [number, number, number];
  colorMix: number;
};

// Build crisp, brightly connected 3D "BK" monogram geometry + outer neural shell
function buildBKGeometryData(count: number, shellRadius: number) {
  type Seg2D = [[number, number], [number, number]];
  const bSegments: Seg2D[] = [
    [
      [-0.86, -0.62],
      [-0.86, 0.62],
    ],
    [
      [-0.86, 0.62],
      [-0.32, 0.62],
    ],
    [
      [-0.32, 0.62],
      [-0.14, 0.44],
    ],
    [
      [-0.14, 0.44],
      [-0.14, 0.16],
    ],
    [
      [-0.14, 0.16],
      [-0.34, 0.02],
    ],
    [
      [-0.34, 0.02],
      [-0.86, 0.02],
    ],
    [
      [-0.34, 0.02],
      [-0.1, -0.16],
    ],
    [
      [-0.1, -0.16],
      [-0.1, -0.44],
    ],
    [
      [-0.1, -0.44],
      [-0.3, -0.62],
    ],
    [
      [-0.3, -0.62],
      [-0.86, -0.62],
    ],
  ];

  const kSegments: Seg2D[] = [
    [
      [0.16, -0.62],
      [0.16, 0.62],
    ],
    [
      [0.16, -0.02],
      [0.84, 0.62],
    ],
    [
      [0.34, 0.14],
      [0.86, -0.62],
    ],
  ];

  const allLogoSegs = [...bSegments, ...kSegments];

  const spherePositions = new Float32Array(count * 3);
  const logoPositions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  const colorMix = new Float32Array(count);
  const isLogoAttr = new Float32Array(count);

  const hash = (n: number) => {
    const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return s - Math.floor(s);
  };

  const golden = Math.PI * (3 - Math.sqrt(5));
  const logoCount = Math.floor(count * 0.56);

  for (let i = 0; i < count; i++) {
    // Initial Fibonacci sphere coordinates
    const y = 1 - (i / Math.max(count - 1, 1)) * 2;
    const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    const rad = shellRadius + (hash(i * 4.1) - 0.5) * 0.24;

    spherePositions[i * 3] = Math.cos(theta) * rAtY * rad;
    spherePositions[i * 3 + 1] = y * rad;
    spherePositions[i * 3 + 2] = Math.sin(theta) * rAtY * rad;

    seeds[i] = hash(i * 2.11);

    if (i < logoCount) {
      const segIdx = i % allLogoSegs.length;
      const seg = allLogoSegs[segIdx]!;
      const t = hash(i * 1.13);
      const jx = (hash(i * 2.31) - 0.5) * 0.045;
      const jy = (hash(i * 3.71) - 0.5) * 0.045;
      const jz = (hash(i * 5.19) - 0.5) * 0.16;

      logoPositions[i * 3] = seg[0][0] + (seg[1][0] - seg[0][0]) * t + jx;
      logoPositions[i * 3 + 1] = seg[0][1] + (seg[1][1] - seg[0][1]) * t + jy;
      logoPositions[i * 3 + 2] = jz;
      isLogoAttr[i] = 1.0;
      // B biased toward bright cyan, K biased toward bright ultraviolet-purple
      colorMix[i] = segIdx < bSegments.length ? hash(i * 1.7) * 0.35 : 0.65 + hash(i * 1.7) * 0.35;
    } else {
      const shellIdx = i - logoCount;
      const shellTotal = count - logoCount;
      const sy = 1 - (shellIdx / Math.max(shellTotal - 1, 1)) * 2;
      const sr = Math.sqrt(Math.max(0, 1 - sy * sy));
      const st = golden * shellIdx;
      const sRad = shellRadius * (0.98 + (hash(shellIdx * 7.3) - 0.5) * 0.18);

      logoPositions[i * 3] = Math.cos(st) * sr * sRad;
      logoPositions[i * 3 + 1] = sy * sRad;
      logoPositions[i * 3 + 2] = Math.sin(st) * sr * sRad;
      isLogoAttr[i] = 0.0;
      colorMix[i] = hash(i * 5.77);
    }
  }

  // Build glowing "BK" line edges for clear legibility inside the sphere
  const bkLineVerts: number[] = [];
  for (const seg of allLogoSegs) {
    bkLineVerts.push(seg[0][0], seg[0][1], 0.04, seg[1][0], seg[1][1], 0.04);
    bkLineVerts.push(seg[0][0], seg[0][1], -0.04, seg[1][0], seg[1][1], -0.04);
  }
  const bkLineGeo = new THREE.BufferGeometry();
  bkLineGeo.setAttribute("position", new THREE.Float32BufferAttribute(bkLineVerts, 3));

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(spherePositions, 3));
  pGeo.setAttribute("aLogoPos", new THREE.BufferAttribute(logoPositions, 3));
  pGeo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
  pGeo.setAttribute("aColorMix", new THREE.BufferAttribute(colorMix, 1));
  pGeo.setAttribute("aIsLogo", new THREE.BufferAttribute(isLogoAttr, 1));

  // Build outer neural lattice edges + collect segments for traveling energy pulses
  const latticeNodeCount = 54;
  const nodes: THREE.Vector3[] = [];
  for (let i = 0; i < latticeNodeCount; i++) {
    const ny = 1 - (i / (latticeNodeCount - 1)) * 2;
    const nr = Math.sqrt(Math.max(0, 1 - ny * ny));
    const nt = golden * i;
    nodes.push(
      new THREE.Vector3(
        Math.cos(nt) * nr * shellRadius,
        ny * shellRadius,
        Math.sin(nt) * nr * shellRadius,
      ),
    );
  }

  const lineVerts: number[] = [];
  const pulseEdges: EdgeSegment[] = [];

  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i]!;
    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j]!;
      if (a.distanceTo(b) < shellRadius * 0.62) {
        lineVerts.push(a.x, a.y, a.z, b.x, b.y, b.z);
        pulseEdges.push({
          a: [a.x, a.y, a.z],
          b: [b.x, b.y, b.z],
          colorMix: i % 2 === 0 ? 0.1 : 0.9,
        });
      }
    }
  }

  // Also send energy pulses directly along BK strokes
  for (let idx = 0; idx < allLogoSegs.length; idx++) {
    const s = allLogoSegs[idx]!;
    pulseEdges.push({
      a: [s[0][0], s[0][1], 0],
      b: [s[1][0], s[1][1], 0],
      colorMix: idx < bSegments.length ? 0.05 : 0.95,
    });
  }

  const latticeGeo = new THREE.BufferGeometry();
  latticeGeo.setAttribute("position", new THREE.Float32BufferAttribute(lineVerts, 3));

  return { particleGeo: pGeo, bkLineGeo, latticeGeo, pulseEdges };
}

const PARTICLE_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uAssemble;
  uniform float uPulseBoost;
  uniform float uPixelRatio;
  uniform vec2 uPointer;

  attribute vec3 aLogoPos;
  attribute float aSeed;
  attribute float aColorMix;
  attribute float aIsLogo;

  varying float vColorMix;
  varying float vAlpha;
  varying float vIsLogo;

  void main() {
    vColorMix = aColorMix;
    vIsLogo = aIsLogo;

    vec3 basePos = mix(position, aLogoPos, uAssemble);

    // Continuous subtle neural breathing & wave motion
    float motionAmp = mix(0.032, 0.011, aIsLogo * uAssemble);
    basePos.x += sin(uTime * 1.4 + aSeed * 12.0 + basePos.y * 2.2) * motionAmp;
    basePos.y += cos(uTime * 1.15 + aSeed * 8.0 + basePos.x * 2.0) * motionAmp;
    basePos.z += sin(uTime * 1.25 + aSeed * 10.0) * motionAmp;

    // Gentle cursor proximity wave
    vec2 cursorDir = vec2(uPointer.x * 1.35, uPointer.y * 1.15);
    float dist = distance(basePos.xy, cursorDir);
    basePos.z += smoothstep(1.3, 0.0, dist) * 0.12 * (1.0 - aIsLogo * 0.4);

    // Subtle energy expansion ripple during portal transit
    basePos *= 1.0 + uPulseBoost * 0.14 * (1.0 - aIsLogo * 0.5);

    vec4 mvPosition = modelViewMatrix * vec4(basePos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float sizeScale = mix(15.0, 26.0, aIsLogo * uAssemble);
    float jitterSize = mix(0.85, 1.2, aSeed);
    gl_PointSize = (sizeScale * jitterSize * uPixelRatio) / max(-mvPosition.z, 1.0);

    float shellAlpha = mix(0.38, 0.72, aSeed);
    float logoAlpha = mix(0.86, 1.0, aSeed);
    vAlpha = mix(shellAlpha, logoAlpha, aIsLogo * uAssemble) * smoothstep(22.0, 1.5, -mvPosition.z);
  }
`;

const PARTICLE_FRAGMENT = /* glsl */ `
  varying float vColorMix;
  varying float vAlpha;
  varying float vIsLogo;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float core = smoothstep(0.48, 0.04, d);
    float halo = pow(max(0.0, 1.0 - d * 2.0), 2.1);

    vec3 cyan = vec3(0.0, 0.92, 1.0);
    vec3 deepBlue = vec3(0.28, 0.52, 1.0);
    vec3 violet = vec3(0.69, 0.54, 1.0);

    vec3 color = mix(cyan, deepBlue, smoothstep(0.0, 0.52, vColorMix));
    color = mix(color, violet, smoothstep(0.48, 1.0, vColorMix));
    color = mix(color, vec3(0.86, 0.98, 1.0), halo * (0.35 + vIsLogo * 0.35));

    float alpha = (core * 0.88 + halo * 0.38) * vAlpha;
    gl_FragColor = vec4(color, alpha);
  }
`;

// Animated scanning ring shader sweeping a bright beam around the sphere
const SCAN_RING_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vPos;
  void main() {
    vUv = uv;
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SCAN_RING_FRAGMENT = /* glsl */ `
  uniform float uTime;
  varying vec3 vPos;

  void main() {
    float angle = atan(vPos.y, vPos.x);
    float sweep = mod(angle - uTime * 1.45, 6.2831853);
    float beam = smoothstep(1.35, 0.0, sweep);
    float trail = smoothstep(3.2, 0.0, sweep) * 0.28;
    vec3 col = mix(vec3(0.45, 0.42, 0.98), vec3(0.0, 0.92, 1.0), beam);
    float alpha = 0.14 + beam * 0.78 + trail;
    gl_FragColor = vec4(col, alpha);
  }
`;

function NeuralCoreRig({ mode, isCompact, isDesktopHero, pointerRef }: NeuralUniverseCanvasProps) {
  const groupRef = useRef<THREE.Group>(null);
  const scanRingRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const pulsePointsRef = useRef<THREE.Points>(null);

  const dragState = useRef({
    dragging: false,
    lastX: 0,
    lastY: 0,
    velX: 0,
    velY: 0,
    rotX: 0.05,
    rotY: -0.06,
  });

  const { camera, gl } = useThree();

  // ~25% smaller sphere radius (1.42 vs 1.9)
  const shellRadius = 1.42;
  const particleCount = isCompact ? 1050 : 2200;
  const energyPulseCount = isCompact ? 16 : 26;

  const { particleGeo, bkLineGeo, latticeGeo, pulseEdges } = useMemo(
    () => buildBKGeometryData(particleCount, shellRadius),
    [particleCount],
  );

  // Energy pulse BufferGeometry (updated continuously along neural edges)
  const pulseData = useMemo(() => {
    const positions = new Float32Array(energyPulseCount * 3);
    const colors = new Float32Array(energyPulseCount * 3);
    const meta = Array.from({ length: energyPulseCount }, (_, idx) => ({
      edgeIndex: (idx * 7) % Math.max(pulseEdges.length, 1),
      t: (idx / energyPulseCount) % 1,
      speed: 0.34 + (idx % 5) * 0.09,
    }));

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return { geo, positions, colors, meta };
  }, [energyPulseCount, pulseEdges.length]);

  const particleUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAssemble: { value: 0 },
      uPulseBoost: { value: 0 },
      uPixelRatio: {
        value: typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 2) : 1,
      },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    [],
  );

  const scanUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    [],
  );

  const bkLineMaterial = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: "#00e5ff",
        transparent: true,
        opacity: 0,
      }),
    [],
  );

  // Interactive sphere drag-rotation listeners
  useEffect(() => {
    const dom = gl.domElement;

    const onDown = (e: PointerEvent) => {
      dragState.current.dragging = true;
      dragState.current.lastX = e.clientX;
      dragState.current.lastY = e.clientY;
    };

    const onMove = (e: PointerEvent) => {
      if (!dragState.current.dragging) return;
      const dx = e.clientX - dragState.current.lastX;
      const dy = e.clientY - dragState.current.lastY;
      dragState.current.lastX = e.clientX;
      dragState.current.lastY = e.clientY;
      dragState.current.velY = dx * 0.006;
      dragState.current.velX = dy * 0.005;
    };

    const onUp = () => {
      dragState.current.dragging = false;
    };

    dom.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    return () => {
      dom.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [gl]);

  // Continuous GSAP morph across states without ever restarting particle motion
  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;

    const introY = isCompact ? 0.62 : 0.56;
    const introScale = isCompact ? 0.66 : 0.78;
    const heroX = isDesktopHero ? 1.82 : 0;
    const heroY = isDesktopHero ? -0.04 : 0.86;
    const heroScale = isDesktopHero ? 0.9 : 0.58;

    if (mode === "init") {
      gsap.set(group.position, { x: 0, y: introY, z: 0 });
      gsap.set(group.scale, { x: introScale, y: introScale, z: introScale });
      particleUniforms.uAssemble.value = 0;
      bkLineMaterial.opacity = 0;
    } else if (mode === "forming" || mode === "ready") {
      gsap.to(particleUniforms.uAssemble, {
        value: 1,
        duration: 1.5,
        ease: "power3.inOut",
      });
      gsap.to(bkLineMaterial, {
        opacity: 0.48,
        duration: 1.4,
        ease: "power2.out",
      });
      gsap.to(group.position, {
        x: 0,
        y: introY,
        z: 0,
        duration: 0.9,
        ease: "power3.out",
      });
      gsap.to(group.scale, {
        x: introScale,
        y: introScale,
        z: introScale,
        duration: 0.9,
        ease: "power3.out",
      });
    } else if (mode === "transitioning") {
      const persp = camera as THREE.PerspectiveCamera;
      const tl = gsap.timeline();
      tl.to(
        particleUniforms.uPulseBoost,
        { value: 1, duration: 0.55, yoyo: true, repeat: 1, ease: "power2.inOut" },
        0,
      )
        .to(
          group.position,
          { x: heroX, y: heroY, z: 0, duration: 1.25, ease: "power3.inOut" },
          0.08,
        )
        .to(
          group.scale,
          { x: heroScale, y: heroScale, z: heroScale, duration: 1.25, ease: "power3.inOut" },
          0.08,
        )
        .to(
          persp.position,
          { z: 5.3, duration: 0.55, yoyo: true, repeat: 1, ease: "power2.inOut" },
          0.05,
        );

      return () => {
        tl.kill();
      };
    } else if (mode === "hero") {
      particleUniforms.uAssemble.value = 1;
      bkLineMaterial.opacity = 0.48;
      gsap.to(group.position, {
        x: heroX,
        y: heroY,
        z: 0,
        duration: 0.7,
        ease: "power3.out",
      });
      gsap.to(group.scale, {
        x: heroScale,
        y: heroScale,
        z: heroScale,
        duration: 0.7,
        ease: "power3.out",
      });
    }

    return undefined;
  }, [mode, isCompact, isDesktopHero, camera, particleUniforms, bkLineMaterial]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const elapsed = state.clock.elapsedTime;

    particleUniforms.uTime.value = elapsed;
    particleUniforms.uPointer.value.lerp(
      new THREE.Vector2(pointerRef.current.x, pointerRef.current.y),
      0.08,
    );
    scanUniforms.uTime.value = elapsed;

    if (groupRef.current) {
      const d = dragState.current;
      // Gentle rhythmic oscillation + drag inertia keeps "BK" facing front-readable
      d.rotY += d.velY + (d.dragging ? 0 : Math.cos(elapsed * 0.45) * dt * 0.14);
      d.rotX += d.velX;
      d.velX *= 0.92;
      d.velY *= 0.92;

      const targetX = d.rotX - pointerRef.current.y * 0.18;
      const targetY = THREE.MathUtils.clamp(d.rotY + pointerRef.current.x * 0.25, -0.85, 0.85);

      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        THREE.MathUtils.clamp(targetX, -0.65, 0.65),
        0.08,
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        0.08,
      );
    }

    if (ringARef.current) ringARef.current.rotation.z += dt * 0.22;
    if (ringBRef.current) ringBRef.current.rotation.z -= dt * 0.18;
    if (scanRingRef.current) scanRingRef.current.rotation.y = Math.sin(elapsed * 0.5) * 0.35;

    // Update animated energy pulses travelling through neural & BK connections
    if (pulsePointsRef.current && pulseEdges.length > 0) {
      const { positions, colors, meta, geo } = pulseData;
      for (let i = 0; i < meta.length; i++) {
        const m = meta[i]!;
        m.t += m.speed * dt;
        if (m.t >= 1) {
          m.t = 0;
          m.edgeIndex = (m.edgeIndex + 5) % pulseEdges.length;
        }
        const edge = pulseEdges[m.edgeIndex]!;
        positions[i * 3] = edge.a[0] + (edge.b[0] - edge.a[0]) * m.t;
        positions[i * 3 + 1] = edge.a[1] + (edge.b[1] - edge.a[1]) * m.t;
        positions[i * 3 + 2] = edge.a[2] + (edge.b[2] - edge.a[2]) * m.t;

        // Bright cyan vs violet energy packet colors
        if (edge.colorMix < 0.5) {
          colors[i * 3] = 0.0;
          colors[i * 3 + 1] = 0.92;
          colors[i * 3 + 2] = 1.0;
        } else {
          colors[i * 3] = 0.69;
          colors[i * 3 + 1] = 0.54;
          colors[i * 3 + 2] = 1.0;
        }
      }
      const posAttr = geo.getAttribute("position") as THREE.BufferAttribute;
      const colAttr = geo.getAttribute("color") as THREE.BufferAttribute;
      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
    }

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointerRef.current.x * 0.25, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointerRef.current.y * 0.2, 0.05);
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <fog attach="fog" args={["#03050a", 8, 22]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 4, 5]} intensity={2.2} color="#00e5ff" />
      <pointLight position={[-4, -3, 3]} intensity={1.8} color="#a78bfa" />

      <group ref={groupRef}>
        {/* Primary BK + Neural Sphere Particles */}
        <points geometry={particleGeo}>
          <shaderMaterial
            vertexShader={PARTICLE_VERTEX}
            fragmentShader={PARTICLE_FRAGMENT}
            uniforms={particleUniforms}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>

        {/* Crisp interconnected "BK" neural stroke edges */}
        <lineSegments geometry={bkLineGeo} material={bkLineMaterial} />

        {/* Outer neural sphere connections */}
        <lineSegments geometry={latticeGeo}>
          <lineBasicMaterial color="#6366f1" transparent opacity={0.18} />
        </lineSegments>

        {/* Travelling neural energy pulses */}
        <points ref={pulsePointsRef} geometry={pulseData.geo}>
          <pointsMaterial
            size={0.075}
            vertexColors
            transparent
            opacity={0.95}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>

        {/* Animated scanning ring around the neural sphere */}
        <mesh ref={scanRingRef} rotation={[Math.PI * 0.42, 0, 0]}>
          <ringGeometry args={[1.64, 1.675, 128]} />
          <shaderMaterial
            vertexShader={SCAN_RING_VERTEX}
            fragmentShader={SCAN_RING_FRAGMENT}
            uniforms={scanUniforms}
            transparent
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Subtle orbital energy rings */}
        <mesh ref={ringARef} rotation={[-Math.PI * 0.34, Math.PI * 0.2, 0]}>
          <torusGeometry args={[1.76, 0.006, 12, 120]} />
          <meshBasicMaterial color="#00e5ff" transparent opacity={0.32} />
        </mesh>

        <mesh ref={ringBRef} rotation={[Math.PI * 0.28, -Math.PI * 0.24, 0]}>
          <torusGeometry args={[1.94, 0.005, 12, 120]} />
          <meshBasicMaterial color="#a78bfa" transparent opacity={0.28} />
        </mesh>
      </group>
    </>
  );
}

export default function NeuralUniverseCanvas(props: NeuralUniverseCanvasProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.2], fov: 45, near: 0.1, far: 45 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full cursor-grab active:cursor-grabbing"
    >
      <NeuralCoreRig {...props} />
    </Canvas>
  );
}
