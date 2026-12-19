import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Cpu, Rotate3d } from 'lucide-react';
import { useThemeRoute } from '../context/ThemeContext';
import { HolographicNeuralCore } from './HolographicNeuralCore';

interface NeuralSpecNode {
  id: string;
  label: string;
  short: string;
  metric: string;
  detail: string;
  hex: number;
  textClass: string;
  ringClass: string;
}

const NEURAL_SPEC_NODES: NeuralSpecNode[] = [
  {
    id: 'angular',
    label: 'Angular',
    short: 'Angular 2–21 · Signals',
    metric: '10+ Years Mastery',
    detail: 'Signals, standalone components & reactive enterprise SPAs',
    hex: 0x00cfff,
    textClass: 'text-[#00CFFF]',
    ringClass: 'border-[#00CFFF] bg-cyan-500/20 text-white shadow-[0_0_16px_rgba(0,207,255,0.4)]',
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    short: 'TypeScript 5 · Strict Core',
    metric: 'Strict Architecture',
    detail: 'End-to-end type safety across banking & aviation monorepos',
    hex: 0x818cf8,
    textClass: 'text-indigo-300',
    ringClass: 'border-[#818CF8] bg-indigo-500/20 text-white shadow-[0_0_16px_rgba(129,140,248,0.4)]',
  },
  {
    id: 'nx',
    label: 'Nx',
    short: 'Nx · Module Federation',
    metric: '+60% Performance',
    detail: 'Micro-frontends, shared UI packages & cached CI builds',
    hex: 0x10b981,
    textClass: 'text-[#10B981]',
    ringClass: 'border-[#10B981] bg-emerald-500/20 text-white shadow-[0_0_16px_rgba(16,185,129,0.4)]',
  },
  {
    id: 'ai',
    label: 'AI',
    short: 'AI · Copilot SDLC',
    metric: 'Copilot & Agents',
    detail: 'Prompt-driven refactoring, code reuse & automated test authoring',
    hex: 0x38bdf8,
    textClass: 'text-sky-300',
    ringClass: 'border-sky-400 bg-sky-500/20 text-white shadow-[0_0_16px_rgba(56,189,248,0.4)]',
  },
];

