import * as THREE from "three";
import { CERTIFICATES_DATA, PROJECTS_DATA, SKILL_TOTEMS, certImageUrl } from "../../utils/sectionData";

// Waypoints where the Marionette stands in Scenes 01 -> 07
export const PUPPET_WAYPOINTS = [
  { pos: new THREE.Vector3(0, 0, 0.2), rotY: 0 }, // 01 Prologue (center stage)
  { pos: new THREE.Vector3(-1.4, 0, -7.2), rotY: 0.42 }, // 02 About (scholar desk)
  { pos: new THREE.Vector3(1.1, 0, -14.8), rotY: -0.35 }, // 03 Skills (atelier totems)
  { pos: new THREE.Vector3(-0.9, 0, -22.6), rotY: 0.32 }, // 04 Projects (gallery)
  { pos: new THREE.Vector3(1.0, 0, -30.6), rotY: -0.38 }, // 05 Experience (lanterns)
  { pos: new THREE.Vector3(-1.1, 0, -38.3), rotY: 0.55 }, // 06 Certificates (hall of laurels)
  { pos: new THREE.Vector3(-0.6, 0, -46.2), rotY: 0.18 }, // 07 Contact (postbox & moon)
];

// Camera choreography keyframes for Scenes 01 -> 07
export const CAMERA_WAYPOINTS = [
  { pos: new THREE.Vector3(0, 2.35, 6.4), look: new THREE.Vector3(0, 1.45, 0) },
  { pos: new THREE.Vector3(1.1, 2.45, -1.2), look: new THREE.Vector3(-1.9, 1.35, -7.5) },
  { pos: new THREE.Vector3(-1.2, 2.65, -8.6), look: new THREE.Vector3(2.2, 1.5, -15.2) },
  { pos: new THREE.Vector3(1.4, 2.55, -16.4), look: new THREE.Vector3(-1.8, 1.55, -23.0) },
  { pos: new THREE.Vector3(-1.3, 2.6, -24.5), look: new THREE.Vector3(1.9, 1.5, -31.0) },
  { pos: new THREE.Vector3(1.7, 2.6, -32.4), look: new THREE.Vector3(-2.5, 1.75, -39.2) },
  { pos: new THREE.Vector3(0.2, 2.45, -40.2), look: new THREE.Vector3(0, 1.75, -46.6) },
];

function srgb(tex) {
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWoodPlankTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#C9A882";
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 8; i++) {
    const x = i * 64;
    ctx.fillStyle = i % 2 === 0 ? "rgba(120, 82, 52, 0.08)" : "rgba(255, 245, 232, 0.08)";
    ctx.fillRect(x, 0, 62, 512);
    ctx.fillStyle = "rgba(74, 52, 37, 0.24)";
    ctx.fillRect(x, 0, 2, 512);
  }

  ctx.strokeStyle = "rgba(92, 62, 40, 0.09)";
  ctx.lineWidth = 1.5;
  for (let g = 0; g < 60; g++) {
    const gx = (g * 37) % 512;
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.bezierCurveTo(gx + 8, 170, gx - 8, 340, gx + 3, 512);
    ctx.stroke();
  }

  const tex = srgb(new THREE.CanvasTexture(canvas));
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 17);
  return tex;
}

function createPlaybillPlaqueTexture(code, title, subtitle, accentHex, cta = "KLIK UNTUK MEMBUKA →") {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#F6F0E6";
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = "#4A3425";
  ctx.lineWidth = 6;
  ctx.strokeRect(14, 14, 484, 228);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, 464, 208);

  ctx.fillStyle = accentHex;
  ctx.textAlign = "center";
  ctx.font = "700 22px 'JetBrains Mono', monospace";
  ctx.fillText(code.toUpperCase(), 256, 68);

  ctx.fillStyle = "#241912";
  ctx.font = "italic 700 40px Georgia, serif";
  ctx.fillText(title.slice(0, 22), 256, 128);

  ctx.fillStyle = "#4A3425";
  ctx.font = "600 21px sans-serif";
  ctx.fillText(subtitle.slice(0, 30), 256, 172);

  ctx.fillStyle = accentHex;
  ctx.font = "700 17px 'JetBrains Mono', monospace";
  ctx.fillText(cta, 256, 212);

  const tex = srgb(new THREE.CanvasTexture(canvas));
  tex.anisotropy = 4;
  return tex;
}

