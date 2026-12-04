import { describe, it, expect } from "vitest";
import { currentIntensity, applyLog, DECAY_MS } from "../../src/fire/intensity";

const start = { fuel: 10, updatedAt: "2026-12-03T00:00:00.000Z" };
const t0 = Date.parse(start.updatedAt);

describe("currentIntensity", () => {
  it("갱신 직후에는 fuel 그대로다", () => {
    expect(currentIntensity(start, t0)).toBe(10);
  });

  it("시간이 지나면 줄어든다", () => {
    expect(currentIntensity(start, t0 + 10_000)).toBeLessThan(10);
  });

  it("감쇠 상수만큼 지나면 약 37%(1/e)가 된다", () => {
    expect(currentIntensity(start, t0 + DECAY_MS)).toBeCloseTo(10 / Math.E);
  });

  it("아무리 오래 지나도 음수가 되지 않는다", () => {
    expect(
      currentIntensity(start, t0 + DECAY_MS * 1000),
    ).toBeGreaterThanOrEqual(0);
  });

  it("시계가 틀려 과거 시각이 들어와도 fuel보다 커지지 않는다", () => {
    expect(currentIntensity(start, t0 - 60_000)).toBe(10);
  });
});

describe("applyLog", () => {
  it("장작을 넣으면 지금 세기보다 1 커지고 시각이 갱신된다", () => {
    const now = t0 + 30_000;
    const next = applyLog(start, now);
    expect(next.fuel).toBeCloseTo(currentIntensity(start, now) + 1);
    expect(Date.parse(next.updatedAt)).toBe(now);
  });
});
