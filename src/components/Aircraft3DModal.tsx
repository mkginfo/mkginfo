import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Activity, ChevronDown, ChevronUp, Compass, Pause, Play, Radar, X } from 'lucide-react';

interface Aircraft3DModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface HotspotInfo {
  id: string;
  label: string;
  subsystem: string;
  pos: [number, number, number];
  cameraOffset: [number, number, number];
  color: number;
  metrics: Array<{ name: string; value: string }>;
  note: string;
}

const AIRCRAFT_HOTSPOTS: HotspotInfo[] = [
  {
    id: 'avionics',
    label: 'Nose Avionics',
    subsystem: 'Weather Radar & Sensor Array',
    pos: [0, 0.25, 2.35],
    cameraOffset: [2.6, 1.3, 4.9],
    color: 0x00f0ff,
    metrics: [
      { name: 'Bus Sync', value: 'ARINC 429 OK' },
      { name: 'Thermal', value: '34.2 °C' },
      { name: 'WebSocket', value: '18 ms latency' },
    ],
    note: 'Live tablet inspection pulls sensor status snapshots directly onto a selectable WebGL mesh for hangar sign-off.',
  },
  {
    id: 'fuselage',
    label: 'Fuselage Core',
    subsystem: 'Structural Airframe Mesh',
    pos: [0, 0.45, 0.2],
    cameraOffset: [4.8, 2.3, 3.8],
    color: 0x818cf8,
    metrics: [
      { name: 'Zone Check', value: '42 / 42 Clear' },
      { name: 'Frame Mode', value: 'Edges + PBR' },
      { name: 'Offline Pack', value: 'Encrypted JSON' },
    ],
    note: 'Modular procedural geometry keeps bundle weight tiny so maintenance tablets stay responsive even in offline hangars.',
  },
  {
    id: 'engines',
    label: 'Twin Turbines',
    subsystem: 'Propulsion Telemetry Nacelles',
    pos: [1.05, -0.1, 0.15],
    cameraOffset: [4.1, 0.8, 3.3],
    color: 0x00ff9d,
    metrics: [
      { name: 'EGT Delta', value: 'Nominal' },
      { name: 'Vibration', value: '0.18 IPS' },
      { name: 'Oil Pressure', value: '62 PSI' },
    ],
    note: 'Simulated diagnostic beacons highlight nacelle zones requiring scheduled borescope checks during turnaround.',
  },
  {
    id: 'wings',
    label: 'Swept Wing',
    subsystem: 'Flap & Aileron Actuators',
    pos: [-1.75, 0.08, -0.25],
    cameraOffset: [-4.6, 2.0, 2.7],
    color: 0x38bdf8,
    metrics: [
      { name: 'Hydraulic', value: '3000 PSI' },
      { name: 'Actuator', value: 'Calibrated' },
      { name: 'Last Export', value: 'PDF / Checksum' },
    ],
    note: 'Supports smooth touch OrbitControls and camera focus presets for gloved tablet usage on the apron.',
  },
  {
    id: 'tail',
    label: 'Vertical Stabilizer',
    subsystem: 'Rudder & Empennage Assembly',
    pos: [0, 0.95, -1.35],
    cameraOffset: [3.2, 2.2, -4.6],
    color: 0xec37ff,
    metrics: [
      { name: 'Trim Sensor', value: 'Locked 0.0°' },
      { name: 'Beacon Link', value: 'Active' },
      { name: 'Sign-off', value: 'Pending QA' },
    ],
    note: 'Demonstrates multi-axis camera orbit and non-blocking WebGL teardown preventing memory leaks across views.',
  },
];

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