// Generic parchment certificate placeholder (replaced by the real scan once lazily loaded)
function createCertificatePlaceholderTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 180;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#F4ECDD";
  ctx.fillRect(0, 0, 256, 180);
  ctx.strokeStyle = "#B08A4A";
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, 236, 160);
  ctx.fillStyle = "#4A3425";
  ctx.fillRect(60, 46, 136, 8);
  ctx.fillStyle = "rgba(74, 52, 37, 0.35)";
  ctx.fillRect(48, 72, 160, 5);
  ctx.fillRect(70, 86, 116, 5);
  ctx.fillStyle = "#9E4B3B";
  ctx.beginPath();
  ctx.arc(128, 128, 18, 0, Math.PI * 2);
  ctx.fill();
  return srgb(new THREE.CanvasTexture(canvas));
}

export function createTheaterMaterials() {
  return {
    birch: new THREE.MeshStandardMaterial({ color: 0xdfb992, roughness: 0.62, metalness: 0.04 }),
    maple: new THREE.MeshStandardMaterial({ color: 0xc99c72, roughness: 0.68, metalness: 0.05 }),
    walnut: new THREE.MeshStandardMaterial({ color: 0x563b29, roughness: 0.72, metalness: 0.06 }),
    espresso: new THREE.MeshStandardMaterial({ color: 0x261a13, roughness: 0.55, metalness: 0.08 }),
    cream: new THREE.MeshStandardMaterial({ color: 0xf6f0e6, roughness: 0.82, metalness: 0.02 }),
    parchment: new THREE.MeshStandardMaterial({ color: 0xe8decb, roughness: 0.88, metalness: 0.02 }),
    slateBlue: new THREE.MeshStandardMaterial({ color: 0x4b6478, roughness: 0.68, metalness: 0.06 }),
    mutedBlue: new THREE.MeshStandardMaterial({ color: 0x7690a3, roughness: 0.76, metalness: 0.04 }),
    terracotta: new THREE.MeshStandardMaterial({ color: 0x9b4839, roughness: 0.74, metalness: 0.04 }),
    sage: new THREE.MeshStandardMaterial({ color: 0x627c5d, roughness: 0.75, metalness: 0.04 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xc99e52, roughness: 0.32, metalness: 0.68 }),
    cheek: new THREE.MeshStandardMaterial({ color: 0xd97f6c, roughness: 0.7, metalness: 0.02 }),
    warmGlow: new THREE.MeshStandardMaterial({
      color: 0xfff3d6,
      emissive: 0xffb85c,
      emissiveIntensity: 1.15,
      roughness: 0.3,
    }),
    stringLine: new THREE.LineBasicMaterial({
      color: 0x7a6552,
      transparent: true,
      opacity: 0.52,
    }),
  };
}

function setShadow(obj, cast = true, receive = true) {
  obj.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = cast;
      child.receiveShadow = receive;
    }
  });
}

