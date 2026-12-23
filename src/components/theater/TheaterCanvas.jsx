import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  CAMERA_WAYPOINTS,
  createTheaterMaterials,
  createTheaterStageWorld,
  createWoodenMarionette,
  PUPPET_WAYPOINTS,
  updateMarionetteAnimation,
} from "./marionetteBuilder";
import WebGLFallbackStage from "./WebGLFallbackStage";

function checkWebGLSupport() {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

// Subtle scene atmosphere tint transitions across the 6 acts
const SCENE_BG_COLORS = [
  new THREE.Color(0xefe7da), // 01 Prologue: Warm Parchment Cream
  new THREE.Color(0xeae0d0), // 02 About: Scholar Linen
  new THREE.Color(0xe4e2dc), // 03 Skills: Atelier Muted Mist
  new THREE.Color(0xebe1d2), // 04 Projects: Gallery Warm Sand
  new THREE.Color(0xe5dac9), // 05 Experience: Lantern Amber Dusk
  new THREE.Color(0xdadce0), // 06 Contact: Dreamy Moonlight Slate-Cream
];

export default function TheaterCanvas({
  scrollProgressRef,
  activeSceneIndex,
  selectedSkillId,
  onSelectSkill,
  onSelectProject,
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
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => {
        setWebglSupported(false);
        onReady?.();
      });
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    container.appendChild(renderer.domElement);

    // Scene & Soft Dreamy Theatrical Fog
    const scene = new THREE.Scene();
    scene.background = SCENE_BG_COLORS[0].clone();
    scene.fog = new THREE.FogExp2(0xefe7da, 0.042);

    const aspect = width / height;
    const camera = new THREE.PerspectiveCamera(aspect < 0.85 ? 56 : 43, aspect, 0.1, 90);
    camera.position.copy(CAMERA_WAYPOINTS[0].pos);

    // Soft Theatrical Lighting Setup
    const hemiLight = new THREE.HemisphereLight(0xfffaf0, 0xb89f84, 1.15);
    scene.add(hemiLight);

    // Main Warm Stage Key Light
    const keyLight = new THREE.DirectionalLight(0xfff1d9, 1.55);
    keyLight.position.set(6, 12, 8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 58;
    const sd = 14;
    keyLight.shadow.camera.left = -sd;
    keyLight.shadow.camera.right = sd;
    keyLight.shadow.camera.top = sd;
    keyLight.shadow.camera.bottom = -sd;
    keyLight.shadow.bias = -0.0006;
    scene.add(keyLight);

    // Follow-Spotlight tracking the Marionette
    const followSpot = new THREE.SpotLight(0xffe6bd, 6.5, 18, Math.PI / 4.2, 0.65, 1.1);
    followSpot.position.set(0, 6.8, 2.2);
    const spotTarget = new THREE.Object3D();
    scene.add(spotTarget);
    followSpot.target = spotTarget;
    scene.add(followSpot);

    // Muted Blue Theatrical Rim Light for depth separation
    const rimLight = new THREE.DirectionalLight(0x88a4bc, 0.65);
    rimLight.position.set(-7, 5, -12);
    scene.add(rimLight);

    // Build Materials, Stage World & Wooden Marionette
    const mats = createTheaterMaterials();
    const { interactiveObjects, animatedProps } = createTheaterStageWorld(scene, mats);
    const puppet = createWoodenMarionette(mats);
    puppet.root.position.copy(PUPPET_WAYPOINTS[0].pos);
    scene.add(puppet.root);
    puppet.stringLines.forEach((line) => scene.add(line));

    // Smooth Catmull-Rom Curves for Cinematic Camera & Marionette Path
    const puppetCurve = new THREE.CatmullRomCurve3(
      PUPPET_WAYPOINTS.map((w) => w.pos.clone()),
      false,
      "catmullrom",
      0.35
    );
    const camPosCurve = new THREE.CatmullRomCurve3(
      CAMERA_WAYPOINTS.map((w) => w.pos.clone()),
      false,
      "catmullrom",
      0.4
    );
    const camLookCurve = new THREE.CatmullRomCurve3(
      CAMERA_WAYPOINTS.map((w) => w.look.clone()),
      false,
      "catmullrom",
      0.4
    );

    // Pointer Parallax & Interactive 3D Raycasting
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(0, 0);
    const smoothMouse = { x: 0, y: 0 };
    let hoveredHit = null;
    let postFlagFlipTime = 0;

    const handlePointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointer.set(nx, ny);

      // Skip hover cursor change if over an interactive HTML element
      const targetEl = e.target;
      if (targetEl?.closest?.("button, a, input, textarea, [data-ui-card]")) {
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
      const targetEl = e.target;
      if (targetEl?.closest?.("button, a, input, textarea, [data-ui-card], [data-modal-root]")) {
        return;
      }

      pointer.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1
      );
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveObjects, false);
      if (hits.length === 0) return;

      const { interactiveType, id } = hits[0].object.userData || {};
      if (interactiveType === "skill") {
        onSelectSkill?.(id);
      } else if (interactiveType === "project") {
        onSelectProject?.(id);
      } else if (interactiveType === "postbox") {
        postFlagFlipTime = 1.2;
        onPostboxInteract?.();
      }
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const asp = w / h;
      camera.aspect = asp;
      camera.fov = asp < 0.85 ? 56 : 43;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("click", handleWindowClick);
    window.addEventListener("resize", handleResize);

    // Animation State
    let smoothedProgress = scrollProgressRef.current || 0;
    let walkAmount = 0;
    let lastTime = performance.now();
    const startTime = lastTime;
    let frameId;
    let readySignaled = false;

    const _puppetPos = new THREE.Vector3();
    const _puppetTangent = new THREE.Vector3();
    const _camPos = new THREE.Vector3();
    const _camLook = new THREE.Vector3();
    const _bgColor = new THREE.Color();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = (now - startTime) / 1000;

      // Smoothly damp scroll progress & mouse parallax
      const targetProgress = THREE.MathUtils.clamp(scrollProgressRef.current || 0, 0, 1);
      const prevProgress = smoothedProgress;
      smoothedProgress = THREE.MathUtils.lerp(
        smoothedProgress,
        targetProgress,
        1 - Math.exp(-7.5 * dt)
      );

      smoothMouse.x = THREE.MathUtils.lerp(smoothMouse.x, pointer.x, 1 - Math.exp(-5 * dt));
      smoothMouse.y = THREE.MathUtils.lerp(smoothMouse.y, pointer.y, 1 - Math.exp(-5 * dt));

      // Compute scene float (0.0 -> 5.0 across 6 scenes)
      const sceneFloat = smoothedProgress * 5;
      const idxLow = Math.min(5, Math.floor(sceneFloat));
      const idxHigh = Math.min(5, idxLow + 1);
      const sceneFrac = sceneFloat - idxLow;

      // Smooth background & fog atmosphere shift
      _bgColor.copy(SCENE_BG_COLORS[idxLow]).lerp(SCENE_BG_COLORS[idxHigh], sceneFrac);
      scene.background.copy(_bgColor);
      scene.fog.color.copy(_bgColor);

      // Marionette Position & Walk Velocity along Stage Curve
      puppetCurve.getPointAt(smoothedProgress, _puppetPos);
      const travelSpeed = Math.abs(smoothedProgress - prevProgress) / Math.max(dt, 0.001);
      const targetWalk = THREE.MathUtils.clamp(travelSpeed * 5.2, 0, 1);
      walkAmount = THREE.MathUtils.lerp(walkAmount, targetWalk, 1 - Math.exp(-9 * dt));

      puppet.root.position.copy(_puppetPos);

      // Blend Marionette Rotation between Walking Tangent and Scene Facing Angle
      puppetCurve.getTangentAt(smoothedProgress, _puppetTangent);
      const walkHeading =
        smoothedProgress >= prevProgress
          ? Math.atan2(_puppetTangent.x, _puppetTangent.z)
          : Math.atan2(-_puppetTangent.x, -_puppetTangent.z);
      const restingRot = THREE.MathUtils.lerp(
        PUPPET_WAYPOINTS[idxLow].rotY,
        PUPPET_WAYPOINTS[idxHigh].rotY,
        sceneFrac
      );

      // Shortest angular blend
      const desiredRot = walkAmount > 0.22 ? walkHeading : restingRot;
      const rotDiff = Math.atan2(
        Math.sin(desiredRot - puppet.root.rotation.y),
        Math.cos(desiredRot - puppet.root.rotation.y)
      );
      puppet.root.rotation.y += rotDiff * Math.min(1, dt * 6.5);

      // Update Marionette Limbs & Strings
      updateMarionetteAnimation(
        puppet,
        elapsed,
        walkAmount,
        sceneFloat,
        smoothMouse.x,
        smoothMouse.y
      );

      // Follow-Spot & Shadow Camera follow the Marionette down the 40m stage
      followSpot.position.set(_puppetPos.x + 1.2, 6.8, _puppetPos.z + 3.2);
      spotTarget.position.set(_puppetPos.x, 1.1, _puppetPos.z);
      keyLight.position.set(6, 12, _puppetPos.z + 8);
      keyLight.target.position.set(0, 0, _puppetPos.z - 2);
      keyLight.target.updateMatrixWorld();

      // Cinematic Spline Camera + Subtle Mouse Parallax
      camPosCurve.getPointAt(smoothedProgress, _camPos);
      camLookCurve.getPointAt(smoothedProgress, _camLook);

      camera.position.set(
        _camPos.x + smoothMouse.x * 0.28,
        _camPos.y + smoothMouse.y * 0.16,
        _camPos.z
      );
      camera.lookAt(_camLook.x + smoothMouse.x * 0.12, _camLook.y + smoothMouse.y * 0.08, _camLook.z);

      // Animate Interactive Stage Set Pieces
      if (animatedProps.globe) {
        animatedProps.globe.rotation.y = elapsed * 0.45;
      }

      animatedProps.skillArtifacts.forEach((item, i) => {
        const isSelected = selectedSkillRef.current === item.id;
        const isHovered = hoveredHit?.userData?.id === item.id;
        const spinBoost = isSelected || isHovered ? 2.4 : 0.75;
        item.sculpture.rotation.y += dt * spinBoost;
        item.sculpture.rotation.x += dt * 0.35;
        item.halo.rotation.x = Math.PI / 3 + Math.sin(elapsed * 1.5 + i) * 0.35;
        item.halo.rotation.y += dt * 0.9;

        const targetY = item.baseY + Math.sin(elapsed * 2 + i) * 0.06 + (isSelected || isHovered ? 0.16 : 0);
        item.sculpture.position.y = THREE.MathUtils.lerp(item.sculpture.position.y, targetY, dt * 8);
        item.halo.position.y = item.sculpture.position.y;

        const targetScale = isSelected || isHovered ? 1.22 : 1.0;
        item.sculpture.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), dt * 8);
      });

      animatedProps.projectEmblems.forEach((em, i) => {
        const isHovered = hoveredHit?.userData?.id === em.id;
        em.mesh.rotation.y += dt * (isHovered ? 2.8 : 0.9);
        em.mesh.position.y = 2.26 + Math.sin(elapsed * 2.2 + i) * 0.06 + (isHovered ? 0.12 : 0);
      });

      animatedProps.lanterns.forEach((l, i) => {
        l.position.y = 2.02 + Math.sin(elapsed * 2 + i * 1.3) * 0.035;
      });

      if (animatedProps.moon) {
        animatedProps.moon.rotation.y = Math.sin(elapsed * 0.7) * 0.18;
        animatedProps.moon.position.y = 3.15 + Math.sin(elapsed * 1.1) * 0.08;
      }

      if (animatedProps.postFlag) {
        if (postFlagFlipTime > 0) {
          postFlagFlipTime = Math.max(0, postFlagFlipTime - dt);
        }
        const targetFlagRot = postFlagFlipTime > 0 ? 0 : Math.PI / 2.2;
        animatedProps.postFlag.rotation.x = THREE.MathUtils.lerp(
          animatedProps.postFlag.rotation.x,
          targetFlagRot,
          dt * 8
        );
      }

      if (animatedProps.dustPoints) {
        animatedProps.dustPoints.rotation.y = Math.sin(elapsed * 0.12) * 0.04;
      }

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
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [
    webglSupported,
    scrollProgressRef,
    onSelectSkill,
    onSelectProject,
    onPostboxInteract,
    onReady,
  ]);

  if (!webglSupported) {
    return <WebGLFallbackStage activeSceneIndex={activeSceneIndex} />;
  }

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 h-screen w-screen overflow-hidden"
      aria-hidden="true"
    />
  );
}
