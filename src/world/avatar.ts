import * as THREE from "three";

export function createAvatar(): THREE.Group {
  const avatar = new THREE.Group();
  const material = new THREE.MeshStandardMaterial({ color: "#e8dcc8" });

  // 몸통 캡슐형 (반지름 0.3 가운데길이 0.6 -> 전체 높이 1.2)
  const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.3, 0.6, 4, 12),
    material,
  );
  body.position.y = 0.8;
  avatar.add(body);

  // 머리 구형
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 16), material);
  head.position.y = 1.45;
  avatar.add(head);

  return avatar;
}