// Handcrafted Articulated Wooden Marionette Puppet + Control Crossbar + Live Strings
export function createWoodenMarionette(mats) {
  const root = new THREE.Group();

  const body = new THREE.Group();
  body.position.y = 0.92;
  root.add(body);

  const pelvis = new THREE.Mesh(new THREE.SphereGeometry(0.17, 18, 18), mats.walnut);
  body.add(pelvis);

  const torso = new THREE.Group();
  torso.position.y = 0.14;
  body.add(torso);

  const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.17, 0.52, 18), mats.slateBlue);
  chest.position.y = 0.24;
  torso.add(chest);

  const collar = new THREE.Mesh(new THREE.ConeGeometry(0.21, 0.12, 16), mats.cream);
  collar.position.y = 0.5;
  collar.rotation.x = Math.PI;
  torso.add(collar);

  for (let b = 0; b < 3; b++) {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 10), mats.brass);
    btn.position.set(0, 0.15 + b * 0.11, 0.195);
    torso.add(btn);
  }

  const neck = new THREE.Group();
  neck.position.y = 0.54;
  torso.add(neck);

  const neckPin = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.12, 12), mats.birch);
  neckPin.position.y = 0.05;
  neck.add(neckPin);

  const head = new THREE.Group();
  head.position.y = 0.28;
  neck.add(head);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 24), mats.birch);
  skull.scale.set(0.96, 1.06, 0.96);
  head.add(skull);

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.13, 12), mats.maple);
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, -0.01, 0.26);
  head.add(nose);

  const eyeGeo = new THREE.SphereGeometry(0.026, 12, 12);
  const eyeL = new THREE.Mesh(eyeGeo, mats.espresso);
  eyeL.position.set(-0.085, 0.035, 0.215);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.085;
  head.add(eyeL, eyeR);

  const cheekGeo = new THREE.SphereGeometry(0.035, 10, 10);
  const cheekL = new THREE.Mesh(cheekGeo, mats.cheek);
  cheekL.scale.set(1, 0.7, 0.4);
  cheekL.position.set(-0.13, -0.04, 0.2);
  const cheekR = cheekL.clone();
  cheekR.position.x = 0.13;
  head.add(cheekL, cheekR);

  const beret = new THREE.Mesh(new THREE.SphereGeometry(0.235, 20, 14), mats.terracotta);
  beret.scale.set(1.08, 0.42, 1.08);
  beret.position.set(0.02, 0.21, -0.02);
  beret.rotation.z = -0.14;
  const beretTip = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.06, 6), mats.walnut);
  beretTip.position.set(0.03, 0.3, -0.02);
  head.add(beret, beretTip);

  const headAnchor = new THREE.Object3D();
  headAnchor.position.set(0, 0.28, 0);
  head.add(headAnchor);

  function buildArm(side) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.27, 0.44, 0);

    const sBall = new THREE.Mesh(new THREE.SphereGeometry(0.062, 14, 14), mats.walnut);
    shoulder.add(sBall);

    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.042, 0.32, 12), mats.birch);
    upper.position.y = -0.17;
    shoulder.add(upper);

    const elbow = new THREE.Group();
    elbow.position.y = -0.34;
    shoulder.add(elbow);

    const eBall = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 12), mats.walnut);
    elbow.add(eBall);

    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.038, 0.3, 12), mats.birch);
    forearm.position.y = -0.16;
    elbow.add(forearm);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.058, 14, 14), mats.maple);
    hand.scale.set(0.85, 1.15, 0.9);
    hand.position.y = -0.33;
    elbow.add(hand);

    const wristAnchor = new THREE.Object3D();
    wristAnchor.position.set(0, -0.31, 0.02);
    elbow.add(wristAnchor);

    torso.add(shoulder);
    return { shoulder, elbow, wristAnchor };
  }

  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);

  function buildLeg(side) {
    const hip = new THREE.Group();
    hip.position.set(side * 0.11, -0.04, 0);

    const hBall = new THREE.Mesh(new THREE.SphereGeometry(0.062, 12, 12), mats.walnut);
    hip.add(hBall);

    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.048, 0.38, 12), mats.birch);
    thigh.position.y = -0.21;
    hip.add(thigh);

    const knee = new THREE.Group();
    knee.position.y = -0.41;
    hip.add(knee);

    const kBall = new THREE.Mesh(new THREE.SphereGeometry(0.054, 12, 12), mats.walnut);
    knee.add(kBall);

    const kneeAnchor = new THREE.Object3D();
    kneeAnchor.position.set(0, 0.02, 0.05);
    knee.add(kneeAnchor);

    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.038, 0.38, 12), mats.birch);
    shin.position.y = -0.21;
    knee.add(shin);

    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.085, 0.21), mats.walnut);
    shoe.position.set(0, -0.43, 0.045);
    knee.add(shoe);

    body.add(hip);
    return { hip, knee, kneeAnchor };
  }

  const leftLeg = buildLeg(-1);
  const rightLeg = buildLeg(1);

  const crossbar = new THREE.Group();
  crossbar.position.y = 3.55;
  const barMain = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.045, 0.07), mats.walnut);
  const barCross = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.045, 0.72), mats.walnut);
  crossbar.add(barMain, barCross);

  const hookOffsets = [
    new THREE.Vector3(0, -0.03, 0),
    new THREE.Vector3(-0.44, -0.03, 0.08),
    new THREE.Vector3(0.44, -0.03, 0.08),
    new THREE.Vector3(-0.18, -0.03, 0.32),
    new THREE.Vector3(0.18, -0.03, 0.32),
  ];
  const hookAnchors = hookOffsets.map((off) => {
    const pin = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), mats.brass);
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
    const line = new THREE.Line(geo, mats.stringLine);
    line.frustumCulled = false;
    return line;
  });

  setShadow(body, true, true);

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
  };
}

const _vTop = new THREE.Vector3();
const _vBot = new THREE.Vector3();