export const Aircraft3DModal: React.FC<Aircraft3DModalProps> = ({ isOpen, onClose }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const targetCameraRef = useRef<THREE.Vector3 | null>(null);
  const autoRotateRef = useRef<boolean>(true);
  const activeHotspotIdRef = useRef<string>('avionics');

  const [selectedHotspotId, setSelectedHotspotId] = useState<string>('avionics');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(true);

  const activeHotspot =
    AIRCRAFT_HOTSPOTS.find((h) => h.id === selectedHotspotId) ?? AIRCRAFT_HOTSPOTS[0];

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    activeHotspotIdRef.current = selectedHotspotId;
    const match = AIRCRAFT_HOTSPOTS.find((h) => h.id === selectedHotspotId);
    if (match) {
      targetCameraRef.current = new THREE.Vector3(...match.cameraOffset);
    }
  }, [selectedHotspotId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 260);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x05050a);
    scene.fog = new THREE.FogExp2(0x05050a, 0.045);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(5.2, 2.8, 5.8);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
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
    controls.minDistance = 3.0;
    controls.maxDistance = 12;

    const cancelLerp = () => {
      targetCameraRef.current = null;
    };
    controls.addEventListener('start', cancelLerp);

    const hemi = new THREE.HemisphereLight(0x00f0ff, 0x0f172a, 1.0);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(6, 8, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x00ff9d, 4.0, 20);
    rimLight.position.set(-5, 2, -4);
    scene.add(rimLight);

    const aircraftGroup = new THREE.Group();
    const disposables: Array<{ dispose: () => void }> = [envTex];

    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.25,
      metalness: 0.85,
      roughness: 0.22,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.75,
      metalness: 0.4,
      roughness: 0.35,
    });
    const emeraldMat = new THREE.MeshStandardMaterial({
      color: 0x00ff9d,
      emissive: 0x00ff9d,
      emissiveIntensity: 0.9,
      metalness: 0.3,
      roughness: 0.45,
    });
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.45,
    });
    disposables.push(bodyMat, accentMat, emeraldMat, wireMat);

    // 1. Fuselage
    const fuselageGeo = new THREE.CylinderGeometry(0.32, 0.3, 3.6, 20);
    fuselageGeo.rotateX(Math.PI / 2);
    const fuselage = new THREE.Mesh(fuselageGeo, bodyMat);
    const fuselageEdges = new THREE.EdgesGeometry(fuselageGeo, 15);
    fuselage.add(new THREE.LineSegments(fuselageEdges, wireMat));
    aircraftGroup.add(fuselage);
    disposables.push(fuselageGeo, fuselageEdges);

    // 2. Nose cone
    const noseGeo = new THREE.ConeGeometry(0.32, 0.95, 20);
    noseGeo.rotateX(Math.PI / 2);
    const nose = new THREE.Mesh(noseGeo, accentMat);
    nose.position.z = 2.25;
    aircraftGroup.add(nose);
    disposables.push(noseGeo);

    // 3. Swept main wings
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0.4);
    wingShape.lineTo(2.4, -0.65);
    wingShape.lineTo(2.4, -0.95);
    wingShape.lineTo(0, -0.45);
    wingShape.closePath();

    const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    });
    wingGeo.rotateX(Math.PI / 2);

    const rightWing = new THREE.Mesh(wingGeo, bodyMat);
    rightWing.position.set(0.15, -0.05, 0.25);
    const leftWing = rightWing.clone();
    leftWing.scale.x = -1;
    leftWing.position.x = -0.15;
    aircraftGroup.add(rightWing, leftWing);
    disposables.push(wingGeo);

    // 4 & 5. Twin turbines
    const engineGeo = new THREE.CylinderGeometry(0.16, 0.14, 0.72, 16);
    engineGeo.rotateX(Math.PI / 2);
    const engL = new THREE.Mesh(engineGeo, emeraldMat);
    engL.position.set(-1.05, -0.22, 0.15);
    const engR = new THREE.Mesh(engineGeo, emeraldMat);
    engR.position.set(1.05, -0.22, 0.15);
    aircraftGroup.add(engL, engR);
    disposables.push(engineGeo);

    // 6. Vertical tail stabilizer
    const tailShape = new THREE.Shape();
    tailShape.moveTo(0, 0);
    tailShape.lineTo(0, 0.95);
    tailShape.lineTo(-0.55, 0.95);
    tailShape.lineTo(-0.85, 0);
    tailShape.closePath();
    const tailGeo = new THREE.ExtrudeGeometry(tailShape, { depth: 0.04, bevelEnabled: false });
    tailGeo.rotateY(Math.PI / 2);
    const vTail = new THREE.Mesh(tailGeo, accentMat);
    vTail.position.set(-0.02, 0.2, -1.2);
    aircraftGroup.add(vTail);
    disposables.push(tailGeo);

    // 7. Horizontal tail planes
    const hTailGeo = new THREE.BoxGeometry(1.45, 0.04, 0.38);
    const hTail = new THREE.Mesh(hTailGeo, bodyMat);
    hTail.position.set(0, 0.05, -1.55);
    aircraftGroup.add(hTail);
    disposables.push(hTailGeo);

    // 8. Interactive Hotspot Telemetry Beacons
    const beaconGeo = new THREE.SphereGeometry(0.11, 14, 14);
    const ringGeo = new THREE.RingGeometry(0.16, 0.22, 24);
    disposables.push(beaconGeo, ringGeo);
    const beaconMeshes: Array<{ id: string; sphere: THREE.Mesh; ring: THREE.Mesh }> = [];

    for (const spot of AIRCRAFT_HOTSPOTS) {
      const mat = new THREE.MeshBasicMaterial({ color: spot.color });
      const rMat = new THREE.MeshBasicMaterial({
        color: spot.color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.75,
      });
      disposables.push(mat, rMat);
      const sphere = new THREE.Mesh(beaconGeo, mat);
      sphere.position.set(...spot.pos);
      sphere.userData = { hotspotId: spot.id };

      const ring = new THREE.Mesh(ringGeo, rMat);
      ring.position.set(...spot.pos);

      aircraftGroup.add(sphere, ring);
      beaconMeshes.push({ id: spot.id, sphere, ring });
    }

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const onPointerDown = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(beaconMeshes.map((b) => b.sphere));
      if (hits.length > 0) {
        const hitId = String(hits[0].object.userData?.hotspotId || '');
        if (hitId) {
          setSelectedHotspotId(hitId);
          setAutoRotate(false);
          setDrawerOpen(true);
        }
      }
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);

    // 9. Diagnostic hangar grid
    const grid = new THREE.GridHelper(10, 20, 0x00f0ff, 0x1e293b);
    grid.position.y = -1.2;
    scene.add(grid);
    scene.add(aircraftGroup);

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

      if (autoRotateRef.current) {
        aircraftGroup.rotation.y += delta * 0.3;
      } else if (targetCameraRef.current) {
        aircraftGroup.rotation.y *= 0.9;
        camera.position.lerp(targetCameraRef.current, Math.min(delta * 4, 0.25));
        if (camera.position.distanceTo(targetCameraRef.current) < 0.08) {
          targetCameraRef.current = null;
        }
      }

      for (const b of beaconMeshes) {
        const isActive = b.id === activeHotspotIdRef.current;
        const pulse = isActive ? 1.25 + Math.sin(elapsed * 5) * 0.25 : 0.85;
        b.sphere.scale.setScalar(isActive ? 1.25 : 0.85);
        b.ring.scale.setScalar(pulse);
        b.ring.lookAt(camera.position);
      }

      controls.update();
      renderer.render(scene, camera);
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };

    if (isSoftwareGl) frameId = window.setTimeout(tick, 16);
    else frameId = requestAnimationFrame(tick);

    const resizeObserver = new ResizeObserver(() => {
      if (disposed) return;
      const w = Math.max(container.clientWidth, 320);
      const h = Math.max(container.clientHeight, 260);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', cancelLerp);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      controls.dispose();
      for (const d of disposables) d.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 sm:p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="aviation-3d-title"
      onClick={onClose}
    >
      <div
        className="theme-card hud-reticle flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-4 py-3 sm:px-6 sm:py-3.5">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--metric-accent)]">
              <Radar className="h-3.5 w-3.5" />
              <span>Three.js WebGL Telemetry &amp; Hotspots (Simulated Demo)</span>
            </p>
            <h3
              id="aviation-3d-title"
              className="truncate text-sm font-bold text-[var(--text-primary)] sm:text-base"
            >
              Aviation Maintenance Platform — Interactive 3D Inspection
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setAutoRotate((prev) => !prev)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2.5 font-mono text-[11px] font-medium text-[var(--text-primary)] hover:border-[var(--accent)]"
            >
              {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{autoRotate ? 'Pause Orbit' : 'Auto Orbit'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close 3D aircraft preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Subsystem Hotspot Selector Strip */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/70 px-4 py-2 font-mono text-[11px] sm:px-6">
          <span className="mr-1 inline-flex items-center gap-1 text-[var(--text-muted)]">
            <Compass className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>Hotspots:</span>
          </span>
          {AIRCRAFT_HOTSPOTS.map((spot) => {
            const active = spot.id === activeHotspot.id;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => {
                  setSelectedHotspotId(spot.id);
                  setAutoRotate(false);
                  setDrawerOpen(true);
                }}
                aria-pressed={active}
                className={`rounded-md border px-2.5 py-1 transition-all whitespace-nowrap ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--accent)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)]'
                }`}
              >
                {spot.label}
              </button>
            );
          })}
        </div>

        <div className="relative flex-1 bg-[#05050A]">
          <div ref={mountRef} className="h-[260px] sm:h-[360px] w-full" />
        </div>

        {/* Expandable Telemetry Inspection Panel */}
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]">
          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="flex w-full items-center justify-between px-4 py-2.5 text-left sm:px-6"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--text-primary)]">
              <Activity className="h-3.5 w-3.5 text-[var(--metric-accent)]" />
              <span>
                {activeHotspot.label} · {activeHotspot.subsystem}
              </span>
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--accent)]">
              <span>{drawerOpen ? 'Hide Telemetry' : 'Expand Telemetry'}</span>
              {drawerOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
            </span>
          </button>

          {drawerOpen && (
            <div className="grid grid-cols-1 gap-3 border-t border-[var(--border-subtle)] px-4 py-3 sm:grid-cols-12 sm:px-6">
              <div className="grid grid-cols-3 gap-2 sm:col-span-6">
                {activeHotspot.metrics.map((metric) => (
                  <div
                    key={metric.name}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-2"
                  >
                    <p className="font-mono text-[9px] text-[var(--text-muted)]">{metric.name}</p>
                    <p className="mt-0.5 font-mono text-[11px] font-bold text-[var(--metric-accent)] tabular-nums">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:col-span-6">
                {activeHotspot.note}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
