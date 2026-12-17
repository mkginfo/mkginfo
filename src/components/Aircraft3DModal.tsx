import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { X } from 'lucide-react';

interface Aircraft3DModalProps {
  isOpen: boolean;
  onClose: () => void;
}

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
    const height = Math.max(container.clientHeight, 320);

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
    controls.minDistance = 3.5;
    controls.maxDistance = 12;

    const hemi = new THREE.HemisphereLight(0x00f0ff, 0x0f172a, 1.0);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(6, 8, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x00ff9d, 4.0, 20);
    rimLight.position.set(-5, 2, -4);
    scene.add(rimLight);

    // Composite 8-part procedural 3D aircraft model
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

    // 1. Fuselage cylinder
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

    // 4 & 5. Twin under-wing turbine nacelles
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

    // 8. Diagnostic hangar grid beneath aircraft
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
      aircraftGroup.rotation.y += delta * 0.35;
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
      const h = Math.max(container.clientHeight, 320);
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
        className="theme-card hud-reticle w-full max-w-4xl overflow-hidden rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3 sm:px-6 sm:py-4">
          <div>
            <p className="font-mono text-xs font-semibold text-[var(--metric-accent)]">
              Three.js WebGL Aircraft Telemetry Demo
            </p>
            <h3
              id="aviation-3d-title"
              className="text-sm font-bold text-[var(--text-primary)] sm:text-base"
            >
              Aviation Maintenance Platform — 3D Structural Preview
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close 3D aircraft preview"
            className="ml-2 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)] sm:h-10 sm:w-10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div ref={mountRef} className="h-[280px] sm:h-[420px] max-h-[55vh] w-full bg-[#05050A]" />

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] px-4 py-2.5 sm:px-6 sm:py-3 font-mono text-[11px] sm:text-xs text-[var(--text-muted)]">
          <span>Drag to rotate · Scroll to zoom</span>
          <span className="font-semibold text-[var(--metric-accent)]">
            Interactive 3D Hangar Inspection
          </span>
        </div>
      </div>
    </div>
  );
};
