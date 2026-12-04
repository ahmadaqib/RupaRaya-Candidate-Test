import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const JARAK_KOLOM = 2.2;
const JARAK_BARIS = 3;
const LEBAR_RAK = 1.6;
const DALAM_RAK = 2;
const TINGGI_RANGKA = 0.3;
const TINGGI_MUATAN_MAKS = 1.8;
const BATAS_GESER_KLIK = 5;

const WARNA_RANGKA = 0x9aa1ab;
const WARNA_HABIS = 0xe5484d;
const WARNA_MENIPIS = 0xf5b70a;
const WARNA_AMAN = 0x30a46c;

let renderer;
let scene;
let camera;
let controls;
let objekRak = [];
let muatanRak = [];
let callbackPilihRak = () => {};

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const posisiTekan = { x: 0, y: 0 };

const waktuFrame = [];
let waktuSebelumnya = performance.now();

export function buatScene(container) {
  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  container.appendChild(renderer.domElement);

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf3f5f8);

  camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.5, 1000);
  camera.position.set(0, 95, 120);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.maxPolarAngle = Math.PI / 2.1;
  controls.minDistance = 5;
  controls.maxDistance = 300;

  tambahLampu();
  tambahLantai();
  pasangKlik(renderer.domElement);

  window.addEventListener('resize', () => {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });

  renderer.setAnimationLoop(render);
}

function tambahLampu() {
  scene.add(new THREE.HemisphereLight(0xffffff, 0xb0b4ba, 1.4));

  const matahari = new THREE.DirectionalLight(0xffffff, 2);
  matahari.position.set(40, 80, 30);
  matahari.castShadow = true;
  matahari.shadow.mapSize.set(2048, 2048);
  matahari.shadow.camera.left = -80;
  matahari.shadow.camera.right = 80;
  matahari.shadow.camera.top = 80;
  matahari.shadow.camera.bottom = -80;
  matahari.shadow.camera.far = 250;
  scene.add(matahari);
}

function tambahLantai() {
  const lantai = new THREE.Mesh(
    new THREE.PlaneGeometry(400, 400),
    new THREE.MeshStandardMaterial({ color: 0xc9ccd1, roughness: 1 }),
  );
  lantai.rotation.x = -Math.PI / 2;
  lantai.receiveShadow = true;
  scene.add(lantai);
}

function warnaMuatan(rak) {
  if (rak.stok === 0) return WARNA_HABIS;
  if (rak.stok < rak.kapasitas * 0.25) return WARNA_MENIPIS;
  return WARNA_AMAN;
}

export function tampilkanRak(rakList) {
  for (const obj of objekRak) scene.remove(obj);
  objekRak = [];
  muatanRak = [];

  const maksKolom = Math.max(...rakList.map((r) => r.kolom));
  const maksBaris = Math.max(...rakList.map((r) => r.baris));
  const geserX = ((maksKolom + 1) * JARAK_KOLOM) / 2;
  const geserZ = ((maksBaris + 1) * JARAK_BARIS) / 2;

  for (const rak of rakList) {
    const x = rak.kolom * JARAK_KOLOM - geserX;
    const z = rak.baris * JARAK_BARIS - geserZ;

    const rangka = new THREE.Mesh(
      new THREE.BoxGeometry(LEBAR_RAK, TINGGI_RANGKA, DALAM_RAK),
      new THREE.MeshStandardMaterial({ color: WARNA_RANGKA, roughness: 0.8 }),
    );
    rangka.position.set(x, TINGGI_RANGKA / 2, z);
    rangka.castShadow = true;
    rangka.receiveShadow = true;

    const tinggi = Math.max(0.2, (rak.stok / rak.kapasitas) * TINGGI_MUATAN_MAKS);
    const muatan = new THREE.Mesh(
      new THREE.BoxGeometry(LEBAR_RAK * 0.85, 1, DALAM_RAK * 0.85),
      new THREE.MeshStandardMaterial({ color: warnaMuatan(rak), roughness: 0.6 }),
    );
    muatan.scale.y = tinggi;
    muatan.position.set(x, TINGGI_RANGKA + tinggi / 2, z);
    muatan.castShadow = true;
    muatan.receiveShadow = true;
    muatan.userData.rak = rak;

    scene.add(rangka, muatan);
    objekRak.push(rangka, muatan);
    muatanRak.push(muatan);
  }
}

function pasangKlik(kanvas) {
  kanvas.addEventListener('pointerdown', (event) => {
    posisiTekan.x = event.clientX;
    posisiTekan.y = event.clientY;
  });

  kanvas.addEventListener('pointerup', (event) => {
    const geser = Math.hypot(event.clientX - posisiTekan.x, event.clientY - posisiTekan.y);
    if (geser >= BATAS_GESER_KLIK) return;

    const kotak = kanvas.getBoundingClientRect();
    pointer.x = ((event.clientX - kotak.left) / kotak.width) * 2 - 1;
    pointer.y = -((event.clientY - kotak.top) / kotak.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);

    const kena = raycaster.intersectObjects(muatanRak, false)[0];
    if (kena) callbackPilihRak(kena.object.userData.rak);
  });
}

export function saatRakDipilih(callback) {
  callbackPilihRak = callback;
}

function render() {
  const sekarang = performance.now();
  waktuFrame.push(sekarang - waktuSebelumnya);
  if (waktuFrame.length > 60) waktuFrame.shift();
  waktuSebelumnya = sekarang;

  controls.update();
  renderer.render(scene, camera);
}

export function infoRender() {
  const rataRata = waktuFrame.reduce((a, b) => a + b, 0) / (waktuFrame.length || 1);
  return {
    fps: rataRata > 0 ? 1000 / rataRata : 0,
    drawCall: renderer.info.render.calls,
    geometri: renderer.info.memory.geometries,
  };
}