export function updateMarionetteAnimation(puppet, elapsed, walkAmount, sceneFloat, mouseX, mouseY) {
  const stride = Math.sin(elapsed * 7.5) * walkAmount;
  const strideCos = Math.cos(elapsed * 7.5) * walkAmount;
  const breathe = Math.sin(elapsed * 2.1);

  const idleFactor = 1 - Math.min(1, walkAmount * 1.15);
  const nearestScene = Math.round(sceneFloat);

  let idleRightShoulderX = -0.12;
  let idleRightShoulderZ = 0.14;
  let idleRightElbowX = -0.35;
  let idleLeftShoulderX = -0.08;
  let idleTorsoBow = 0;

  if (nearestScene === 0) {
    // Welcoming theatrical gesture
    idleRightShoulderX = -0.62 + Math.sin(elapsed * 1.8) * 0.08;
    idleRightShoulderZ = 0.35;
    idleRightElbowX = -0.55;
    idleTorsoBow = 0.05 + Math.sin(elapsed * 1.4) * 0.03;
  } else if (nearestScene === 1) {
    // Contemplating books at the desk
    idleRightShoulderX = -0.48;
    idleRightElbowX = -0.95;
    idleLeftShoulderX = -0.25;
  } else if (nearestScene === 2) {
    // Conducting the skill totems
    idleRightShoulderX = -0.78 + Math.sin(elapsed * 2.4) * 0.14;
    idleLeftShoulderX = -0.58 - Math.sin(elapsed * 2.4) * 0.12;
    idleRightElbowX = -0.4;
  } else if (nearestScene === 3) {
    // Presenting the gallery frames
    idleRightShoulderX = -0.55;
    idleRightShoulderZ = 0.48;
    idleRightElbowX = -0.3;
  } else if (nearestScene === 5) {
    // Proudly pointing up at the wall of certificates
    idleRightShoulderX = -1.35 + Math.sin(elapsed * 1.6) * 0.06;
    idleRightShoulderZ = 0.22;
    idleRightElbowX = -0.18;
    idleTorsoBow = -0.04;
  } else if (nearestScene === 6) {
    // Curtain call wave under the moon
    idleRightShoulderX = -1.25;
    idleRightShoulderZ = 0.45 + Math.sin(elapsed * 4.5) * 0.22;
    idleRightElbowX = -0.45;
  }

  puppet.body.position.y = 0.92 + Math.abs(stride) * 0.075 + breathe * 0.012;
  puppet.torso.rotation.x = idleTorsoBow * idleFactor + walkAmount * 0.09;
  puppet.torso.rotation.z = stride * 0.05 + breathe * 0.018;

  puppet.head.rotation.y = THREE.MathUtils.clamp(mouseX * 0.35, -0.4, 0.4) + Math.sin(elapsed * 1.3) * 0.06;
  puppet.head.rotation.x = THREE.MathUtils.clamp(mouseY * 0.2, -0.22, 0.22) + breathe * 0.04;

  const lLift = Math.max(0, stride);
  const rLift = Math.max(0, -stride);
  puppet.leftLeg.hip.rotation.x = -stride * 0.58;
  puppet.leftLeg.knee.rotation.x = lLift * 0.75 + 0.05;

  puppet.rightLeg.hip.rotation.x = stride * 0.58;
  puppet.rightLeg.knee.rotation.x = rLift * 0.75 + 0.05;

  puppet.leftArm.shoulder.rotation.x = stride * 0.48 + idleLeftShoulderX * idleFactor;
  puppet.leftArm.shoulder.rotation.z = -0.12 - Math.abs(breathe) * 0.03;
  puppet.leftArm.elbow.rotation.x = -0.28 - Math.max(0, -stride) * 0.3;

  puppet.rightArm.shoulder.rotation.x = -stride * 0.48 + idleRightShoulderX * idleFactor;
  puppet.rightArm.shoulder.rotation.z = idleRightShoulderZ * idleFactor + 0.1 * walkAmount;
  puppet.rightArm.elbow.rotation.x = idleRightElbowX * idleFactor - Math.max(0, stride) * 0.3;

  puppet.crossbar.rotation.z = stride * 0.09 + Math.sin(elapsed * 1.6) * 0.03;
  puppet.crossbar.rotation.x = strideCos * 0.06;

  puppet.root.updateMatrixWorld(true);
  for (let i = 0; i < puppet.stringLines.length; i++) {
    puppet.hookAnchors[i].getWorldPosition(_vTop);
    puppet.targetAnchors[i].getWorldPosition(_vBot);
    const posAttr = puppet.stringLines[i].geometry.attributes.position;
    posAttr.setXYZ(0, _vTop.x, _vTop.y, _vTop.z);
    posAttr.setXYZ(1, _vBot.x, _vBot.y, _vBot.z);
    posAttr.needsUpdate = true;
  }
}

// Lazily swap the parchment placeholders for the real certificate scans (downscaled to save GPU memory)
export function loadCertificateTextures(certFrames) {
  certFrames.forEach((cf) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 384;
      canvas.height = 272;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#F4ECDD";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const w = img.width * scale;
      const h = img.height * scale;
      ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
      const tex = srgb(new THREE.CanvasTexture(canvas));
      tex.anisotropy = 4;
      cf.faceMat.map = tex;
      cf.faceMat.needsUpdate = true;
    };
    img.src = certImageUrl(cf.image);
  });
}