const _targetColor = new THREE.Color();

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const NeuroCore3D: React.FC = () => {
  const { theme } = useThemeRoute();
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activeNode, setActiveNode] = useState<NeuralSpecNode>(NEURAL_SPEC_NODES[0]);
  const [webglFailed, setWebglFailed] = useState(false);

  const activeHexRef = useRef<number>(NEURAL_SPEC_NODES[0].hex);
  const pulseImpulseRef = useRef<number>(0);

  useEffect(() => {
    activeHexRef.current = activeNode.hex;
    pulseImpulseRef.current = 1.0;
  }, [activeNode]);

  useEffect(() => {
    if (webglFailed) return;
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = Math.max(container.clientWidth, 260);
    const height = Math.max(container.clientHeight, 220);

    const isLight = theme === 'light';
    const isCyber = theme === 'cyber';

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(isLight ? 0xeaf4ff : isCyber ? 0x030712 : 0x07111f, 0.055);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 60);
    camera.position.set(0, 0.4, 5.1);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isLight ? 1.05 : 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.autoRotate = !prefersReducedMotion && !isSoftwareGl;
    controls.autoRotateSpeed = 1.2;

    const hemi = new THREE.HemisphereLight(
      isLight ? 0x0891b2 : 0x00e5ff,
      isLight ? 0xdbeafe : 0x1e1b4b,
      isLight ? 1.55 : 1.1
    );
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, isLight ? 2.1 : 1.8);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const accentPoint = new THREE.PointLight(isLight ? 0x0284c7 : 0x00f0ff, isLight ? 3.5 : 5.5, 16);
    accentPoint.position.set(-2.5, 1.6, 2.8);
    scene.add(accentPoint);

    const purplePoint = new THREE.PointLight(
      isLight ? 0x6366f1 : isCyber ? 0xec37ff : 0x818cf8,
      isLight ? 3.0 : 4.6,
      16
    );
    purplePoint.position.set(2.5, -1.6, -2.0);
    scene.add(purplePoint);

    const disposables: Array<{ dispose: () => void }> = [envTex];
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // 1. Inner Quantum Kernel
    const kernelGeo = new THREE.OctahedronGeometry(0.66, 1);
    const kernelMat = new THREE.MeshStandardMaterial({
      color: isLight ? 0x0f172a : 0x0b1530,
      emissive: activeHexRef.current,
      emissiveIntensity: isLight ? 0.55 : 0.95,
      metalness: isLight ? 0.55 : 0.78,
      roughness: isLight ? 0.28 : 0.18,
    });
    const kernelMesh = new THREE.Mesh(kernelGeo, kernelMat);
    coreGroup.add(kernelMesh);
    disposables.push(kernelGeo, kernelMat);

    // 2. Geodesic Neural Cage (Wireframe Edges)
    const cageGeo = new THREE.IcosahedronGeometry(1.18, 1);
    const cageEdges = new THREE.EdgesGeometry(cageGeo, 1);
    const cageMat = new THREE.LineBasicMaterial({
      color: isLight ? 0x0891b2 : 0x00f0ff,
      transparent: true,
      opacity: isLight ? 0.62 : 0.58,
    });
    const cageLines = new THREE.LineSegments(cageEdges, cageMat);
    coreGroup.add(cageLines);
    disposables.push(cageGeo, cageEdges, cageMat);

    // 3. Three Tilted Gyro Rings
    const ring1Color = isLight ? 0x0891b2 : 0x00f0ff;
    const ring2Color = isLight ? 0x4f46e5 : isCyber ? 0xec37ff : 0x818cf8;
    const ring3Color = isLight ? 0x059669 : 0x10b981;

    const ring1Geo = new THREE.TorusGeometry(1.52, 0.022, 12, 72);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: ring1Color,
      emissive: ring1Color,
      emissiveIntensity: isLight ? 0.35 : 0.9,
      metalness: 0.35,
      roughness: 0.3,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    ring1.rotation.y = Math.PI / 7;

    const ring2Geo = new THREE.TorusGeometry(1.74, 0.018, 12, 72);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: ring2Color,
      emissive: ring2Color,
      emissiveIntensity: isLight ? 0.38 : 0.95,
      metalness: 0.35,
      roughness: 0.3,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI / 3.4;
    ring2.rotation.z = Math.PI / 4;

    const ring3Geo = new THREE.TorusGeometry(1.94, 0.014, 10, 72);
    const ring3Mat = new THREE.MeshStandardMaterial({
      color: ring3Color,
      emissive: ring3Color,
      emissiveIntensity: isLight ? 0.35 : 0.85,
      metalness: 0.3,
      roughness: 0.35,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.y = Math.PI / 2.4;
    ring3.rotation.z = -Math.PI / 5;

    coreGroup.add(ring1, ring2, ring3);
    disposables.push(ring1Geo, ring1Mat, ring2Geo, ring2Mat, ring3Geo, ring3Mat);

    // 4. Instanced Neural Vertex Nodes
    const nodeGeo = new THREE.SphereGeometry(0.055, 12, 12);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x00f0ff,
      emissiveIntensity: 1.2,
      metalness: 0.2,
      roughness: 0.3,
    });
    const posAttr = cageGeo.attributes.position;
    const uniqueVerts: THREE.Vector3[] = [];
    for (let i = 0; i < posAttr.count; i += 1) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);
      if (
        !uniqueVerts.some(
          (v) => Math.abs(v.x - vx) < 0.01 && Math.abs(v.y - vy) < 0.01 && Math.abs(v.z - vz) < 0.01
        )
      ) {
        uniqueVerts.push(new THREE.Vector3(vx, vy, vz));
      }
    }
    const instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, uniqueVerts.length);
    const dummy = new THREE.Object3D();
    uniqueVerts.forEach((v, idx) => {
      dummy.position.copy(v);
      dummy.scale.setScalar(idx % 3 === 0 ? 1.25 : 0.85);
      dummy.updateMatrix();
      instancedNodes.setMatrixAt(idx, dummy.matrix);
    });
    instancedNodes.instanceMatrix.needsUpdate = true;
    instancedNodes.computeBoundingSphere();
    coreGroup.add(instancedNodes);
    disposables.push(nodeGeo, nodeMat);

    // 5. Orbiting Neuro-Particle Cloud
    const particleCount = 140;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const palette = isLight
      ? [new THREE.Color(0x0891b2), new THREE.Color(0x4f46e5), new THREE.Color(0x059669)]
      : isCyber
        ? [new THREE.Color(0x00f0ff), new THREE.Color(0xec37ff), new THREE.Color(0x10b981)]
        : [new THREE.Color(0x00cfff), new THREE.Color(0x818cf8), new THREE.Color(0x34d399)];
    for (let i = 0; i < particleCount; i += 1) {
      const r = 1.6 + Math.random() * 1.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pPositions[i * 3 + 2] = r * Math.cos(phi);
      const col = palette[i % palette.length];
      pColors[i * 3] = col.r;
      pColors[i * 3 + 1] = col.g;
      pColors[i * 3 + 2] = col.b;
    }
    const cloudGeo = new THREE.BufferGeometry();
    cloudGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    cloudGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
    const cloudMat = new THREE.PointsMaterial({
      size: 0.055,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
    });
    const cloudPoints = new THREE.Points(cloudGeo, cloudMat);
    coreGroup.add(cloudPoints);
    disposables.push(cloudGeo, cloudMat);

    let disposed = false;
    let frameId = 0;
    const clock = new THREE.Clock();

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      _targetColor.setHex(activeHexRef.current);
      kernelMat.emissive.lerp(_targetColor, 0.08);
      cageMat.color.lerp(_targetColor, 0.08);
      nodeMat.emissive.lerp(_targetColor, 0.08);
      accentPoint.color.lerp(_targetColor, 0.08);

      pulseImpulseRef.current = Math.max(0, pulseImpulseRef.current - delta * 1.8);
      const scalePulse = 1 + Math.sin(elapsed * 2.2) * 0.04 + pulseImpulseRef.current * 0.12;
      kernelMesh.scale.setScalar(scalePulse);

      if (!prefersReducedMotion) {
        const boost = 1 + pulseImpulseRef.current * 2.4;
        kernelMesh.rotation.y += delta * 0.55 * boost;
        kernelMesh.rotation.x += delta * 0.28 * boost;
        cageLines.rotation.y -= delta * 0.22 * boost;
        instancedNodes.rotation.y = cageLines.rotation.y;
        ring1.rotation.z += delta * 0.48 * boost;
        ring2.rotation.y -= delta * 0.4 * boost;
        ring3.rotation.x += delta * 0.35 * boost;
        cloudPoints.rotation.y += delta * 0.14;
      }

      controls.update();
      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else if (isSoftwareGl) {
      frameId = window.setTimeout(tick, 16);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    const resizeObserver = new ResizeObserver(() => {
      if (disposed) return;
      const w = Math.max(container.clientWidth, 260);
      const h = Math.max(container.clientHeight, 220);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (prefersReducedMotion) renderer.render(scene, camera);
    });
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      for (const d of disposables) d.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglFailed, theme]);

  if (webglFailed) {
    return <HolographicNeuralCore />;
  }

  return (
    <div className="w-full">
      {/* Unobstructed 3D WebGL Neural Core Viewport synced to Active Theme */}
      <div
        className={`hud-reticle relative overflow-hidden rounded-xl border border-[var(--border-strong)] transition-colors duration-300 ${
          theme === 'light'
            ? 'bg-gradient-to-br from-[#F0F7FF] via-[#E4F0FF] to-[#E6ECFF]'
            : theme === 'cyber'
              ? 'bg-gradient-to-br from-[#02040D] via-[#070B22] to-[#120623]'
              : 'bg-[#050a18]'
        }`}
      >
        <div
          className={`flex items-center justify-between border-b px-3 py-1.5 font-mono text-[10px] ${
            theme === 'light'
              ? 'border-sky-300/60 bg-white/75 text-slate-700'
              : 'border-cyan-500/20 bg-slate-950/85 text-slate-300'
          }`}
        >
          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--metric-accent)]">
            <Cpu className="h-3 w-3" />
            <span>Interactive 3D Architecture Core</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <Rotate3d className="h-3 w-3 text-[var(--accent)]" />
            <span>Drag to Orbit</span>
          </span>
        </div>

        <div
          ref={mountRef}
          className="h-[200px] sm:h-[220px] w-full cursor-grab active:cursor-grabbing"
        />
      </div>

      {/* Compact Bottom Control Dock */}
      <div className="mt-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-3">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {NEURAL_SPEC_NODES.map((node) => {
            const selected = activeNode.id === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveNode(node)}
                className={`rounded-lg border px-2 py-1.5 font-mono text-[10px] font-bold transition-all ${
                  selected
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)] shadow-sm'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]'
                }`}
              >
                {node.label}
              </button>
            );
          })}
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2">
          <div className="min-w-0">
            <p className="font-mono text-[10px] font-bold text-[var(--accent)]">
              {activeNode.short} · {activeNode.metric}
            </p>
            <p className="mt-0.5 truncate text-[11px] text-[var(--text-secondary)]">
              {activeNode.detail}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
