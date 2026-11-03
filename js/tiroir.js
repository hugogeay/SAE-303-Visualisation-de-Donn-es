import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { DOSSIERS } from "./dossiers.js";
import { preparerGraphique, dessinerGraphique, viderGraphique } from "./graphiques/index.js";

// ---- Dimensions du meuble (1 unité = la moitié de la hauteur de façade) ----
const LARGEUR = 4;
const HAUTEUR = 2;
const PROFONDEUR = 4.2;
const LARGEUR_DOSSIER = 3.7;
const HAUTEUR_DOS = 1.82; // dos du dossier, sans l'onglet
const HAUTEUR_ONGLET = 0.22;
const LARGEUR_ONGLET = 1.12;
const HAUTEUR_FACE = 1.64; // le rabat avant est plus court, on voit dépasser les feuilles
const INCLINAISON = -0.1; // les dossiers penchent vers le fond du tiroir

const cameraFerme = { pos: new THREE.Vector3(0, 1.1, 8), cible: new THREE.Vector3(0, 1, 0) };
const cameraOuvert = { pos: new THREE.Vector3(0, 8.5, 9), cible: new THREE.Vector3(0, 0.75, 1.75) };

const reduire = matchMedia("(prefers-reduced-motion: reduce)").matches;
const canvas = document.getElementById("canvas");
const consigne = document.getElementById("consigne");
const panneau = document.getElementById("dossier");

let renderer, scene, camera, tiroir;
const dossiers3D = [];
const etat = { ouverture: reduire ? 1 : 0 };
let survol = -1; // index du dossier survolé ou -1
let dossierOuvert = -1;
let rendreActif = true;
let dernierZ = 0;
let balancement = 0;
let affichage = Promise.resolve(""); // le dessin du graphique en cours
let boutonRetour = null;
let ressources = null; // les images, gardées pour imprimer la feuille volante
let feuilleVolante = null;
let avancementFeuille = { montee: 0, vol: 0 };
let fermeture = false;
const regard = { v: 0 };
let rendreJusqua = 0;
let derniereOuverture = -1;

function chargerTexture(chemin) {
  return new Promise((resolve, reject) => {
    new THREE.TextureLoader().load(
      chemin,
      (t) => {
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 8;
        resolve(t);
      },
      undefined,
      reject,
    );
  });
}

function creerCanvas(largeur, hauteur) {
  const c = document.createElement("canvas");
  c.width = largeur;
  c.height = hauteur;
  return [c, c.getContext("2d")];
}

