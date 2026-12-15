// Deterministic base terrain for stars and foothills, plus a randomized
// mountain range generated in the browser. Foothills stay deterministic so the
// server and client render the same path before hydration.
const makeRand = (seed: number) => {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
};

type Rand = () => number;

const heights = (rand: Rand, base: number, variance: number) => {
  const points = Array<number>(257).fill(0);
  for (let i = 0; i <= 256; i += 16) {
    points[i] = base + (rand() - 0.5) * variance;
  }
  for (
    let step = 16, amp = variance * 0.8;
    step > 1;
    step /= 2, amp *= 0.4
  ) {
    for (let i = step / 2; i < 256; i += step) {
      points[i] =
        (points[i - step / 2] + points[i + step / 2]) / 2 +
        (rand() - 0.5) * amp;
    }
  }
  return points;
};

const path = (values: number[]) =>
  "M-50 140L" +
  values
    .map(
      (v, i) =>
        `${(-50 + (i / (values.length - 1)) * 1100).toFixed(1)} ${(100 - v).toFixed(1)}`,
    )
    .join("L") +
  "L1050 140Z";

const MOUNTAIN_FILLS = ["#69769d", "#65758c", "#57658a", "#272a40"];

const makeMountains = (rand: Rand) => {
  const layers: [base: number, variance: number][] = [
    [72, 45],
    [58, 45],
    [44, 40],
    [30, 35],
  ];
  return layers.map(([base, variance], i) => ({
    d: path(heights(rand, base, variance)),
    fill: MOUNTAIN_FILLS[i],
  }));
};

const rand = makeRand(1);

export const STARS = Array.from({ length: 140 }, () => {
  const top = 50 * rand() ** 1.6;
  return {
    left: rand() * 100,
    top,
    size: 1 + rand() * 1.5,
    brightness: (1 - top / 55) * (0.5 + rand() * 0.5),
    duration: 2 + rand() * 4,
    delay: -rand() * 6,
  };
});

export const MOUNTAINS = makeMountains(rand);
const BASE_FOOTHILLS = heights(rand, 55, 50);

const randomSeed = () => 1 + Math.floor(Math.random() * 2147483646);

// Called after mount so every visit gets a differently shaped range.
export const randomMountains = () => {
  const random = makeRand(randomSeed());
  return MOUNTAIN_FILLS.map((fill, i) => ({
    d: path(
      heights(
        random,
        66 - i * 13 + random() * 10,
        38 + random() * 20,
      ),
    ),
    fill,
  }));
};

const foothillsPathFor = (base: number[], progress: number) => {
  const average = base.reduce((total, value) => total + value, 0) / base.length;
  return (
    "M0 100L" +
    base
      .map(
        (value, i) =>
          `${((i / (base.length - 1)) * 1000).toFixed(1)} ${(
            100 -
            (value + (average - value) * progress)
          ).toFixed(1)}`,
      )
      .join("L") +
    "L1000 100Z"
  );
};

export const foothillsPath = (progress: number) =>
  foothillsPathFor(BASE_FOOTHILLS, progress);

// Called after mount; returns a stable random shape for the scroll animation.
export const randomFoothillsPath = () => {
  const random = makeRand(randomSeed());
  const base = heights(random, 45 + random() * 20, 45 + random() * 15);
  return (progress: number) => foothillsPathFor(base, progress);
};
