import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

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

function buildDarkMarionette() {
  const root = new THREE.Group();

  const paleWood = new THREE.MeshStandardMaterial({
    color: 0xc8c1b6,
    roughness: 0.78,
    metalness: 0.08,
  });
  const charredWood = new THREE.MeshStandardMaterial({
    color: 0x16171d,
    roughness: 0.82,
    metalness: 0.15,
  });
  const darkCoat = new THREE.MeshStandardMaterial({
    color: 0x1a1e2a,
    roughness: 0.72,
    metalness: 0.12,
  });
  const darkCrimson = new THREE.MeshStandardMaterial({
    color: 0x6b141c,
    roughness: 0.65,
    metalness: 0.12,
  });
  const socketBlack = new THREE.MeshBasicMaterial({ color: 0x050507 });
  const glowingEyeMat = new THREE.MeshStandardMaterial({
    color: 0xff3b3b,
    emissive: 0xff1e1e,
    emissiveIntensity: 3.2,
    roughness: 0.15,
  });
  const stringMat = new THREE.LineBasicMaterial({
    color: 0xb82430,
    transparent: true,
    opacity: 0.62,
  });

  const body = new THREE.Group();
  body.position.y = 1.0;
  root.add(body);

  const pelvis = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 16), charredWood);
  body.add(pelvis);

  const torso = new THREE.Group();
  torso.position.y = 0.14;
  body.add(torso);

  const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.16, 0.56, 16), darkCoat);
  chest.position.y = 0.26;
  torso.add(chest);

  // Tarnished crimson buttons
  for (let b = 0; b < 3; b++) {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 10), darkCrimson);
    btn.position.set(0, 0.16 + b * 0.11, 0.2);
    torso.add(btn);
  }

  // Head Group with eerie expression
  const neck = new THREE.Group();
  neck.position.y = 0.58;
  torso.add(neck);

  const neckPin = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.14, 10), charredWood);
  neckPin.position.y = 0.06;
  neck.add(neckPin);

  const head = new THREE.Group();
  head.position.y = 0.3;
  neck.add(head);

  // Pale cracked doll head
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.25, 24, 24), paleWood);
  skull.scale.set(0.92, 1.12, 0.94);
  head.add(skull);

  // Carved sharp nose
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.14, 10), paleWood);
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, -0.01, 0.26);
  head.add(nose);

  // Deep hollow eye sockets + piercing glowing crimson eyes
  const socketGeo = new THREE.SphereGeometry(0.058, 14, 14);
  const socketL = new THREE.Mesh(socketGeo, socketBlack);
  socketL.scale.set(1, 0.88, 0.55);
  socketL.position.set(-0.088, 0.045, 0.205);
  const socketR = socketL.clone();
  socketR.position.x = 0.088;
  head.add(socketL, socketR);

  const pupilGeo = new THREE.SphereGeometry(0.024, 12, 12);
  const eyeL = new THREE.Mesh(pupilGeo, glowingEyeMat);
  eyeL.position.set(-0.088, 0.045, 0.232);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.088;
  head.add(eyeL, eyeR);

  // Sharp menacing angled brows
  const browGeo = new THREE.BoxGeometry(0.11, 0.022, 0.035);
  const browL = new THREE.Mesh(browGeo, charredWood);
  browL.position.set(-0.085, 0.115, 0.215);
  browL.rotation.z = -0.34;
  const browR = new THREE.Mesh(browGeo, charredWood);
  browR.position.set(0.085, 0.115, 0.215);
  browR.rotation.z = 0.34;
  head.add(browL, browR);

  // Wide eerie stitched carved grin
  const grinCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.14, -0.04, 0.19),
    new THREE.Vector3(-0.075, -0.095, 0.228),
    new THREE.Vector3(0, -0.11, 0.238),
    new THREE.Vector3(0.075, -0.095, 0.228),
    new THREE.Vector3(0.14, -0.04, 0.19),
  ]);
  const grinMesh = new THREE.Mesh(new THREE.TubeGeometry(grinCurve, 20, 0.014, 8, false), socketBlack);
  head.add(grinMesh);

  // Vertical carved stitch bars across the grin
  [-0.095, -0.048, 0, 0.048, 0.095].forEach((sx, i) => {
    const stitch = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.048, 0.016), charredWood);
    const sy = -0.068 - (i === 2 ? 0.038 : i === 1 || i === 3 ? 0.026 : 0.004);
    const sz = 0.215 + (i === 2 ? 0.024 : i === 1 || i === 3 ? 0.016 : 0);
    stitch.position.set(sx, sy, sz);
    stitch.rotation.z = sx * 2.2;
    head.add(stitch);
  });

  // Dark blood-crimson crooked beret
  const beret = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 12), darkCrimson);
  beret.scale.set(1.12, 0.4, 1.12);
  beret.position.set(-0.03, 0.23, -0.02);
  beret.rotation.z = 0.22;
  head.add(beret);

  // Red face glow light
  const eyeGlowLight = new THREE.PointLight(0xff2222, 1.4, 3.2, 2);
  eyeGlowLight.position.set(0, 0.04, 0.35);
  head.add(eyeGlowLight);

  const headAnchor = new THREE.Object3D();
  headAnchor.position.set(0, 0.3, 0);
  head.add(headAnchor);

  // Slightly elongated eerie wooden arms
  function buildArm(side) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.28, 0.46, 0);

    const sBall = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 12), charredWood);
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.38, 10), paleWood);
    upper.position.y = -0.2;
    shoulder.add(sBall, upper);

    const elbow = new THREE.Group();
    elbow.position.y = -0.4;
    shoulder.add(elbow);

    const eBall = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 10), charredWood);
    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.03, 0.36, 10), paleWood);
    forearm.position.y = -0.19;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 12), charredWood);
    hand.scale.set(0.75, 1.35, 0.85);
    hand.position.y = -0.39;
    elbow.add(eBall, forearm, hand);

    const wristAnchor = new THREE.Object3D();
    wristAnchor.position.set(0, -0.36, 0.02);
    elbow.add(wristAnchor);

    torso.add(shoulder);
    return { shoulder, elbow, wristAnchor };
  }

  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);

  function buildLeg(side) {
    const hip = new THREE.Group();
    hip.position.set(side * 0.11, -0.04, 0);

    const hBall = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), charredWood);
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.042, 0.42, 10), paleWood);
    thigh.position.y = -0.23;
    hip.add(hBall, thigh);

    const knee = new THREE.Group();
    knee.position.y = -0.45;
    hip.add(knee);

    const kBall = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 10), charredWood);
    const kneeAnchor = new THREE.Object3D();
    kneeAnchor.position.set(0, 0.02, 0.05);
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.034, 0.42, 10), paleWood);
    shin.position.y = -0.23;
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.22), charredWood);
    shoe.position.set(0, -0.46, 0.05);
    knee.add(kBall, kneeAnchor, shin, shoe);

    body.add(hip);
    return { hip, knee, kneeAnchor };
  }

  const leftLeg = buildLeg(-1);
  const rightLeg = buildLeg(1);

  // High Overhead Control Crossbar + Crimson Strings
  const crossbar = new THREE.Group();
  crossbar.position.y = 4.2;
  const barMain = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.05, 0.07), charredWood);
  const barCross = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, 0.8), charredWood);
  crossbar.add(barMain, barCross);

  const hookAnchors = [
    new THREE.Vector3(0, -0.03, 0),
    new THREE.Vector3(-0.48, -0.03, 0.08),
    new THREE.Vector3(0.48, -0.03, 0.08),
    new THREE.Vector3(-0.2, -0.03, 0.34),
    new THREE.Vector3(0.2, -0.03, 0.34),
  ].map((off) => {
    const pin = new THREE.Object3D();
    pin.position.copy(off);
    crossbar.add(pin);
    return pin;
  });
  root.add(crossbar);

  const targetAnchors = [
    headAnchor,
    leftArm.wristAnchor,
    rightArm.wristAnchor,
    leftLeg.kneeAnchor,
    rightLeg.kneeAnchor,
  ];

  const stringLines = hookAnchors.map(() => {
    const pts = new Float32Array(6);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pts, 3));
    const line = new THREE.Line(geo, stringMat);
    line.frustumCulled = false;
    return line;
  });

  return {
    root,
    body,
    torso,
    head,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    crossbar,
    hookAnchors,
    targetAnchors,
    stringLines,
    glowingEyeMat,
    eyeGlowLight,
  };
}