function textureDeCanvas(c, couleur = true) {
  const t = new THREE.CanvasTexture(c);
  if (couleur) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// ---- La façade : la photo, avec l'étiquette écrite dans le cadre vide ----
function textureFacade(images) {
  const [c, ctx] = creerCanvas(1536, 768);
  ctx.drawImage(images.facade, 0, 0);
  const x = 552, y = 167, l = 436, h = 186;
  ctx.drawImage(images.papier, 100, 300, 500, 213, x, y, l, h);
  // ombre du cadre sur l'étiquette
  const ombre = ctx.createLinearGradient(0, y, 0, y + 26);
  ombre.addColorStop(0, "rgba(0,0,0,0.45)");
  ombre.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = ombre;
  ctx.fillRect(x, y, l, 26);
  ctx.fillStyle = "#1d1b18";
  ctx.textAlign = "center";
  ctx.font = '500 50px "IBM Plex Mono"';
  ctx.fillText("Accidents", x + l / 2, y + 82);
  ctx.fillText("1908–2009", x + l / 2, y + 146);
  return textureDeCanvas(c);
}

// Peinture sans étiquette ni poignée : le bas gauche de la façade, répété pour le meuble
function textureMetal(images) {
  const [c, ctx] = creerCanvas(440, 340);
  ctx.drawImage(images.facade, 40, 420, 300, 330, 0, 0, 440, 340);
  const t = textureDeCanvas(c);
  t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping;
  return t;
}

function boite(l, h, p, materiau, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(l, h, p), materiau);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

// ---- Le meuble, immobile, avec l'ouverture dans laquelle glisse le tiroir ----
function creerMeuble(metal) {
  const meuble = new THREE.Group();
  const carrosserie = new THREE.MeshStandardMaterial({ map: metal, metalness: 0.25, roughness: 0.62 });
  const profondeur = 5.4;
  const z = 0.08 - profondeur / 2;
  meuble.add(boite(LARGEUR + 0.36, 0.34, profondeur, carrosserie, 0, HAUTEUR + 0.19, z)); // dessus
  meuble.add(boite(LARGEUR + 0.36, 0.16, profondeur, carrosserie, 0, -0.1, z)); // dessous
  meuble.add(boite(0.16, HAUTEUR + 0.05, profondeur, carrosserie, -(LARGEUR / 2 + 0.1), HAUTEUR / 2, z));
  meuble.add(boite(0.16, HAUTEUR + 0.05, profondeur, carrosserie, LARGEUR / 2 + 0.1, HAUTEUR / 2, z));
  meuble.add(boite(LARGEUR, HAUTEUR, 0.05, new THREE.MeshStandardMaterial({ color: 0x0c0c0a }), 0, HAUTEUR / 2, z - profondeur / 2 + 0.05));
  return meuble;
}

// ---- Le tiroir : façade, fond et parois. Le point z = 0 est l'arrière de la façade ----
function creerTiroir(images, metal, fond) {
  const groupe = new THREE.Group();
  const texture = textureFacade(images);
  const face = new THREE.MeshStandardMaterial({ map: texture, bumpMap: texture, bumpScale: 0.6, metalness: 0.3, roughness: 0.55 });
  const tranche = new THREE.MeshStandardMaterial({ map: metal, metalness: 0.3, roughness: 0.55 });
  const facade = boite(LARGEUR, HAUTEUR, 0.08, [tranche, tranche, tranche, tranche, face, tranche], 0, HAUTEUR / 2, 0.04);
  groupe.add(facade);

  const interieur = new THREE.MeshStandardMaterial({ map: fond, metalness: 0.35, roughness: 0.7 });
  const zMilieu = -PROFONDEUR / 2;
  const hauteurParoi = 1.62;
  groupe.add(boite(LARGEUR - 0.04, 0.03, PROFONDEUR, interieur, 0, 0.015, zMilieu)); // fond
  groupe.add(boite(0.03, hauteurParoi, PROFONDEUR, interieur, -(LARGEUR / 2 - 0.035), hauteurParoi / 2, zMilieu));
  groupe.add(boite(0.03, hauteurParoi, PROFONDEUR, interieur, LARGEUR / 2 - 0.035, hauteurParoi / 2, zMilieu));
  groupe.add(boite(LARGEUR - 0.04, hauteurParoi, 0.03, interieur, 0, hauteurParoi / 2, -PROFONDEUR + 0.015));
  return groupe;
}

// Une face souple : assez de sommets pour pouvoir être courbée quand le dossier se soulève
function planSouple(largeur, hauteur) {
  const g = new THREE.PlaneGeometry(largeur, hauteur, 24, 12);
  g.translate(0, hauteur / 2, 0);
  g.userData.base = g.attributes.position.array.slice();
  g.userData.hauteur = hauteur;
  return g;
}

// k > 0 : le haut de la feuille part vers l'avant, et les bords restent un peu en retrait
function courber(geometrie, k) {
  const base = geometrie.userData.base;
  const pos = geometrie.attributes.position.array;
  const h = geometrie.userData.hauteur;
  for (let i = 0; i < pos.length; i += 3) {
    const v = base[i + 1] / h;
    const u = base[i] / (LARGEUR_DOSSIER / 2);
    pos[i + 2] = base[i + 2] + k * (v * v - 0.25 * u * u * v);
  }
  geometrie.attributes.position.needsUpdate = true;
  geometrie.computeVertexNormals();
}

// Le carton n'est pas le même d'un dossier à l'autre : retourné, décalé, légèrement teinté
function dessinerCarton(ctx, images, i, largeur, hauteur) {
  const retourne = i % 2 === 1;
  const image = images.dossier;
  const sh = (image.height * largeur) / hauteur > image.width ? (image.width * hauteur) / largeur : image.height;
  const sx = 0;
  const sy = ((i * 53) % Math.max(1, image.height - sh)) | 0;
  ctx.save();
  if (retourne) {
    ctx.translate(largeur, 0);
    ctx.scale(-1, 1);
  }
  ctx.filter = "saturate(0.72)";
  ctx.drawImage(image, sx, sy, image.width, sh, 0, 0, largeur, hauteur);
  ctx.filter = "none";
  ctx.restore();
  ctx.globalCompositeOperation = "multiply";
  ctx.fillStyle = ["#fff8ee", "#f3e7d6", "#fffdf6", "#efe2cf", "#fbf1e2", "#f6ead8", "#fff6e6"][i];
  ctx.fillRect(0, 0, largeur, hauteur);
  ctx.globalCompositeOperation = "source-over";
}

// Peu de lumière descend entre deux dossiers serrés : le carton s'assombrit en s'enfonçant
function assombrirVersLeBas(ctx, largeur, hauteur, depuis) {
  const ombre = ctx.createLinearGradient(0, depuis, 0, depuis + 170);
  ombre.addColorStop(0, "rgba(30,20,8,0)");
  ombre.addColorStop(1, "rgba(30,20,8,0.62)");
  ctx.fillStyle = ombre;
  ctx.fillRect(0, depuis, largeur, hauteur - depuis);
}

function positionOnglet(i) {
  return -LARGEUR_DOSSIER / 2 + 0.1 + (i % 3) * 1.2;
}

// Le dos du dossier et son onglet : le texte est écrit dans la texture, la forme dans un masque
function texturesDos(images, dossier, i) {
  const largeur = 1024;
  const echelle = largeur / LARGEUR_DOSSIER;
  const hauteurTotale = HAUTEUR_DOS + HAUTEUR_ONGLET;
  const hauteur = Math.round(hauteurTotale * echelle);
  const [c, ctx] = creerCanvas(largeur, hauteur);
  dessinerCarton(ctx, images, i, largeur, hauteur);

  const xOnglet = (positionOnglet(i) + LARGEUR_DOSSIER / 2) * echelle;
  const lOnglet = LARGEUR_ONGLET * echelle;
  const hOnglet = HAUTEUR_ONGLET * echelle;
  ctx.fillStyle = "#1d1b18";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = '500 22px "IBM Plex Mono"';
  ctx.fillText(dossier.nom, xOnglet + lOnglet / 2, hOnglet * 0.54);
  assombrirVersLeBas(ctx, largeur, hauteur, hOnglet + (HAUTEUR_DOS - HAUTEUR_FACE) * echelle);

  const [m, cm] = creerCanvas(largeur, hauteur);
  cm.fillStyle = "#000";
  cm.fillRect(0, 0, largeur, hauteur);
  cm.fillStyle = "#fff";
  cm.beginPath();
  cm.moveTo(0, hauteur);
  cm.lineTo(0, hOnglet + 6);
  cm.quadraticCurveTo(0, hOnglet, 6, hOnglet);
  cm.lineTo(xOnglet - 6, hOnglet);
  cm.quadraticCurveTo(xOnglet + 2, hOnglet, xOnglet + 6, hOnglet - 10);
  cm.lineTo(xOnglet + 12, 10);
  cm.quadraticCurveTo(xOnglet + 15, 0, xOnglet + 26, 0);
  cm.lineTo(xOnglet + lOnglet - 26, 0);
  cm.quadraticCurveTo(xOnglet + lOnglet - 15, 0, xOnglet + lOnglet - 12, 10);
  cm.lineTo(xOnglet + lOnglet - 6, hOnglet - 10);
  cm.quadraticCurveTo(xOnglet + lOnglet - 2, hOnglet, xOnglet + lOnglet + 6, hOnglet);
  cm.lineTo(largeur - 6, hOnglet);
  cm.quadraticCurveTo(largeur, hOnglet, largeur, hOnglet + 6);
  cm.lineTo(largeur, hauteur);
  cm.closePath();
  cm.fill();
  return { carte: textureDeCanvas(c), masque: textureDeCanvas(m, false) };
}

// Le rabat avant, avec le numéro tamponné en haut à droite (le grain troue l'encre)
function textureFace(images, i) {
  const largeur = 1024;
  const hauteur = Math.round((HAUTEUR_FACE / LARGEUR_DOSSIER) * largeur);
  const [c, ctx] = creerCanvas(largeur, hauteur);
  dessinerCarton(ctx, images, (i + 3) % 7, largeur, hauteur);

  const [t, ct] = creerCanvas(300, 120);
  ct.translate(150, 60);
  ct.rotate(-0.05);
  ct.strokeStyle = ct.fillStyle = "#a3262a";
  ct.lineWidth = 5;
  ct.strokeRect(-110, -36, 220, 72);
  ct.font = '500 42px "IBM Plex Mono"';
  ct.textAlign = "center";
  ct.textBaseline = "middle";
  ct.fillText(`N° ${String(i + 1).padStart(2, "0")}`, 0, 2);
  ct.setTransform(1, 0, 0, 1, 0, 0);
  ct.globalCompositeOperation = "destination-out";
  ct.drawImage(images.grain, (i * 90) % 400, (i * 70) % 300, 300, 120, 0, 0, 300, 120);
  ctx.globalAlpha = 0.85;
  ctx.drawImage(t, largeur - 210, 8, 180, 72);
  ctx.globalAlpha = 1;
  assombrirVersLeBas(ctx, largeur, hauteur, 40);
  return textureDeCanvas(c);
}

// La photo d'aperçu, tirée sur papier avec un bord blanc, et son trombone
function creerPhoto(images, image) {
  const groupe = new THREE.Group();
  const [c, ctx] = creerCanvas(800, 620);
  ctx.fillStyle = "#f4efe3";
  ctx.fillRect(0, 0, 800, 620);
  ctx.drawImage(image, 22, 22, 756, 576);
  const carte = textureDeCanvas(c);
  const papier = new THREE.Mesh(
    new THREE.PlaneGeometry(2.02, 1.566),
    new THREE.MeshStandardMaterial({ map: carte, roughness: 0.72, side: THREE.DoubleSide }),
  );
  papier.position.y = 0.783;
  papier.castShadow = true;
  papier.receiveShadow = true;
  groupe.add(papier);

  const trombone = new THREE.Mesh(
    new THREE.PlaneGeometry(0.22, 0.33),
    new THREE.MeshStandardMaterial({ map: images.trombone, alphaTest: 0.35, metalness: 0.5, roughness: 0.4 }),
  );
  trombone.position.set(-0.68, 1.49, 0.012);
  trombone.castShadow = true;
  groupe.add(trombone);
  groupe.visible = false;
  return groupe;
}

// ---- Un dossier : dos à onglet, feuilles qui dépassent, rabat avant, photo cachée dedans ----
function creerDossier(images, dossier, i) {
  const groupe = new THREE.Group();
  const { carte, masque } = texturesDos(images, dossier, i);
  const dos = planSouple(LARGEUR_DOSSIER, HAUTEUR_DOS + HAUTEUR_ONGLET);
  const matDos = new THREE.MeshStandardMaterial({
    map: carte,
    bumpMap: carte,
    bumpScale: 0.35,
    alphaMap: masque,
    alphaTest: 0.5,
    alphaToCoverage: true,
    roughness: 0.92,
    side: THREE.DoubleSide,
  });
  const meshDos = new THREE.Mesh(dos, matDos);
  meshDos.castShadow = true;
  meshDos.receiveShadow = true;
  meshDos.userData.index = i;
  groupe.add(meshDos);

  // une seconde couche plus sombre, juste derrière, donne l'épaisseur du carton
  const epaisseur = new THREE.Mesh(dos, new THREE.MeshStandardMaterial({ color: 0x8f7a58, alphaMap: masque, alphaTest: 0.5, roughness: 1 }));
  epaisseur.position.z = -0.012;
  groupe.add(epaisseur);

  const feuille = planSouple(LARGEUR_DOSSIER - 0.2, HAUTEUR_FACE + 0.11);
  const meshFeuille = new THREE.Mesh(feuille, new THREE.MeshStandardMaterial({ map: images.texPapier, color: 0xcfc6b4, roughness: 0.95, side: THREE.DoubleSide }));
  meshFeuille.position.set(i % 2 ? 0.03 : -0.03, 0, 0.012);
  meshFeuille.rotation.z = i % 2 ? 0.004 : -0.003;
  meshFeuille.castShadow = true;
  meshFeuille.receiveShadow = true;
  groupe.add(meshFeuille);

  const face = planSouple(LARGEUR_DOSSIER, HAUTEUR_FACE);
  const texFace = textureFace(images, i);
  const meshFace = new THREE.Mesh(face, new THREE.MeshStandardMaterial({ map: texFace, bumpMap: texFace, bumpScale: 0.35, roughness: 0.92, side: THREE.DoubleSide }));
  meshFace.position.z = 0.028;
  meshFace.castShadow = true;
  meshFace.receiveShadow = true;
  groupe.add(meshFace);

  const photo = creerPhoto(images, images[`photo-${dossier.id}`]);
  photo.position.set(0, 0.04, 0.02);
  groupe.add(photo);

  const zRepos = -0.42 - i * 0.54;
  groupe.position.set(0, 0.03, zRepos);
  groupe.rotation.x = INCLINAISON;
  tiroir.add(groupe);

  return {
    groupe,
    photo,
    meshDos,
    geometries: [dos, feuille, face],
    zRepos,
    a: { levee: 0, courbure: 0, bascule: 0, photo: 0 }, // valeurs animées par GSAP
    courbureAppliquee: 0,
  };
}

// Vrai seulement sur le carton : le coin vide à côté de l'onglet ne doit pas capter le survol
function dansLaForme(i, uv) {
  const y = uv.y * (HAUTEUR_DOS + HAUTEUR_ONGLET);
  if (y <= HAUTEUR_DOS) return true;
  const x = uv.x * LARGEUR_DOSSIER - LARGEUR_DOSSIER / 2;
  const debut = positionOnglet(i);
  return x >= debut && x <= debut + LARGEUR_ONGLET;
}

const raycaster = new THREE.Raycaster();
const pointeur = new THREE.Vector2();

function dossierSousPointeur(e) {
  const r = canvas.getBoundingClientRect();
  pointeur.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  raycaster.setFromCamera(pointeur, camera);
  const cibles = dossiers3D.flatMap((d) => (d.photo.visible ? [d.meshDos, d.photo.children[0]] : [d.meshDos]));
  for (const hit of raycaster.intersectObjects(cibles, false)) {
    const dossierPhoto = dossiers3D.findIndex((d) => d.photo.children[0] === hit.object);
    if (dossierPhoto !== -1) return dossierPhoto;
    const i = hit.object.userData.index;
    if (dansLaForme(i, hit.uv)) return i;
  }
  return -1;
}

// Le dossier survolé monte et se courbe, sa photo sort, ceux de devant s'écartent
function choisirSurvol(i) {
  if (i === survol) return;
  survol = i;
  reveiller();
  canvas.style.cursor = i === -1 ? "" : "pointer";
  // plus le dossier est au fond, plus la caméra recule : sa photo reste dans le cadre
  gsap.to(regard, { v: i === -1 ? 0 : i / 6, duration: reduire ? 0 : 0.7, ease: "power2.out", overwrite: true });
  dossiers3D.forEach((d, j) => {
    const actif = j === i;
    if (actif) d.photo.visible = true;
    gsap.to(d.a, {
      levee: actif ? 0.34 : 0,
      courbure: actif ? 0.16 : 0,
      bascule: i !== -1 && j < i ? 0.12 - (i - j - 1) * 0.02 : 0,
      duration: reduire ? 0 : 0.55,
      ease: "power3.out",
      overwrite: "auto",
    });
    gsap.to(d.a, {
      photo: actif ? 1 : 0,
      duration: reduire ? 0 : actif ? 0.7 : 0.35,
      ease: actif ? "back.out(1.2)" : "power2.in",
      overwrite: false,
      onComplete: () => {
        if (d.a.photo === 0) d.photo.visible = false;
      },
    });
  });
}

// ---- La page qui sort du dossier : une feuille 3D, imprimée comme le haut du rapport ----
const DISTANCE_FEUILLE = 3; // devant la caméra, assez près pour passer devant tout le meuble
const vecteur = new THREE.Vector3();
const quaternionDossier = new THREE.Quaternion();
const quaternionPenche = new THREE.Quaternion();
const AXE_Z = new THREE.Vector3(0, 0, 1);

function creerFeuilleVolante() {
  const geometrie = new THREE.PlaneGeometry(1, 1, 20, 20);
  geometrie.userData.base = geometrie.attributes.position.array.slice();
  const materiau = new THREE.MeshStandardMaterial({
    roughness: 1,
    envMapIntensity: 0,
    emissive: 0xffffff,
    toneMapped: false, // à l'arrivée, la feuille doit avoir exactement les couleurs de la page
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geometrie, materiau);
  mesh.castShadow = true;
  mesh.frustumCulled = false;
  mesh.visible = false;
  scene.add(mesh);
  return mesh;
}

// Le papier ondule : le haut part vers l'avant et un coin prend un peu d'avance
function courberFeuille(k) {
  const g = feuilleVolante.geometry;
  const base = g.userData.base;
  const pos = g.attributes.position.array;
  for (let i = 0; i < pos.length; i += 3) {
    const x = base[i];
    const v = base[i + 1] + 0.5;
    pos[i + 2] = k * (v * v - 0.5 * x * x + 0.35 * x * v);
  }
  g.attributes.position.needsUpdate = true;
  g.computeVertexNormals();
}

// Dessine sur la feuille ce que le rapport affichera au même endroit : le passage de l'une
// à l'autre ne se voit pas. Les positions sont lues sur le panneau déjà rempli (et invisible).
function imprimerFeuille() {
  const echelle = Math.min(devicePixelRatio, 2);
  const largeur = panneau.clientWidth;
  const hauteur = panneau.clientHeight;
  const [c, ctx] = creerCanvas(Math.round(largeur * echelle), Math.round(hauteur * echelle));
  ctx.scale(echelle, echelle);

  // même cadrage que le « center / cover » du CSS
  ctx.fillStyle = "#f2e8d2";
  ctx.fillRect(0, 0, largeur, hauteur);
  const p = ressources.papier;
  const zoom = Math.max(largeur / p.width, hauteur / p.height);
  ctx.drawImage(p, (largeur - p.width * zoom) / 2, (hauteur - p.height * zoom) / 2, p.width * zoom, p.height * zoom);

  // le tampon
  const ref = document.getElementById("dossier-ref");
  const boite = ref.getBoundingClientRect();
  const l = ref.offsetWidth;
  const h = ref.offsetHeight;
  const [t, ct] = creerCanvas(l * echelle, h * echelle);
  ct.scale(echelle, echelle);
  ct.strokeStyle = ct.fillStyle = "#a3262a";
  ct.lineWidth = 4;
  ct.strokeRect(1, 1, l - 2, h - 2);
  ct.font = '500 14px "IBM Plex Mono"';
  ct.textBaseline = "middle";
  ct.fillText(ref.textContent, 12, h / 2 + 1);
  ct.globalCompositeOperation = "destination-out";
  ct.drawImage(ressources.grain, 0, 0, 260, 260 * (ressources.grain.height / ressources.grain.width));
  ctx.save();
  ctx.translate(boite.left + boite.width / 2, boite.top + boite.height / 2);
  ctx.rotate((-2 * Math.PI) / 180);
  ctx.drawImage(t, -l / 2, -h / 2, l, h);
  ctx.restore();

  // le titre, coupé aux mêmes endroits que dans la page
  const titre = document.getElementById("dossier-titre");
  const style = getComputedStyle(titre);
  const hauteurLigne = parseFloat(style.lineHeight);
  const cadreTitre = titre.getBoundingClientRect();
  ctx.font = `${style.fontWeight} ${style.fontSize} "IBM Plex Mono"`;
  ctx.fillStyle = "#1d1b18";
  ctx.textBaseline = "middle";
  let ligne = "";
  let y = cadreTitre.top + hauteurLigne / 2;
  titre.textContent.split(" ").forEach((mot) => {
    const essai = ligne ? `${ligne} ${mot}` : mot;
    if (ctx.measureText(essai).width > cadreTitre.width && ligne) {
      ctx.fillText(ligne, cadreTitre.left, y);
      y += hauteurLigne;
      ligne = mot;
    } else {
      ligne = essai;
    }
  });
  ctx.fillText(ligne, cadreTitre.left, y);

  // la photo et son trombone, inclinés comme dans la page
  const photo = document.getElementById("dossier-photo");
  const cadrePhoto = photo.getBoundingClientRect();
  ctx.save();
  ctx.translate(cadrePhoto.left + cadrePhoto.width / 2, cadrePhoto.top + cadrePhoto.height / 2);
  ctx.rotate((-1.5 * Math.PI) / 180);
  const lp = photo.offsetWidth;
  const hp = photo.offsetHeight;
  ctx.shadowColor = "rgba(29,27,24,0.3)";
  ctx.shadowBlur = 10 * echelle;
  ctx.shadowOffsetY = 2 * echelle;
  ctx.fillStyle = "#f7f2e6";
  ctx.fillRect(-lp / 2, -hp / 2, lp, hp);
  ctx.shadowColor = "transparent";
  ctx.drawImage(photo, -lp / 2 + 8, -hp / 2 + 8, lp - 16, hp - 16);
  const clip = document.querySelector(".dossier__trombone");
  ctx.drawImage(ressources.trombone.image, -lp / 2 + 18, -hp / 2 - 22, clip.offsetWidth, clip.offsetHeight);
  ctx.restore();

  const carte = textureDeCanvas(c);
  const m = feuilleVolante.material;
  m.map?.dispose();
  m.map = carte;
  m.emissiveMap = carte;
  m.needsUpdate = true;
}

// Place la feuille selon l'avancement : montee (elle sort du dossier), vol (elle vient remplir l'écran)
function poserFeuille(d, { montee, vol }) {
  const moitie = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const hauteurFinale = 2 * DISTANCE_FEUILLE * moitie;
  const largeurFinale = hauteurFinale * camera.aspect;
  // dans le dossier, elle est réduite pour tenir entre les deux rabats
  const reduction = Math.min(3.4 / largeurFinale, 1.68 / hauteurFinale);
  const l = largeurFinale * reduction;
  const h = hauteurFinale * reduction;

  d.groupe.updateWorldMatrix(true, false);
  d.groupe.getWorldQuaternion(quaternionDossier);
  const depart = d.groupe.localToWorld(vecteur.set(0, 0.04 + h / 2 + montee * h * 0.82, 0.018)).clone();
  const arrivee = camera.getWorldDirection(vecteur).multiplyScalar(DISTANCE_FEUILLE).add(camera.position);
  feuilleVolante.position.lerpVectors(depart, arrivee, vol);
  // elle s'envole en arc : elle monte d'abord avant de venir vers l'œil
  feuilleVolante.position.y += Math.sin(Math.PI * vol) * 0.5;

  feuilleVolante.quaternion.slerpQuaternions(quaternionDossier, camera.quaternion, vol);
  quaternionPenche.setFromAxisAngle(AXE_Z, Math.sin(Math.PI * vol) * -0.09);
  feuilleVolante.quaternion.multiply(quaternionPenche);
  feuilleVolante.scale.set(THREE.MathUtils.lerp(l, largeurFinale, vol), THREE.MathUtils.lerp(h, hauteurFinale, vol), 1);

  courberFeuille(montee * (1 - vol) * 0.1 + Math.sin(Math.PI * vol) * 0.34);

  // d'abord éclairée comme le meuble, puis ses couleurs exactes pour rejoindre la page
  const m = feuilleVolante.material;
  m.emissiveIntensity = vol * vol;
  m.color.setScalar(1 - vol * vol);
}

async function ouvrirDossier(i) {
  if (dossierOuvert !== -1) return;
  dossierOuvert = i;
  document.documentElement.style.overflow = "hidden";
  document.body.classList.add("dossier-actif");
  const contenu = await preparerGraphique(DOSSIERS[i].graphique);
  await remplirPanneau(i, contenu);
  if (!renderer || reduire) return montrerPanneau(i, contenu);

  choisirSurvol(i);
  const d = dossiers3D[i];
  gsap.to(d.a, { photo: 0, duration: 0.2, ease: "power2.in", overwrite: "auto", onComplete: () => (d.photo.visible = false) });
  imprimerFeuille();
  avancementFeuille = { montee: 0, vol: 0 };
  poserFeuille(d, avancementFeuille);
  feuilleVolante.visible = true;
  gsap
    .timeline({ onUpdate: () => (reveiller(), poserFeuille(d, avancementFeuille)), onComplete: () => montrerPanneau(i, contenu) })
    .to(avancementFeuille, { montee: 1, duration: 0.6, ease: "power2.out" }, 0.1)
    .to(avancementFeuille, { vol: 1, duration: 0.85, ease: "power3.inOut" }, 0.55);
}

// Remplit le rapport sans le montrer : il faut connaître ses positions pour imprimer la feuille
async function remplirPanneau(i, contenu) {
  const d = DOSSIERS[i];
  document.getElementById("dossier-ref").textContent = `N° ${String(i + 1).padStart(2, "0")} · ${d.nom}`;
  document.getElementById("dossier-titre").textContent = d.titre;
  document.getElementById("dossier-texte").textContent = contenu.texte;
  const photo = document.getElementById("dossier-photo");
  photo.src = `media/web/photo-${d.id}.webp`;
  await photo.decode().catch(() => {});
  panneau.style.visibility = "hidden";
  panneau.hidden = false;
  panneau.scrollTop = 0;
}

function montrerPanneau(i, contenu) {
  panneau.style.visibility = "";
  rendreActif = false;
  feuilleVolante && (feuilleVolante.visible = false);
  // ce que la feuille n'avait pas encore : le texte, le graphique, le bouton
  gsap.fromTo(
    "#dossier-texte, #dossier-graphique, .dossier__photo figcaption, #fermer",
    { opacity: 0 },
    { opacity: 1, duration: reduire ? 0 : 0.45, stagger: reduire ? 0 : 0.07 },
  );
  document.getElementById("fermer").focus();
  affichage = dessinerGraphique(document.getElementById("dossier-graphique"), contenu);
}

function fermerDossier() {
  // pendant le vol de la feuille, le rapport n'est pas encore là : Échap attend qu'il arrive
  if (dossierOuvert === -1 || panneau.hidden || panneau.style.visibility === "hidden" || fermeture) return;
  fermeture = true;
  const i = dossierOuvert;
  // on attend la fin du dessin : Plotly n'accepte pas d'être vidé en plein travail
  affichage.finally(() => viderGraphique(document.getElementById("dossier-graphique")));
  const fin = () => {
    document.documentElement.style.overflow = "";
    document.body.classList.remove("dossier-actif");
    dossierOuvert = -1;
    fermeture = false;
    boutonRetour?.focus({ preventScroll: true });
    boutonRetour = null;
  };
  if (!renderer || reduire) {
    panneau.hidden = true;
    return fin();
  }

  // la feuille prend la place du rapport (en haut de page), puis repart dans son dossier
  const d = dossiers3D[i];
  panneau.scrollTop = 0;
  rendreActif = true;
  poserFeuille(d, avancementFeuille);
  feuilleVolante.visible = true;
  reveiller();
  boucle();
  panneau.hidden = true;
  gsap
    .timeline({
      onUpdate: () => (reveiller(), poserFeuille(d, avancementFeuille)),
      onComplete: () => {
        feuilleVolante.visible = false;
        choisirSurvol(-1);
        fin();
      },
    })
    .to(avancementFeuille, { vol: 0, duration: 0.75, ease: "power3.inOut" }, 0)
    .to(avancementFeuille, { montee: 0, duration: 0.5, ease: "power2.in" }, 0.6);
}

// ---- Liste des dossiers : clavier, lecteurs d'écran, tactile ----
function creerListe() {
  const liste = document.getElementById("liste");
  DOSSIERS.forEach((d, i) => {
    const li = document.createElement("li");
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = d.nom;
    b.addEventListener("click", () => {
      boutonRetour = b; // au clavier, on revient sur ce bouton en refermant
      ouvrirDossier(i);
    });
    b.addEventListener("focus", () => {
      if (!renderer) return;
      // arriver au clavier sur un dossier amène à la fin de l'ouverture du tiroir
      allerAuTiroirOuvert();
      choisirSurvol(i);
    });
    b.addEventListener("blur", () => renderer && dossierOuvert === -1 && choisirSurvol(-1));
    li.append(b);
    liste.append(li);
  });
}

function allerAuTiroirOuvert() {
  const scene3D = document.getElementById("scene");
  const fin = scene3D.offsetTop + scene3D.offsetHeight - innerHeight;
  if (scrollY < fin - 2) scrollTo({ top: fin, behavior: reduire ? "auto" : "smooth" });
}

// ---- Boucle : la position du défilement pilote le tiroir et la caméra ----
const posCamera = new THREE.Vector3();
const cibleCamera = new THREE.Vector3();

function adoucir(t) {
  return t * t * (3 - 2 * t);
}

function appliquer() {
  const t = etat.ouverture;
  // le tiroir sort pendant les 3/4 du défilement, la caméra monte jusqu'au bout
  tiroir.position.z = PROFONDEUR * adoucir(Math.min(1, t / 0.75));
  const tc = adoucir(t);
  posCamera.lerpVectors(cameraFerme.pos, cameraOuvert.pos, tc);
  cibleCamera.lerpVectors(cameraFerme.cible, cameraOuvert.cible, tc);
  posCamera.z -= regard.v * 0.7;
  cibleCamera.z -= regard.v * 0.7;
  // écran étroit : on recule pour garder toute la largeur du tiroir
  const recul = THREE.MathUtils.lerp(Math.max(1, 1.5 / camera.aspect), Math.max(1.12, 0.95 / camera.aspect), tc);
  posCamera.sub(cibleCamera).multiplyScalar(recul).add(cibleCamera);
  camera.position.copy(posCamera);
  camera.lookAt(cibleCamera);

  // les dossiers ont de l'inertie : ils basculent quand le tiroir accélère
  const vitesse = tiroir.position.z - dernierZ;
  dernierZ = tiroir.position.z;
  balancement += (THREE.MathUtils.clamp(vitesse * 1.6, -0.1, 0.1) - balancement) * 0.08;

  const ouvert = t > 0.97;
  document.body.classList.toggle("tiroir-ouvert", ouvert);
  consigne.textContent = ouvert ? "Survolez un dossier, cliquez pour l'ouvrir" : "Faites défiler pour tirer le tiroir";
  if (!ouvert && survol !== -1 && dossierOuvert === -1) choisirSurvol(-1);

  dossiers3D.forEach((d, i) => {
    if (Math.abs(d.a.courbure - d.courbureAppliquee) > 0.0005) {
      d.geometries.forEach((g) => courber(g, d.a.courbure));
      d.courbureAppliquee = d.a.courbure;
    }
    d.groupe.position.y = 0.03 + d.a.levee;
    d.groupe.rotation.x = INCLINAISON + d.a.bascule - balancement * (1 + (i % 3) * 0.25);
    // la photo sort du dossier et se couche vers l'arrière pour faire face à la caméra
    // (elle monte au-dessus de l'onglet, sinon elle traverserait le dossier suivant)
    d.photo.position.y = 0.04 + d.a.photo * 1.66;
    d.photo.rotation.x = d.a.photo * -0.7;
    d.photo.position.z = 0.02 + d.a.photo * 0.06;
  });
}

// On ne dessine que si quelque chose bouge : une scène immobile ne fait pas chauffer l'ordinateur
function reveiller() {
  rendreJusqua = performance.now() + 1600;
}

function boucle() {
  if (!rendreActif) return;
  if (etat.ouverture !== derniereOuverture) {
    derniereOuverture = etat.ouverture;
    reveiller();
  }
  if (performance.now() > rendreJusqua) return;
  appliquer();
  renderer.render(scene, camera);
}

function redimensionner() {
  const { clientWidth: l, clientHeight: h } = canvas;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(l, h, false);
  camera.aspect = l / h;
  camera.updateProjectionMatrix();
  reveiller();
}

async function demarrer() {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap; // c'est ce mode qui tient compte de shadow.radius
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1;

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.42;

  const noms = ["facade", "papier", "dossier", "grain", "trombone", "fond-tiroir", ...DOSSIERS.map((d) => `photo-${d.id}`)];
  const [textures] = await Promise.all([
    Promise.all(noms.map((n) => chargerTexture(`media/web/${n}.webp`))),
    document.fonts.load('500 40px "IBM Plex Mono"'),
  ]);
  const images = {};
  noms.forEach((n, i) => (images[n] = textures[i].image));
  // ces deux-là restent des textures : elles vont directement sur un matériau
  images.texPapier = textures[noms.indexOf("papier")];
  images.trombone = textures[noms.indexOf("trombone")];
  ressources = images;
  feuilleVolante = creerFeuilleVolante();

  const fond = textures[noms.indexOf("fond-tiroir")];
  const metal = textureMetal(images);
  scene.add(creerMeuble(metal));
  tiroir = creerTiroir(images, metal, fond);
  scene.add(tiroir);
  DOSSIERS.forEach((d, i) => dossiers3D.push(creerDossier(images, d, i)));

  // le meuble est posé sur un plan invisible qui ne garde que les ombres
  const sol = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: 0.2 }));
  sol.rotation.x = -Math.PI / 2;
  sol.position.y = -0.18;
  sol.receiveShadow = true;
  scene.add(sol);

  // une lampe de bureau en haut à gauche, comme la lumière des photos
  const lampe = new THREE.SpotLight(0xfff1dd, 400, 0, 0.62, 0.7, 2);
  lampe.position.set(-2.6, 11, 5.5);
  lampe.target.position.set(0, 0.6, 2.2);
  lampe.castShadow = true;
  lampe.shadow.mapSize.set(2048, 2048);
  lampe.shadow.bias = -0.0004;
  lampe.shadow.normalBias = 0.015;
  lampe.shadow.radius = 7;
  scene.add(lampe, lampe.target);
  scene.add(new THREE.HemisphereLight(0xfff6e8, 0x6a5d48, 0.5));

  redimensionner();
  addEventListener("resize", redimensionner);

  if (reduire) {
    document.getElementById("scene").style.height = "100vh";
  } else {
    gsap.registerPlugin(ScrollTrigger);
    gsap.to(etat, {
      ouverture: 1,
      ease: "none",
      scrollTrigger: { trigger: "#scene", start: "top top", end: "bottom bottom", scrub: 0.8 },
    });
  }

  canvas.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch" || etat.ouverture < 0.97 || dossierOuvert !== -1) return;
    choisirSurvol(dossierSousPointeur(e));
  });
  canvas.addEventListener("pointerleave", () => dossierOuvert === -1 && choisirSurvol(-1));
  canvas.addEventListener("click", (e) => {
    if (etat.ouverture < 0.97) return;
    const i = dossierSousPointeur(e);
    if (i !== -1) ouvrirDossier(i);
  });

  // sur une machine lente, l'animation saute des images plutôt que de durer plus longtemps
  gsap.ticker.lagSmoothing(0);
  gsap.ticker.add(boucle);
  boucle();
  document.getElementById("chargement").remove();
}

creerListe();
preparerGraphique(DOSSIERS[0].graphique); // lit le fichier dès maintenant : la feuille partira sans attendre
document.getElementById("fermer").addEventListener("click", fermerDossier);
addEventListener("keydown", (e) => {
  if (e.key === "Escape") fermerDossier();
});

demarrer().catch((erreur) => {
  // Sans WebGL ou sans images : la liste des dossiers reste utilisable
  console.error(erreur);
  renderer = null;
  document.documentElement.classList.add("sans-3d");
  document.getElementById("chargement")?.remove();
});
