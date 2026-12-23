import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  CAMERA_WAYPOINTS,
  createTheaterMaterials,
  createTheaterStageWorld,
  createWoodenMarionette,
  loadCertificateTextures,
  PUPPET_WAYPOINTS,
  updateMarionetteAnimation,
} from "./marionetteBuilder";
import WebGLFallbackStage from "./WebGLFallbackStage";

const LAST_SCENE = PUPPET_WAYPOINTS.length - 1;

function checkWebGLSupport() {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

// Time-of-day atmosphere for each act: morning -> noon -> golden hour -> sunset -> twilight -> night
const ATMOSPHERE = [
  { bg: 0xefe7da, sky: 0xfffaf0, ground: 0xb89f84, hemi: 1.15, key: 0xfff1d9, keyI: 1.55, spot: 6.5, rim: 0.65, fog: 0.042 },
  { bg: 0xece0cb, sky: 0xfff6e6, ground: 0xb89f84, hemi: 1.12, key: 0xfff0d4, keyI: 1.6, spot: 6.5, rim: 0.65, fog: 0.04 },
  { bg: 0xe8d7bb, sky: 0xfff0da, ground: 0xb0957a, hemi: 1.05, key: 0xffe6c0, keyI: 1.55, spot: 6.8, rim: 0.6, fog: 0.038 },
  { bg: 0xe8c193, sky: 0xffdcb0, ground: 0xa7826a, hemi: 0.95, key: 0xffc285, keyI: 1.45, spot: 7.5, rim: 0.7, fog: 0.036 },
  { bg: 0xbd7f69, sky: 0xf0a98a, ground: 0x6e5060, hemi: 0.75, key: 0xff9466, keyI: 1.05, spot: 9.5, rim: 0.85, fog: 0.034 },
  { bg: 0x3c4663, sky: 0x7182aa, ground: 0x2a2a3a, hemi: 0.5, key: 0x8ea3d8, keyI: 0.5, spot: 13, rim: 1.0, fog: 0.03 },
  { bg: 0x141a2a, sky: 0x4d5d88, ground: 0x1a1822, hemi: 0.36, key: 0x7b90c8, keyI: 0.36, spot: 15, rim: 1.05, fog: 0.027 },
].map((a) => ({
  ...a,
  bg: new THREE.Color(a.bg),
  sky: new THREE.Color(a.sky),
  ground: new THREE.Color(a.ground),
  key: new THREE.Color(a.key),
}));

const NIGHT_HILL = new THREE.Color(0x232a40);
const SUN_DAY = new THREE.Color(0xfff0c8);
const SUN_SET = new THREE.Color(0xff7a3c);
const DUST_DAY = new THREE.Color(0xd4a65a);
const DUST_NIGHT = new THREE.Color(0xffd98a);

const smooth = (edge0, edge1, x) => {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};

export default function TheaterCanvas({
  sceneFloatRef,
  activeSceneIndex,
  selectedSkillId,
  onSelectSkill,
  onSelectProject,
  onSelectCertificate,
  onPostboxInteract,
  onReady,
}) {
  const containerRef = useRef(null);
  const [webglSupported, setWebglSupported] = useState(() => checkWebGLSupport());
  const selectedSkillRef = useRef(selectedSkillId);

  useEffect(() => {
    selectedSkillRef.current = selectedSkillId;
  }, [selectedSkillId]);

  useEffect(() => {
    if (!webglSupported) {
      onReady?.();
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      queueMicrotask(() => {
        setWebglSupported(false);
        onReady?.();
      });
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isSmallScreen = Math.min(width, height) < 640;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isSmallScreen ? 1.5 : 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = ATMOSPHERE[0].bg.clone();
    scene.fog = new THREE.FogExp2(ATMOSPHERE[0].bg.getHex(), ATMOSPHERE[0].fog);

    const aspect = width / height;
    let isPortrait = aspect < 0.85;
    const camera = new THREE.PerspectiveCamera(isPortrait ? 54 : 43, aspect, 0.1, 120);
    camera.position.copy(CAMERA_WAYPOINTS[0].pos);

    // Lighting
    const hemiLight = new THREE.HemisphereLight(0xfffaf0, 0xb89f84, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d9, 1.55);
    keyLight.position.set(6, 12, 8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = isSmallScreen ? 512 : 1024;
    keyLight.shadow.mapSize.height = isSmallScreen ? 512 : 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 58;
    const sd = 14;
    keyLight.shadow.camera.left = -sd;
    keyLight.shadow.camera.right = sd;
    keyLight.shadow.camera.top = sd;
    keyLight.shadow.camera.bottom = -sd;
    keyLight.shadow.bias = -0.0006;
    scene.add(keyLight);
    scene.add(keyLight.target);

    const followSpot = new THREE.SpotLight(0xffe6bd, 6.5, 18, Math.PI / 4.2, 0.65, 1.1);
    followSpot.position.set(0, 6.8, 2.2);
    const spotTarget = new THREE.Object3D();
    scene.add(spotTarget);
    followSpot.target = spotTarget;
    scene.add(followSpot);

    const rimLight = new THREE.DirectionalLight(0x88a4bc, 0.65);
    rimLight.position.set(-7, 5, -12);
    scene.add(rimLight);

    // World
    const mats = createTheaterMaterials();
    const { interactiveObjects, animatedProps } = createTheaterStageWorld(scene, mats);
    const puppet = createWoodenMarionette(mats);
    puppet.root.position.copy(PUPPET_WAYPOINTS[0].pos);
    scene.add(puppet.root);
    puppet.stringLines.forEach((line) => scene.add(line));

    // Curves are sampled with getPoint (uniform per waypoint) so scene N lands exactly on waypoint N
    const puppetCurve = new THREE.CatmullRomCurve3(PUPPET_WAYPOINTS.map((w) => w.pos.clone()), false, "catmullrom", 0.35);
    const camPosCurve = new THREE.CatmullRomCurve3(CAMERA_WAYPOINTS.map((w) => w.pos.clone()), false, "catmullrom", 0.4);
    const camLookCurve = new THREE.CatmullRomCurve3(CAMERA_WAYPOINTS.map((w) => w.look.clone()), false, "catmullrom", 0.4);

    // Pointer parallax & raycasting
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(0, 0);
    const smoothMouse = { x: 0, y: 0 };
    let hoveredHit = null;
    let postFlagFlipTime = 0;
    let certTexturesRequested = false;

    const handlePointerMove = (e) => {
      pointer.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);

      if (e.target?.closest?.("button, a, input, textarea, [data-ui-card], [data-modal-root]")) {
        if (hoveredHit) {
          hoveredHit = null;
          document.body.style.cursor = "";
        }
        return;
      }

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveObjects, false);
      if (hits.length > 0) {
        hoveredHit = hits[0].object;
        document.body.style.cursor = "pointer";
      } else if (hoveredHit) {
        hoveredHit = null;
        document.body.style.cursor = "";
      }
    };

    const handleWindowClick = (e) => {
      if (e.target?.closest?.("button, a, input, textarea, [data-ui-card], [data-modal-root]")) return;

      pointer.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveObjects, false);
      if (hits.length === 0) return;

      const { interactiveType, id } = hits[0].object.userData || {};
      if (interactiveType === "skill") onSelectSkill?.(id);
      else if (interactiveType === "project") onSelectProject?.(id);
      else if (interactiveType === "certificate") onSelectCertificate?.(id);
      else if (interactiveType === "postbox") {
        postFlagFlipTime = 1.2;
        onPostboxInteract?.();
      }
    };

    const handleResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const asp = w / h;
      isPortrait = asp < 0.85;
      camera.aspect = asp;
      camera.fov = isPortrait ? 54 : 43;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("click", handleWindowClick);
    window.addEventListener("resize", handleResize);

    // Animation state
    let smoothedFloat = sceneFloatRef.current || 0;
    let walkAmount = 0;
    let lastTime = performance.now();
    const startTime = lastTime;
    let frameId;
    let readySignaled = false;

    const _puppetPos = new THREE.Vector3();
    const _puppetTangent = new THREE.Vector3();
    const _camPos = new THREE.Vector3();
    const _camLook = new THREE.Vector3();
    const _tmpColor = new THREE.Color();
    const _scaleVec = new THREE.Vector3();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = (now - startTime) / 1000;

      // Damp scroll-driven scene float (0 -> LAST_SCENE) and mouse
      const targetFloat = THREE.MathUtils.clamp(sceneFloatRef.current || 0, 0, LAST_SCENE);
      const prevFloat = smoothedFloat;
      smoothedFloat = THREE.MathUtils.lerp(smoothedFloat, targetFloat, 1 - Math.exp(-7.5 * dt));
      const t = smoothedFloat / LAST_SCENE;

      smoothMouse.x = THREE.MathUtils.lerp(smoothMouse.x, pointer.x, 1 - Math.exp(-5 * dt));
      smoothMouse.y = THREE.MathUtils.lerp(smoothMouse.y, pointer.y, 1 - Math.exp(-5 * dt));

      const idxLow = Math.min(LAST_SCENE, Math.floor(smoothedFloat));
      const idxHigh = Math.min(LAST_SCENE, idxLow + 1);
      const frac = smooth(0, 1, smoothedFloat - idxLow);
      const A = ATMOSPHERE[idxLow];
      const B = ATMOSPHERE[idxHigh];

      // ---- Time of day ----
      const nightFactor = smooth(3.8, 6.0, smoothedFloat);
      const lampFactor = smooth(3.3, 4.7, smoothedFloat);

      scene.background.copy(A.bg).lerp(B.bg, frac);
      scene.fog.color.copy(scene.background);
      scene.fog.density = THREE.MathUtils.lerp(A.fog, B.fog, frac);

      hemiLight.color.copy(A.sky).lerp(B.sky, frac);
      hemiLight.groundColor.copy(A.ground).lerp(B.ground, frac);
      hemiLight.intensity = THREE.MathUtils.lerp(A.hemi, B.hemi, frac);
      keyLight.color.copy(A.key).lerp(B.key, frac);
      keyLight.intensity = THREE.MathUtils.lerp(A.keyI, B.keyI, frac);
      followSpot.intensity = THREE.MathUtils.lerp(A.spot, B.spot, frac);
      rimLight.intensity = THREE.MathUtils.lerp(A.rim, B.rim, frac);

      mats.warmGlow.emissiveIntensity = 0.9 + lampFactor * 2.4;
      animatedProps.lanternLights.forEach((l, i) => {
        l.intensity = lampFactor * (5.5 + Math.sin(elapsed * 6 + i * 2.1) * 0.5);
      });
      if (animatedProps.hallLight) animatedProps.hallLight.intensity = lampFactor * 7;
      if (animatedProps.finaleLight) {
        animatedProps.finaleLight.intensity = nightFactor * (6 + Math.sin(elapsed * 3.3) * 0.4);
      }

      // Sun sets behind the paper hills, moon rises, stars twinkle in
      const sunP = smooth(0.8, 4.8, smoothedFloat);
      if (animatedProps.sun) {
        animatedProps.sun.position.y = 8.5 - sunP * 12;
        animatedProps.sun.material.color.copy(SUN_DAY).lerp(SUN_SET, sunP);
      }
      const moonP = smooth(4.4, 6.0, smoothedFloat);
      if (animatedProps.moonDisc) {
        animatedProps.moonDisc.position.y = -4 + moonP * 12;
        animatedProps.moonDisc.material.opacity = moonP;
      }
      if (animatedProps.stars) {
        animatedProps.stars.material.opacity = nightFactor * (0.8 + Math.sin(elapsed * 1.7) * 0.12);
        animatedProps.stars.rotation.y = Math.sin(elapsed * 0.02) * 0.02;
      }
      animatedProps.hillMats.forEach((h) => {
        h.mat.color.copy(h.day).lerp(NIGHT_HILL, nightFactor * 0.85);
      });
      if (animatedProps.dustPoints) {
        const dm = animatedProps.dustPoints.material;
        dm.color.copy(DUST_DAY).lerp(DUST_NIGHT, nightFactor);
        dm.size = 0.075 + nightFactor * 0.05;
        dm.opacity = 0.55 + nightFactor * 0.35;
        animatedProps.dustPoints.rotation.y = Math.sin(elapsed * 0.12) * 0.04;
        animatedProps.dustPoints.position.y = Math.sin(elapsed * 0.6) * 0.08 * nightFactor;
      }
      renderer.toneMappingExposure = 1.04 + nightFactor * 0.06;

      // Lazy-load real certificate scans when approaching Act VI
      if (!certTexturesRequested && smoothedFloat > 3.2) {
        certTexturesRequested = true;
        loadCertificateTextures(animatedProps.certFrames);
      }

      // ---- Marionette ----
      puppetCurve.getPoint(t, _puppetPos);
      const travelSpeed = Math.abs(smoothedFloat - prevFloat) / Math.max(dt, 0.001);
      const targetWalk = THREE.MathUtils.clamp(travelSpeed * 1.05, 0, 1);
      walkAmount = THREE.MathUtils.lerp(walkAmount, targetWalk, 1 - Math.exp(-9 * dt));
      puppet.root.position.copy(_puppetPos);

      puppetCurve.getTangent(t, _puppetTangent);
      const walkHeading =
        smoothedFloat >= prevFloat
          ? Math.atan2(_puppetTangent.x, _puppetTangent.z)
          : Math.atan2(-_puppetTangent.x, -_puppetTangent.z);
      const restingRot = THREE.MathUtils.lerp(PUPPET_WAYPOINTS[idxLow].rotY, PUPPET_WAYPOINTS[idxHigh].rotY, frac);
      const desiredRot = walkAmount > 0.22 ? walkHeading : restingRot;
      const rotDiff = Math.atan2(
        Math.sin(desiredRot - puppet.root.rotation.y),
        Math.cos(desiredRot - puppet.root.rotation.y)
      );
      puppet.root.rotation.y += rotDiff * Math.min(1, dt * 6.5);

      updateMarionetteAnimation(puppet, elapsed, walkAmount, smoothedFloat, smoothMouse.x, smoothMouse.y);

      followSpot.position.set(_puppetPos.x + 1.2, 6.8, _puppetPos.z + 3.2);
      spotTarget.position.set(_puppetPos.x, 1.1, _puppetPos.z);
      keyLight.position.set(6, 12, _puppetPos.z + 8);
      keyLight.target.position.set(0, 0, _puppetPos.z - 2);

      // ---- Camera ----
      camPosCurve.getPoint(t, _camPos);
      camLookCurve.getPoint(t, _camLook);
      if (isPortrait) {
        // Frame puppet & stage props in the upper 45% window above the mobile card
        const portraitDrop = smooth(0.3, 1.0, smoothedFloat) * 0.65;
        const portraitPullBack = smooth(0.3, 1.0, smoothedFloat) * 1.1;
        const centerFocusX = THREE.MathUtils.lerp(_camLook.x, _puppetPos.x * 0.5, 0.55);
        camera.position.set(
          _camPos.x * 0.55 + smoothMouse.x * 0.14,
          _camPos.y + 0.35 + smoothMouse.y * 0.1,
          _camPos.z + portraitPullBack
        );
        camera.lookAt(
          centerFocusX + smoothMouse.x * 0.08,
          _camLook.y - portraitDrop + smoothMouse.y * 0.05,
          _camLook.z
        );
      } else {
        camera.position.set(_camPos.x + smoothMouse.x * 0.28, _camPos.y + smoothMouse.y * 0.16, _camPos.z);
        camera.lookAt(_camLook.x + smoothMouse.x * 0.12, _camLook.y + smoothMouse.y * 0.08, _camLook.z);
      }

      // ---- Props ----
      if (animatedProps.globe) animatedProps.globe.rotation.y = elapsed * 0.45;

      animatedProps.skillArtifacts.forEach((item, i) => {
        const active = selectedSkillRef.current === item.id || hoveredHit?.userData?.id === item.id;
        item.sculpture.rotation.y += dt * (active ? 2.4 : 0.75);
        item.sculpture.rotation.x += dt * 0.35;
        item.halo.rotation.x = Math.PI / 3 + Math.sin(elapsed * 1.5 + i) * 0.35;
        item.halo.rotation.y += dt * 0.9;
        const targetY = item.baseY + Math.sin(elapsed * 2 + i) * 0.06 + (active ? 0.16 : 0);
        item.sculpture.position.y = THREE.MathUtils.lerp(item.sculpture.position.y, targetY, dt * 8);
        item.halo.position.y = item.sculpture.position.y;
        const s = active ? 1.22 : 1.0;
        item.sculpture.scale.lerp(_scaleVec.set(s, s, s), dt * 8);
      });

      animatedProps.projectEmblems.forEach((em, i) => {
        const hovered = hoveredHit?.userData?.id === em.id && hoveredHit?.userData?.interactiveType === "project";
        em.mesh.rotation.y += dt * (hovered ? 2.8 : 0.9);
        em.mesh.position.y = 2.26 + Math.sin(elapsed * 2.2 + i) * 0.06 + (hovered ? 0.12 : 0);
      });

      animatedProps.certFrames.forEach((cf) => {
        const hovered =
          hoveredHit?.userData?.interactiveType === "certificate" && hoveredHit?.userData?.id === cf.id;
        const s = hovered ? 1.12 : 1;
        cf.group.scale.lerp(_scaleVec.set(s, s, s), dt * 10);
        cf.group.position.z = THREE.MathUtils.lerp(cf.group.position.z, cf.baseZ + (hovered ? 0.12 : 0), dt * 10);
      });

      animatedProps.lanterns.forEach((l, i) => {
        l.position.y = 2.02 + Math.sin(elapsed * 2 + i * 1.3) * 0.035;
      });

      if (animatedProps.moon) {
        animatedProps.moon.rotation.y = Math.sin(elapsed * 0.7) * 0.18;
        animatedProps.moon.position.y = 3.15 + Math.sin(elapsed * 1.1) * 0.08;
      }

      if (animatedProps.postFlag) {
        if (postFlagFlipTime > 0) postFlagFlipTime = Math.max(0, postFlagFlipTime - dt);
        const targetFlagRot = postFlagFlipTime > 0 ? 0 : Math.PI / 2.2;
        animatedProps.postFlag.rotation.x = THREE.MathUtils.lerp(animatedProps.postFlag.rotation.x, targetFlagRot, dt * 8);
      }

      void _tmpColor;
      renderer.render(scene, camera);

      if (!readySignaled) {
        readySignaled = true;
        onReady?.();
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      document.body.style.cursor = "";
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("click", handleWindowClick);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
    };
  }, [webglSupported, sceneFloatRef, onSelectSkill, onSelectProject, onSelectCertificate, onPostboxInteract, onReady]);

  if (!webglSupported) {
    return <WebGLFallbackStage activeSceneIndex={activeSceneIndex} />;
  }

  return <div ref={containerRef} className="fixed inset-0 z-0 h-screen w-screen overflow-hidden" aria-hidden="true" />;
}
