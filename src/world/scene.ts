import * as THREE from "three";
import { FIRE_STONE_RADIUS, YARD_RADIUS } from "./constants";

export function buildScene(): THREE.Scene {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#0b1020");
  scene.fog = new THREE.Fog("#0b1020", 15, 35);

  const moonlight = new THREE.HemisphereLight("#8fa6d8", "#1a1f14", 0.8);
  scene.add(moonlight);

  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(YARD_RADIUS, 64),
    new THREE.MeshStandardMaterial({ color: "#2f4a2a" }),
  );
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  const stoneGeometry = new THREE.DodecahedronGeometry(0.25);
  const stoneMaterial = new THREE.MeshStandardMaterial({ color: "#6b6b6b" });
  const STONE_COUNT = 8;

  for (let i = 0; i < STONE_COUNT; i++) {
    const angle = (i / STONE_COUNT) * Math.PI * 2;
    const stone = new THREE.Mesh(stoneGeometry, stoneMaterial);

    stone.position.set(
      Math.cos(angle) * FIRE_STONE_RADIUS,
      0.15,
      Math.sin(angle) * FIRE_STONE_RADIUS,
    );
    scene.add(stone);
  }

  // 임시 불: 주황 원뿔 (2주차에 파티클로 바꾼다)
  const flame = new THREE.Mesh(
    new THREE.ConeGeometry(0.4, 1, 16),
    new THREE.MeshBasicMaterial({ color: "#ff8a2a" }),
  );
  flame.position.y = 0.5;
  scene.add(flame);

  // 불빛: 한 점에서 사방으로 퍼지는 빛
  const fireLight = new THREE.PointLight("#ff9a3c", 40, 20);
  fireLight.position.y = 1;
  scene.add(fireLight);

  return scene;
}