export default function DarkDimensionCanvas({ scrollProgressRef }) {
  const mountRef = useRef(null);
  const [webglOk, setWebglOk] = useState(() => checkWebGLSupport());

  useEffect(() => {
    if (!webglOk) return;
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      queueMicrotask(() => setWebglOk(false));
      return;
    }

    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const stormBg = new THREE.Color(0x06070c);
    const lightningBg = new THREE.Color(0x1f2842);
    const exitWarmBg = new THREE.Color(0x211814);
    scene.background = stormBg.clone();
    scene.fog = new THREE.FogExp2(0x06070c, 0.058);

    const camera = new THREE.PerspectiveCamera(w / h < 0.85 ? 56 : 44, w / h, 0.1, 80);
    camera.position.set(0, 2.25, 5.4);

    // Cold moody rim lighting + lightning flash light
    const hemi = new THREE.HemisphereLight(0x3a4a6e, 0x0b070a, 0.65);
    scene.add(hemi);

    const coldRim = new THREE.DirectionalLight(0x5570a8, 1.35);
    coldRim.position.set(-5, 7, -4);
    scene.add(coldRim);

    const crimsonFill = new THREE.PointLight(0xb81d2a, 4.2, 16, 1.8);
    crimsonFill.position.set(2.4, 2.6, 2.8);
    scene.add(crimsonFill);

    const lightningLight = new THREE.DirectionalLight(0xcfe0ff, 0);
    lightningLight.position.set(6, 14, 5);
    scene.add(lightningLight);

    // Shattered dark obsidian theater monoliths & fractured stage floor
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x0f111a,
      roughness: 0.85,
      metalness: 0.25,
    });
    const fracturedFloor = new THREE.Mesh(new THREE.PlaneGeometry(40, 60), obsidianMat);
    fracturedFloor.rotation.x = -Math.PI / 2;
    fracturedFloor.position.set(0, -0.05, -18);
    scene.add(fracturedFloor);

    const monoliths = [];
    for (let i = 0; i < 14; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const mh = 3.2 + (i % 4) * 1.4;
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.95, mh, 0.65), obsidianMat);
      m.position.set(side * (3.6 + (i % 3) * 1.15), mh * 0.45, -i * 2.6 + 1);
      m.rotation.z = side * (0.08 + (i % 3) * 0.05);
      m.rotation.y = side * 0.25;
      scene.add(m);
      monoliths.push(m);
    }

    // Warm Dawn Exit Portal Rift far down the corridor (glows as you near bottom)
    const exitPortalGroup = new THREE.Group();
    exitPortalGroup.position.set(0, 2.1, -24);
    const portalCoreMat = new THREE.MeshBasicMaterial({
      color: 0xffe4b5,
      transparent: true,
      opacity: 0,
      fog: false,
    });
    const portalCore = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 5.2), portalCoreMat);
    const portalRingMat = new THREE.MeshBasicMaterial({
      color: 0xffb35c,
      transparent: true,
      opacity: 0,
      fog: false,
    });
    const portalRing = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.08, 12, 48), portalRingMat);
    const exitWarmLight = new THREE.PointLight(0xffbe6b, 0, 18, 1.5);
    exitPortalGroup.add(portalCore, portalRing, exitWarmLight);
    scene.add(exitPortalGroup);

    // Eerie Other-World Marionette
    const puppet = buildDarkMarionette();
    puppet.root.position.set(0, 0.15, 0.4);
    scene.add(puppet.root);
    puppet.stringLines.forEach((line) => scene.add(line));

    // 3D Pouring Rain Streaks
    const rainCount = 420;
    const rainPositions = new Float32Array(rainCount * 6);
    const rainMeta = [];
    for (let i = 0; i < rainCount; i++) {
      const rx = (Math.random() - 0.5) * 20;
      const ry = Math.random() * 12;
      const rz = (Math.random() - 0.5) * 24 - 6;
      const speed = 13 + Math.random() * 8;
      rainMeta.push({ x: rx, y: ry, z: rz, speed });
      rainPositions[i * 6] = rx;
      rainPositions[i * 6 + 1] = ry;
      rainPositions[i * 6 + 2] = rz;
      rainPositions[i * 6 + 3] = rx - 0.14;
      rainPositions[i * 6 + 4] = ry - 0.55;
      rainPositions[i * 6 + 5] = rz;
    }
    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute("position", new THREE.BufferAttribute(rainPositions, 3));
    const rainMat = new THREE.LineBasicMaterial({
      color: 0x8ea4cf,
      transparent: true,
      opacity: 0.32,
    });
    const rainLines = new THREE.LineSegments(rainGeo, rainMat);
    scene.add(rainLines);

    // Rising Upside-Down Crimson & Pale Ash Spores
    const ashCount = 190;
    const ashPos = new Float32Array(ashCount * 3);
    for (let i = 0; i < ashCount; i++) {
      ashPos[i * 3] = (Math.random() - 0.5) * 16;
      ashPos[i * 3 + 1] = Math.random() * 8;
      ashPos[i * 3 + 2] = (Math.random() - 0.5) * 24 - 5;
    }
    const ashGeo = new THREE.BufferGeometry();
    ashGeo.setAttribute("position", new THREE.BufferAttribute(ashPos, 3));
    const ashMat = new THREE.PointsMaterial({
      color: 0xd94848,
      size: 0.075,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    });
    const ashPoints = new THREE.Points(ashGeo, ashMat);
    scene.add(ashPoints);

    // Pointer tracking
    const mouse = { x: 0, y: 0 };
    const smoothMouse = { x: 0, y: 0 };
    const onPointerMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onResize = () => {
      if (!container) return;
      const cw = container.clientWidth || window.innerWidth;
      const ch = container.clientHeight || window.innerHeight;
      camera.aspect = cw / ch;
      camera.fov = cw / ch < 0.85 ? 56 : 44;
      camera.updateProjectionMatrix();
      renderer.setSize(cw, ch);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);

    // Animation loop + periodic lightning & uncanny twitch
    let lastTime = performance.now();
    const startTime = lastTime;
    let nextLightning = 3.2;
    let lightningTimer = 0;
    let smoothedScroll = 0;
    let frameId;

    const _vTop = new THREE.Vector3();
    const _vBot = new THREE.Vector3();
    const _tmpBg = new THREE.Color();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = (now - startTime) / 1000;

      const targetScroll = THREE.MathUtils.clamp(scrollProgressRef?.current || 0, 0, 1);
      smoothedScroll = THREE.MathUtils.lerp(smoothedScroll, targetScroll, 1 - Math.exp(-6 * dt));

      smoothMouse.x = THREE.MathUtils.lerp(smoothMouse.x, mouse.x, 1 - Math.exp(-4.5 * dt));
      smoothMouse.y = THREE.MathUtils.lerp(smoothMouse.y, mouse.y, 1 - Math.exp(-4.5 * dt));

      // Awakening warm portal progress at bottom of page (0.78 -> 1.0)
      const exitFactor = THREE.MathUtils.clamp((smoothedScroll - 0.78) / 0.22, 0, 1);

      // Periodic storm lightning (calms down near exit portal)
      nextLightning -= dt;
      if (nextLightning <= 0 && exitFactor < 0.45) {
        lightningTimer = 0.42;
        nextLightning = 4.6 + Math.random() * 4.2;
      }

      let flash = 0;
      if (lightningTimer > 0) {
        lightningTimer = Math.max(0, lightningTimer - dt);
        // Double flicker pulse
        if (lightningTimer > 0.3) flash = 1.0;
        else if (lightningTimer > 0.22) flash = 0.15;
        else if (lightningTimer > 0.11) flash = 0.75;
        else flash = lightningTimer * 3;
      }

      lightningLight.intensity = flash * 11.5;
      _tmpBg.copy(stormBg).lerp(exitWarmBg, exitFactor).lerp(lightningBg, flash * 0.55);
      scene.background.copy(_tmpBg);
      scene.fog.color.copy(_tmpBg);

      // Move camera subtly deeper into the dark abyss as user scrolls through projects
      const camZ = 5.4 - smoothedScroll * 16.5;
      camera.position.set(
        smoothMouse.x * 0.32,
        2.25 + smoothMouse.y * 0.14,
        camZ
      );
      camera.lookAt(smoothMouse.x * 0.14, 1.55 + smoothMouse.y * 0.08, camZ - 5.2);

      // Eerie Marionette glides in the fog alongside the camera, hovering ominously
      const sideOffset =
        smoothedScroll < 0.12
          ? 0
          : Math.sin(smoothedScroll * Math.PI * 3.2) * (camera.aspect < 0.85 ? 1.15 : 2.55);
      const puppetZ = camZ - 4.4 - exitFactor * 3.5;
      puppet.root.position.set(
        THREE.MathUtils.lerp(puppet.root.position.x, sideOffset, dt * 3.5),
        0.22 + Math.sin(elapsed * 1.45) * 0.14,
        puppetZ
      );
      puppet.root.rotation.y = Math.atan2(
        camera.position.x - puppet.root.position.x,
        camera.position.z - puppet.root.position.z
      );

      // Uncanny head cock + sudden twitch during lightning
      const twitchZ = flash > 0.4 ? -0.36 : 0.24 + Math.sin(elapsed * 0.9) * 0.06;
      puppet.head.rotation.z = THREE.MathUtils.lerp(puppet.head.rotation.z, twitchZ, dt * 16);
      puppet.head.rotation.y = THREE.MathUtils.clamp(smoothMouse.x * 0.45, -0.5, 0.5);
      puppet.head.rotation.x = THREE.MathUtils.clamp(-smoothMouse.y * 0.25 + 0.08, -0.25, 0.3);

      // Eerie eyes pulse & flare on lightning
      const eyePower = (2.8 + Math.sin(elapsed * 3.1) * 0.65 + flash * 3.2) * (1 - exitFactor * 0.8);
      puppet.glowingEyeMat.emissiveIntensity = Math.max(0.2, eyePower);
      puppet.eyeGlowLight.intensity = Math.max(0.1, (1.3 + flash * 1.8) * (1 - exitFactor));

      // Puppet limbs dangle unnaturally on taut crimson strings
      puppet.torso.rotation.x = 0.08 + Math.sin(elapsed * 1.1) * 0.04;
      puppet.leftArm.shoulder.rotation.x = -0.25 + Math.sin(elapsed * 1.3) * 0.14;
      puppet.leftArm.shoulder.rotation.z = -0.22;
      puppet.leftArm.elbow.rotation.x = -0.45 + Math.cos(elapsed * 1.5) * 0.1;

      puppet.rightArm.shoulder.rotation.x = -0.85 + Math.sin(elapsed * 1.6) * 0.12;
      puppet.rightArm.shoulder.rotation.z = 0.28;
      puppet.rightArm.elbow.rotation.x = -0.55 + Math.sin(elapsed * 2.1) * 0.12;

      puppet.leftLeg.hip.rotation.x = 0.18 + Math.sin(elapsed * 1.2) * 0.08;
      puppet.leftLeg.knee.rotation.x = 0.28;
      puppet.rightLeg.hip.rotation.x = -0.1 + Math.cos(elapsed * 1.2) * 0.08;
      puppet.rightLeg.knee.rotation.x = 0.35;

      puppet.crossbar.rotation.z = Math.sin(elapsed * 1.1) * 0.08 + flash * 0.15;

      // Update 5 glowing crimson marionette strings
      puppet.root.updateMatrixWorld(true);
      for (let i = 0; i < puppet.stringLines.length; i++) {
        puppet.hookAnchors[i].getWorldPosition(_vTop);
        puppet.targetAnchors[i].getWorldPosition(_vBot);
        const attr = puppet.stringLines[i].geometry.attributes.position;
        attr.setXYZ(0, _vTop.x, _vTop.y, _vTop.z);
        attr.setXYZ(1, _vBot.x, _vBot.y, _vBot.z);
        attr.needsUpdate = true;
      }

      // Crimson fill follows camera
      crimsonFill.position.set(2.2, 2.5, camZ - 2.2);
      crimsonFill.intensity = (3.8 + flash * 2) * (1 - exitFactor * 0.7);

      // Update 3D Rain
      const rAttr = rainGeo.attributes.position;
      rainMat.opacity = (0.3 + flash * 0.22) * (1 - exitFactor * 0.85);
      for (let i = 0; i < rainCount; i++) {
        const m = rainMeta[i];
        m.y -= m.speed * dt;
        m.x -= 2.2 * dt;
        if (m.y < -0.5) {
          m.y = 11 + Math.random() * 2;
          m.x = (Math.random() - 0.5) * 20;
          m.z = camZ - Math.random() * 18 + 3;
        }
        rAttr.setXYZ(i * 2, m.x, m.y, m.z);
        rAttr.setXYZ(i * 2 + 1, m.x - 0.12, m.y - 0.55, m.z);
      }
      rAttr.needsUpdate = true;

      // Update Rising Dark Ash Spores
      const aAttr = ashGeo.attributes.position;
      for (let i = 0; i < ashCount; i++) {
        let ay = aAttr.getY(i) + 0.42 * dt;
        if (ay > 8) {
          ay = 0;
          aAttr.setZ(i, camZ - Math.random() * 18 + 2);
        }
        aAttr.setY(i, ay);
      }
      aAttr.needsUpdate = true;

      // Float obsidian monoliths gently
      monoliths.forEach((m, idx) => {
        m.position.y += Math.sin(elapsed * 0.8 + idx) * 0.0012;
      });

      // Warm Awakening Exit Portal glow
      exitPortalGroup.position.z = camZ - 9.5;
      portalCoreMat.opacity = exitFactor * 0.82;
      portalRingMat.opacity = exitFactor * 0.95;
      portalRing.rotation.z = elapsed * 0.6;
      exitWarmLight.intensity = exitFactor * 14;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglOk, scrollProgressRef]);

  if (!webglOk) {
    return (
      <div
        className="fixed inset-0 z-0 bg-gradient-to-b from-[#07080d] via-[#130c12] to-[#1f1713]"
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 z-0 h-screen w-screen overflow-hidden"
      aria-hidden="true"
    />
  );
}
