import * as THREE from "three";
import { buildScene } from "./scene";
import { createAvatar } from "./avatar";

export function createWorld(container: HTMLElement) {
  // ① 준비: 무대, 카메라, 렌더러
  const scene = buildScene();

  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  // ② 캐릭터: 불 앞 5m에 세우기
  const me = createAvatar();
  me.position.set(0, 0, 5);
  scene.add(me);

  // ③ 화면 크기가 바뀌면 렌더러와 카메라를 맞춘다
  function resize() {
    const width = container.clientWidth;
    const height = container.clientHeight;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  resize();

  // ④ 렌더 루프: 매 프레임 카메라를 맞추고 다시 그린다
  let frameId = 0;
  function render() {
    camera.position.set(me.position.x, 6, me.position.z + 8);
    camera.lookAt(me.position.x, 1, me.position.z);
    renderer.render(scene, camera);
    frameId = requestAnimationFrame(render);
  }
  render();

  // ⑤ 정리: 루프를 멈추고 자원을 돌려준다
  function dispose() {
    cancelAnimationFrame(frameId);
    resizeObserver.disconnect();
    renderer.dispose();
    renderer.domElement.remove();
  }

  return { dispose };
}
