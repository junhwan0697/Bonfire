/*지금 불이 얼마나 센지는 저장하지 않고 필요할 때마다 계산, 
장작을 넣은 지 30초가 지났으면 30초만큼 줄어든 값을 공식으로 구함 */

// 불 세기 계산에 필요한 최소한의 상태
export type FuelState = {
  fuel: number; // 마지막 갱신 시점의 불 세기
  updatedAt: string; // 마지막 갱신 시각 (ISO 문자열) 나중에 DB에서 시각을 문자로 받기 때문
};

// 감쇠 상수: 이만큼 지나면 세기가 약 37%(1/e)로 줄어든다
export const DECAY_MS = 90_000;

export function currentIntensity(state: FuelState, nowMs: number): number {
  const elapsed = Math.max(0, nowMs - Date.parse(state.updatedAt));
  return state.fuel * Math.exp(-elapsed / DECAY_MS);
}
// 장작 넣기
export function applyLog(state: FuelState, nowMs: number): FuelState {
  return {
    fuel: currentIntensity(state, nowMs) + 1,
    updatedAt: new Date(nowMs).toISOString(),
  };
}