// Build Complete 7-Scene Miniature Theater Stage World
export function createTheaterStageWorld(scene, mats) {
  const interactiveObjects = [];
  const animatedProps = {
    globe: null,
    skillArtifacts: [],
    projectEmblems: [],
    lanterns: [],
    lanternLights: [],
    certFrames: [],
    hallLight: null,
    finaleLight: null,
    moon: null,
    postFlag: null,
    sun: null,
    moonDisc: null,
    stars: null,
    hillMats: [],
    dustPoints: null,
  };

  // Wooden stage promenade floor
  const woodTex = createWoodPlankTexture();
  const stageFloorMat = new THREE.MeshStandardMaterial({
    map: woodTex,
    roughness: 0.76,
    metalness: 0.04,
  });

  const mainDeck = new THREE.Mesh(new THREE.BoxGeometry(15.5, 0.35, 62), stageFloorMat);
  mainDeck.position.set(0, -0.175, -24.5);
  mainDeck.receiveShadow = true;
  scene.add(mainDeck);

  const turntable = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 3.95, 0.08, 48), mats.maple);
  turntable.position.set(0, 0.02, 0.2);
  turntable.receiveShadow = true;
  scene.add(turntable);

  const brassRim = new THREE.Mesh(new THREE.TorusGeometry(3.86, 0.035, 10, 64), mats.brass);
  brassRim.rotation.x = Math.PI / 2;
  brassRim.position.set(0, 0.05, 0.2);
  scene.add(brassRim);

  // Footlights
  for (let f = -3; f <= 3; f++) {
    const a = f * 0.24;
    const fx = Math.sin(a) * 3.7;
    const fz = 0.2 + Math.cos(a) * 3.7;
    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10, 0, Math.PI), mats.walnut);
    shell.position.set(fx, 0.06, fz);
    shell.lookAt(0, 0.5, 0.2);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), mats.warmGlow);
    bulb.position.set(fx, 0.08, fz - 0.03);
    scene.add(shell, bulb);
  }

  // Layered proscenium wings along the journey
  const wingZPositions = [1.4, -5.5, -13.0, -20.5, -28.5, -36.5, -44.0];
  wingZPositions.forEach((wz, idx) => {
    const spread = 5.4 + (idx % 2) * 0.55;
    const wingMat = idx % 2 === 0 ? mats.terracotta : mats.slateBlue;

    [-1, 1].forEach((side) => {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(1.7, 6.2, 0.14), wingMat);
      wing.position.set(side * spread, 3.0, wz);
      wing.rotation.y = -side * 0.16;
      wing.castShadow = true;
      wing.receiveShadow = true;
      scene.add(wing);

      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.12, 6.25, 0.18), mats.walnut);
      trim.position.set(side * (spread - 0.82), 3.0, wz + 0.04);
      scene.add(trim);
    });

    const headerArch = new THREE.Mesh(new THREE.BoxGeometry(spread * 2 + 1.8, 0.55, 0.18), mats.walnut);
    headerArch.position.set(0, 5.85, wz);
    scene.add(headerArch);
  });

  // =========================================================================
  // PAINTED SKY BACKDROP: sun sets, moon rises, stars appear as you scroll
  // =========================================================================
  const sun = new THREE.Mesh(
    new THREE.CircleGeometry(2.6, 48),
    new THREE.MeshBasicMaterial({ color: 0xfff0c8, fog: false })
  );
  sun.position.set(4.6, 8.5, -60);
  scene.add(sun);
  animatedProps.sun = sun;

  const moonDisc = new THREE.Mesh(
    new THREE.CircleGeometry(1.7, 48),
    new THREE.MeshBasicMaterial({ color: 0xf6eed9, fog: false, transparent: true, opacity: 0 })
  );
  moonDisc.position.set(-4.2, -4, -59);
  scene.add(moonDisc);
  animatedProps.moonDisc = moonDisc;

  // Paper-cutout hills in front of the sky (they hide the setting sun)
  const hillSpecs = [
    { r: 9.5, x: -4.5, z: -55.5, color: 0x7690a3 },
    { r: 8.2, x: 5.2, z: -55.0, color: 0xc9b79c },
    { r: 6.4, x: 0.6, z: -54.4, color: 0x8c6548 },
  ];
  hillSpecs.forEach((h) => {
    const mat = new THREE.MeshBasicMaterial({ color: h.color, fog: false });
    const hill = new THREE.Mesh(new THREE.CircleGeometry(h.r, 40, 0, Math.PI), mat);
    hill.position.set(h.x, -1.6, h.z);
    scene.add(hill);
    animatedProps.hillMats.push({ mat, day: new THREE.Color(h.color) });
  });

  // Starfield (fades in at dusk)
  const starCount = 420;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    starPos[i * 3] = (Math.random() - 0.5) * 90;
    starPos[i * 3 + 1] = 3 + Math.random() * 30;
    starPos[i * 3 + 2] = -20 - Math.random() * 50;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({
      color: 0xfff6df,
      size: 2.2,
      sizeAttenuation: false,
      transparent: true,
      opacity: 0,
      fog: false,
      depthWrite: false,
    })
  );
  scene.add(stars);
  animatedProps.stars = stars;

  // =========================================================================
  // SCENE 02 SET: THE SCHOLAR'S STUDY
  // =========================================================================
  const studyGroup = new THREE.Group();
  studyGroup.position.set(-3.1, 0, -7.5);
  studyGroup.rotation.y = 0.35;

  const rug = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 1.85, 0.03, 32), mats.mutedBlue);
  rug.position.y = 0.015;
  studyGroup.add(rug);

  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.1, 0.95), mats.walnut);
  deskTop.position.y = 0.86;
  studyGroup.add(deskTop);

  [
    [-0.78, -0.38],
    [0.78, -0.38],
    [-0.78, 0.38],
    [0.78, 0.38],
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.035, 0.84, 10), mats.walnut);
    leg.position.set(lx, 0.42, lz);
    studyGroup.add(leg);
  });

  [mats.terracotta, mats.slateBlue, mats.cream].forEach((bm, bi) => {
    const book = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.3), bm);
    book.position.set(-0.45, 0.95 + bi * 0.082, 0.05);
    book.rotation.y = bi * 0.14;
    studyGroup.add(book);
  });

  const globeStand = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.08, 16), mats.brass);
  globeStand.position.set(0.42, 0.95, 0);
  const globeSphere = new THREE.Mesh(new THREE.SphereGeometry(0.24, 20, 20), mats.mutedBlue);
  globeSphere.position.set(0.42, 1.25, 0);
  const globeRing = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.018, 8, 28), mats.brass);
  globeRing.position.set(0.42, 1.25, 0);
  globeRing.rotation.y = 0.4;
  studyGroup.add(globeStand, globeSphere, globeRing);
  animatedProps.globe = globeSphere;

  setShadow(studyGroup);
  scene.add(studyGroup);

  // =========================================================================
  // SCENE 03 SET: THE MECHANICAL ATELIER (5 interactive skill sculptures)
  // =========================================================================
  const atelierCenter = new THREE.Vector3(2.5, 0, -15.0);
  SKILL_TOTEMS.forEach((skill, idx) => {
    const angle = -0.95 + idx * 0.48;
    const radius = 2.45;
    const tx = atelierCenter.x + Math.sin(angle) * radius * 0.7;
    const tz = atelierCenter.z - Math.cos(angle) * 1.15 + (idx - 2) * 0.65;

    const totemGroup = new THREE.Group();
    totemGroup.position.set(tx, 0, tz);

    const pedBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.92, 18), mats.parchment);
    pedBase.position.y = 0.46;
    const pedCap = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.34, 0.08, 18), mats.walnut);
    pedCap.position.y = 0.94;
    totemGroup.add(pedBase, pedCap);

    const artMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(skill.color),
      roughness: 0.42,
      metalness: 0.25,
    });

    let sculpture;
    if (idx === 0) sculpture = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), artMat);
    else if (idx === 1) sculpture = new THREE.Mesh(new THREE.IcosahedronGeometry(0.3, 0), artMat);
    else if (idx === 2) sculpture = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.075, 12, 24), artMat);
    else if (idx === 3) sculpture = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 0), artMat);
    else sculpture = new THREE.Mesh(new THREE.TorusKnotGeometry(0.19, 0.055, 48, 10), artMat);
    sculpture.position.y = 1.42;

    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.016, 8, 32), mats.brass);
    halo.position.y = 1.42;

    const hitBox = new THREE.Mesh(
      new THREE.SphereGeometry(0.55, 10, 10),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitBox.position.y = 1.35;
    hitBox.userData = { interactiveType: "skill", id: skill.id };
    interactiveObjects.push(hitBox);

    totemGroup.add(sculpture, halo, hitBox);
    setShadow(totemGroup);
    scene.add(totemGroup);

    animatedProps.skillArtifacts.push({ id: skill.id, sculpture, halo, baseY: 1.42 });
  });

  // =========================================================================
  // SCENE 04 SET: SHADOW-BOX GALLERY (4 clickable project frames)
  // =========================================================================
  PROJECTS_DATA.forEach((proj, idx) => {
    const px = -3.4 + (idx % 2) * 1.65;
    const pz = -21.5 - idx * 1.05;

    const frameGroup = new THREE.Group();
    frameGroup.position.set(px, 0, pz);
    frameGroup.rotation.y = 0.34 - idx * 0.06;

    const standPole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 1.15, 12), mats.walnut);
    standPole.position.y = 0.58;
    const standBase = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.4, 0.07, 16), mats.walnut);
    standBase.position.y = 0.035;
    frameGroup.add(standPole, standBase);

    const boxOuter = new THREE.Mesh(new THREE.BoxGeometry(1.42, 1.08, 0.16), mats.walnut);
    boxOuter.position.y = 1.52;
    frameGroup.add(boxOuter);

    const plaqueTex = createPlaybillPlaqueTexture(proj.act, proj.title, proj.category, proj.color);
    const plaqueFace = new THREE.Mesh(
      new THREE.PlaneGeometry(1.26, 0.92),
      new THREE.MeshBasicMaterial({ map: plaqueTex })
    );
    plaqueFace.position.set(0, 1.52, 0.085);
    frameGroup.add(plaqueFace);

    const emblemMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(proj.color),
      roughness: 0.38,
      metalness: 0.3,
    });
    const emblem = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), emblemMat);
    emblem.position.set(0, 2.26, 0);
    frameGroup.add(emblem);
    animatedProps.projectEmblems.push({ id: proj.id, mesh: emblem });

    const hitPlane = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 1.3, 0.35),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitPlane.position.y = 1.58;
    hitPlane.userData = { interactiveType: "project", id: proj.id };
    frameGroup.add(hitPlane);
    interactiveObjects.push(hitPlane);

    setShadow(frameGroup);
    scene.add(frameGroup);
  });

  // =========================================================================
  // SCENE 05 SET: CHRONICLE LANTERN POSTS (lanterns light up at dusk)
  // =========================================================================
  [
    [2.6, -29.4],
    [3.3, -31.0],
    [2.4, -32.6],
  ].forEach(([lx, lz], idx) => {
    const postGroup = new THREE.Group();
    postGroup.position.set(lx, 0, lz);

    const step = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.72, 0.16 + idx * 0.1, 20), mats.maple);
    step.position.y = (0.16 + idx * 0.1) / 2;
    postGroup.add(step);

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 2.25, 10), mats.walnut);
    pole.position.y = 1.15;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.05, 0.05), mats.walnut);
    arm.position.set(-0.22, 2.22, 0);
    postGroup.add(pole, arm);

    const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 14), mats.warmGlow);
    lantern.scale.set(0.85, 1.15, 0.85);
    lantern.position.set(-0.44, 2.02, 0);
    postGroup.add(lantern);
    animatedProps.lanterns.push(lantern);

    const lanternLight = new THREE.PointLight(0xffb45c, 0, 6.5, 2);
    lanternLight.position.set(-0.44, 1.9, 0);
    postGroup.add(lanternLight);
    animatedProps.lanternLights.push(lanternLight);

    setShadow(postGroup);
    scene.add(postGroup);
  });

  // =========================================================================
  // SCENE 06 SET: HALL OF LAURELS (18 clickable certificate frames)
  // =========================================================================
  const hall = new THREE.Group();
  hall.position.set(-3.5, 0, -39.0);
  hall.rotation.y = 0.66;

  const hallPlinth = new THREE.Mesh(new THREE.BoxGeometry(5.3, 0.22, 1.1), mats.maple);
  hallPlinth.position.set(0, 0.11, 0.2);
  hall.add(hallPlinth);

  const hallWall = new THREE.Mesh(new THREE.BoxGeometry(5.0, 3.15, 0.18), mats.slateBlue);
  hallWall.position.set(0, 1.85, -0.1);
  hall.add(hallWall);

  const cornice = new THREE.Mesh(new THREE.BoxGeometry(5.3, 0.16, 0.34), mats.walnut);
  cornice.position.set(0, 3.48, -0.05);
  const brassStrip = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.04, 0.2), mats.brass);
  brassStrip.position.set(0, 0.36, 0.02);
  hall.add(cornice, brassStrip);

  // Title plaque on top
  const hallPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(1.9, 0.95),
    new THREE.MeshBasicMaterial({
      map: createPlaybillPlaqueTexture(
        "Act VI · Hall of Laurels",
        "Sertifikasi",
        `${CERTIFICATES_DATA.length} pencapaian`,
        "#B5893E",
        "KLIK BINGKAI UNTUK MELIHAT →"
      ),
    })
  );
  hallPlaque.position.set(0, 4.05, 0.02);
  const plaqueBoard = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.05, 0.06), mats.walnut);
  plaqueBoard.position.set(0, 4.05, -0.03);
  hall.add(plaqueBoard, hallPlaque);

  // Laurel wreath ornament
  const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.045, 10, 28, Math.PI * 1.6), mats.sage);
  wreath.position.set(2.15, 4.05, 0.02);
  wreath.rotation.z = Math.PI * 0.7;
  const wreathL = wreath.clone();
  wreathL.position.x = -2.15;
  hall.add(wreath, wreathL);

  // Frames: 6 columns x 3 rows
  const placeholderTex = createCertificatePlaceholderTexture();
  const cols = 6;
  CERTIFICATES_DATA.forEach((cert, i) => {
    const c = i % cols;
    const r = Math.floor(i / cols);
    const frame = new THREE.Group();
    frame.position.set(-2.0 + c * 0.8, 2.86 - r * 0.86, 0.04);

    const border = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.52, 0.05), r % 2 === 0 ? mats.walnut : mats.brass);
    const faceMat = new THREE.MeshBasicMaterial({ map: placeholderTex });
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.44), faceMat);
    face.position.z = 0.03;
    face.userData = { interactiveType: "certificate", id: cert.id };
    border.userData = { interactiveType: "certificate", id: cert.id };
    frame.add(border, face);
    interactiveObjects.push(face, border);
    hall.add(frame);

    animatedProps.certFrames.push({
      id: cert.id,
      image: cert.image,
      group: frame,
      faceMat,
      baseZ: 0.04,
    });
  });

  // Warm gallery light that switches on at twilight
  const hallLight = new THREE.PointLight(0xffd08a, 0, 7.5, 2);
  hallLight.position.set(0, 2.4, 1.6);
  hall.add(hallLight);
  animatedProps.hallLight = hallLight;

  setShadow(hall);
  scene.add(hall);

  // =========================================================================
  // SCENE 07 SET: CURTAIN CALL — POSTBOX, STREET LAMP & HANGING MOON
  // =========================================================================
  const finaleGroup = new THREE.Group();
  finaleGroup.position.set(0.95, 0, -46.6);

  const postPole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.075, 1.05, 12), mats.walnut);
  postPole.position.y = 0.52;
  const mailBox = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.64, 0.38), mats.terracotta);
  mailBox.position.y = 1.32;
  const mailRoof = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.28, 0.54, 16, 1, false, 0, Math.PI),
    mats.walnut
  );
  mailRoof.rotation.z = Math.PI / 2;
  mailRoof.rotation.y = Math.PI / 2;
  mailRoof.position.y = 1.64;

  const flagPivot = new THREE.Group();
  flagPivot.position.set(0.28, 1.38, 0.05);
  const flagStem = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.28, 0.03), mats.brass);
  flagStem.position.y = 0.14;
  const flagBanner = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.1, 0.16), mats.brass);
  flagBanner.position.set(0, 0.24, 0.06);
  flagPivot.add(flagStem, flagBanner);
  animatedProps.postFlag = flagPivot;

  const postHit = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 1.2, 0.7),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  postHit.position.y = 1.3;
  postHit.userData = { interactiveType: "postbox", id: "contact" };
  interactiveObjects.push(postHit);

  // Little street lamp
  const lampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 2.4, 10), mats.espresso);
  lampPole.position.set(1.1, 1.2, -0.3);
  const lampHead = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 14), mats.warmGlow);
  lampHead.position.set(1.1, 2.48, -0.3);
  const lampCap = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.16, 12), mats.espresso);
  lampCap.position.set(1.1, 2.66, -0.3);
  const finaleLight = new THREE.PointLight(0xffc27a, 0, 7, 2);
  finaleLight.position.set(1.1, 2.3, -0.1);
  animatedProps.finaleLight = finaleLight;

  finaleGroup.add(postPole, mailBox, mailRoof, flagPivot, postHit, lampPole, lampHead, lampCap, finaleLight);
  setShadow(finaleGroup);
  scene.add(finaleGroup);

  const moonGroup = new THREE.Group();
  moonGroup.position.set(-1.75, 3.15, -47.4);
  const moonOuter = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.16, 14, 32, Math.PI * 1.35), mats.warmGlow);
  moonOuter.rotation.z = 0.65;
  const moonThread = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 2.8, 6), mats.walnut);
  moonThread.position.y = 1.9;
  moonGroup.add(moonOuter, moonThread);
  scene.add(moonGroup);
  animatedProps.moon = moonGroup;

  // Floating stage dust (becomes fireflies at night)
  const dustCount = 260;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 14;
    dustPos[i * 3 + 1] = Math.random() * 5.2 + 0.3;
    dustPos[i * 3 + 2] = 3 - Math.random() * 53;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const dustPoints = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({
      color: 0xd4a65a,
      size: 0.075,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    })
  );
  scene.add(dustPoints);
  animatedProps.dustPoints = dustPoints;

  return { interactiveObjects, animatedProps };
}
