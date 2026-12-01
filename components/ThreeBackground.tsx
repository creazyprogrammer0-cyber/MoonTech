'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Pre-allocated math helpers at module scope for zero GC inside render loop
const _targetPointer = new THREE.Vector2(0, 0);
const _currentPointer = new THREE.Vector2(0, 0);

export default function ThreeBackground({
  variant = 'light',
}: {
  variant?: 'light' | 'dark';
}) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Software WebGL detection per Three.js skill guidelines
    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = variant === 'dark' ? 1.2 : 1.1;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.setSize(width, height);
    renderer.domElement.className =
      variant === 'dark' ? 'dark-hero__gl' : 'hero__bg';
    renderer.domElement.style.opacity = '1';

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Studio environment reflection via RoomEnvironment + PMREMGenerator
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 11);

    // 2. Fluid Silk Aurora Backdrop Plane (ShaderMaterial)
    const bgUniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uIsDark: { value: variant === 'dark' ? 1.0 : 0.0 },
    };

    const bgGeo = new THREE.PlaneGeometry(34, 22, 32, 32);
    const bgMat = new THREE.ShaderMaterial({
      uniforms: bgUniforms,
      depthWrite: false,
      vertexShader: `
        varying vec2 vUv;
        uniform float uTime;
        void main() {
          vUv = uv;
          vec3 pos = position;
          pos.z += sin(pos.x * 0.35 + uTime * 0.6) * 0.25 + cos(pos.y * 0.4 + uTime * 0.5) * 0.25;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform float uTime;
        uniform vec2 uPointer;
        uniform float uIsDark;

        void main() {
          vec2 uv = vUv;
          vec2 p = uv - 0.5 - uPointer * 0.08;

          float wave1 = sin(p.x * 3.8 + uTime * 0.55) * cos(p.y * 3.2 - uTime * 0.45);
          float wave2 = cos(p.x * 5.2 - uTime * 0.4 + wave1) * sin(p.y * 4.5 + uTime * 0.5);
          float radial = length(p * vec2(1.35, 1.0));

          if (uIsDark > 0.5) {
            // Deep obsidian navy & royal cobalt with MoonTech signal orange glow
            vec3 baseDark = vec3(0.031, 0.055, 0.11);   // #080E1C
            vec3 navyGlow = vec3(0.075, 0.165, 0.345);  // #132A58
            vec3 orangeAccent = vec3(0.992, 0.337, 0.0); // #FD5600
            vec3 col = mix(baseDark, navyGlow, smoothstep(0.78, 0.0, radial + wave1 * 0.14));
            col = mix(col, orangeAccent, smoothstep(0.55, -0.2, length(p - vec2(0.22, 0.05)) + wave2 * 0.16) * 0.34);
            gl_FragColor = vec4(col, 1.0);
          } else {
            // Crisp architectural slate-ivory with soft cobalt & warm amber-orange focal aura shifted away from left text
            vec3 baseLight = vec3(0.957, 0.969, 0.984); // #F4F7FB
            vec3 softBlue = vec3(0.886, 0.925, 0.976);  // #E2ECF9
            vec3 warmAmber = vec3(0.992, 0.64, 0.28);   // Soft MoonTech amber
            vec3 warmCoral = vec3(0.992, 0.337, 0.0);   // MoonTech signal orange

            vec2 centerAura = uv - vec2(0.56, 0.52) - uPointer * 0.05;
            float distAura = length(centerAura * vec2(1.15, 1.55));

            vec3 col = mix(baseLight, softBlue, smoothstep(0.0, 0.95, uv.x * 0.75 + uv.y * 0.25 + wave1 * 0.1));
            float auraMask = smoothstep(0.48, 0.02, distAura + wave2 * 0.07);
            vec3 auraColor = mix(warmAmber, warmCoral, smoothstep(-0.4, 0.6, wave1));
            col = mix(col, auraColor, auraMask * 0.24);

            gl_FragColor = vec4(col, 1.0);
          }
        }
      `,
    });
    const bgPlane = new THREE.Mesh(bgGeo, bgMat);
    bgPlane.position.z = -4.5;
    scene.add(bgPlane);

    // 3. Balanced 3-Point Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xf4f7fb, 0x1e293b, 1.25);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.3);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xfd5600, 1.75);
    rimLight.position.set(-6, -4, 4);
    scene.add(rimLight);

    // 4. Composite 6-Part Procedural 3D Architectural Orbital Gyroscope (THREE.Group)
    // Positioned in the center-right visual window (x=0.85 on light hero, x=2.4 on dark hero)
    // so it never collides with left-aligned hero typography
    const heroGroup = new THREE.Group();
    heroGroup.position.set(variant === 'dark' ? 2.4 : 0.85, 0.12, -0.35);
    scene.add(heroGroup);

    // Materials with varied roughness & metalness (>= 0.25 difference) and cohesive architectural tones
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: variant === 'dark' ? 0x1e3a8a : 0x1e293b,
      metalness: 0.88,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
    });

    const ringOuterMat = new THREE.MeshStandardMaterial({
      color: 0xfd5600,
      metalness: 0.62,
      roughness: 0.42,
    });

    const ringInnerMat = new THREE.MeshPhysicalMaterial({
      color: variant === 'dark' ? 0x93c5fd : 0x475569,
      metalness: 0.85,
      roughness: 0.18,
      transmission: isSoftwareGl ? 0 : 0.68,
      transparent: true,
      opacity: isSoftwareGl ? 0.55 : 0.9,
      ior: 1.5,
      thickness: 0.8,
    });

    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xff6b1a,
      metalness: 0.4,
      roughness: 0.55,
    });

    // Part 1: Primary silhouette — faceted icosahedron core
    const coreGeo = new THREE.IcosahedronGeometry(0.95, 1);
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    heroGroup.add(coreMesh);

    // Part 2: Secondary read — precision outer gimbal ring
    const outerRingGeo = new THREE.TorusGeometry(1.75, 0.045, 20, 96);
    const outerRingMesh = new THREE.Mesh(outerRingGeo, ringOuterMat);
    outerRingMesh.rotation.x = Math.PI * 0.28;
    heroGroup.add(outerRingMesh);

    // Part 3: Secondary read — tilted inner glass/metallic orbital ring
    const innerRingGeo = new THREE.TorusGeometry(1.38, 0.06, 20, 84);
    const innerRingMesh = new THREE.Mesh(innerRingGeo, ringInnerMat);
    innerRingMesh.rotation.y = Math.PI * 0.35;
    heroGroup.add(innerRingMesh);

    // Part 4: Secondary read — equatorial meridian halo
    const haloGeo = new THREE.TorusGeometry(2.15, 0.022, 16, 100);
    const haloMesh = new THREE.Mesh(haloGeo, coreMat);
    haloMesh.rotation.set(Math.PI * 0.45, Math.PI * 0.12, 0);
    heroGroup.add(haloMesh);

    // Part 5 & 6: Accent details — InstancedMesh satellite nodes orbiting the rings
    const satCount = 24;
    const satGeo = new THREE.OctahedronGeometry(0.085, 0);
    const satInstanced = new THREE.InstancedMesh(satGeo, nodeMat, satCount);
    const dummy = new THREE.Object3D();
    const colorTmp = new THREE.Color();

    for (let i = 0; i < satCount; i++) {
      const angle = (i / satCount) * Math.PI * 2;
      const radius = 2.15 + (i % 3) * 0.38;
      const yOffset = Math.sin(angle * 3) * 0.65;
      dummy.position.set(
        Math.cos(angle) * radius,
        yOffset,
        Math.sin(angle) * radius
      );
      const scale = 0.85 + (i % 4) * 0.12;
      dummy.scale.setScalar(scale);
      dummy.rotation.set(angle, angle * 0.5, 0);
      dummy.updateMatrix();
      satInstanced.setMatrixAt(i, dummy.matrix);

      colorTmp.setHSL(0.06 + (i % 5) * 0.015, 0.92, 0.54);
      satInstanced.setColorAt(i, colorTmp);
    }
    satInstanced.instanceMatrix.needsUpdate = true;
    if (satInstanced.instanceColor) satInstanced.instanceColor.needsUpdate = true;
    satInstanced.computeBoundingSphere();
    heroGroup.add(satInstanced);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer interaction listener
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      _targetPointer.set(nx, ny);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize, { passive: true });

    // Software WebGL fence-synced pacing per Three.js skill
    let frameId = 0;
    let isDisposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (isDisposed) return;
      const dt = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      // Exponential damping for pointer tracking
      _currentPointer.x = THREE.MathUtils.damp(
        _currentPointer.x,
        _targetPointer.x,
        4.5,
        dt
      );
      _currentPointer.y = THREE.MathUtils.damp(
        _currentPointer.y,
        _targetPointer.y,
        4.5,
        dt
      );

      bgUniforms.uTime.value = elapsed;
      bgUniforms.uPointer.value.copy(_currentPointer);

      // Smooth orbital kinematics
      coreMesh.rotation.y = elapsed * 0.28 + _currentPointer.x * 0.35;
      coreMesh.rotation.x = elapsed * 0.18 - _currentPointer.y * 0.25;

      outerRingMesh.rotation.z = elapsed * 0.32;
      outerRingMesh.rotation.y = Math.sin(elapsed * 0.4) * 0.35;

      innerRingMesh.rotation.x = -elapsed * 0.42;
      innerRingMesh.rotation.z = Math.cos(elapsed * 0.35) * 0.4;

      haloMesh.rotation.z = -elapsed * 0.18;
      satInstanced.rotation.y = elapsed * 0.15;

      heroGroup.rotation.y = _currentPointer.x * 0.28;
      heroGroup.rotation.x = -_currentPointer.y * 0.22;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);

      bgGeo.dispose();
      bgMat.dispose();
      coreGeo.dispose();
      outerRingGeo.dispose();
      innerRingGeo.dispose();
      haloGeo.dispose();
      satGeo.dispose();
      coreMat.dispose();
      ringOuterMat.dispose();
      ringInnerMat.dispose();
      nodeMat.dispose();
      envRT.dispose();
      renderer.dispose();
    };
  }, [variant]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: variant === 'dark' ? -1 : 0,
      }}
    />
  );
}
