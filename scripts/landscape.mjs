// Draw one pixel at a time so both devices can show the same responsive scene.
import sharp from "sharp";
const w = 300,
  h = 172,
  pixels = Buffer.alloc(w * h * 3);
for (const mobile of [false, true]) {
  let seed = 53;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function rect(x, y, width, height, color) {
    const rgb = parseInt(color, 16);
    for (
      let j = Math.max(0, Math.round(y));
      j < Math.min(h, Math.round(y) + height);
      j++
    )
      for (
        let i = Math.max(0, Math.round(x));
        i < Math.min(w, Math.round(x) + width);
        i++
      )
        pixels.writeUIntBE(rgb, (j * w + i) * 3, 3);
  }
  for (let y = 0; y < h; y++)
    rect(
      0,
      y,
      w,
      1,
      [
        "8b7aef",
        "a18cf7",
        "b9a0ff",
        "c9adff",
        "debcff",
        "f7cded",
        "ffdbca",
        "ffe4bb",
        "f4b4df",
        "d29afd",
        "ae85f4",
        "9877ee",
        "7865e0",
      ][Math.floor(y / 14)] || "7260d5",
    );
  for (let i = 0; i < 100; i++) {
    let x = rand() * w,
      y = rand() * 64;
    rect(x, y, 1, 1, "fff8eb");
    if (i % 12 === 0) {
      rect(x - 1, y, 3, 1, "fff8eb");
      rect(x, y - 1, 1, 3, "fff8eb");
    }
  }
  for (let y = -19; y <= 19; y++) {
    let r = Math.round(Math.sqrt(375 - y * y) * (mobile ? 1.94 : 1));
    rect(152 - r, 68 + y, r * 2, 1, "fff5c8");
  }
  for (let [x, y, k] of [
    [8, 39, 69],
    [72, 60, 44],
    [192, 46, 48],
    [222, 27, 71],
    [105, 26, 23],
    [165, 75, 76],
    [0, 71, 80],
  ]) {
    for (let i = 0; i < k; i++) {
      let t = i / k,
        a = Math.floor(
          (Math.sin(t * 3.14) ** 2 *
            (0.6 + 0.27 * Math.sin(12 * t) + 0.13 * Math.sin(31 * t)) *
            k) /
            5,
        );
      rect(x + i, y - a, 1, a + 1, "ffe1ed");
    }
    rect(x - 8, y + 3, k * 0.6, 1, "ffdaea");
  }
  function ridge(points, light, dark, base) {
    let noise = 0;
    for (let j = 1; j < points.length; j++) {
      let [x0, y0] = points[j - 1],
        [x1, y1] = points[j];
      for (let x = x0; x < x1; x++) {
        noise = noise * 0.78 + (rand() - 0.5) * 2.8;
        let y = Math.round(y0 + ((y1 - y0) * (x - x0)) / (x1 - x0) + noise);
        rect(x, y, 1, base - y, dark);
        if (y1 < y0)
          rect(
            x,
            y,
            1,
            Math.min(
              base - y,
              Math.abs(noise * 3) + rand() * 3 + (x1 - x) * 0.23,
            ),
            light,
          );
      }
    }
  }
  ridge(
    [
      [0, 73],
      [49, 48],
      [78, 82],
      [102, 64],
      [132, 93],
      [165, 99],
      [205, 62],
      [220, 74],
      [249, 47],
      [300, 78],
    ],
    "eed0ff",
    "ad85eb",
    110,
  );
  ridge(
    [
      [0, 48],
      [28, 63],
      [43, 58],
      [87, 96],
      [105, 87],
      [149, 110],
      [179, 92],
      [191, 95],
      [227, 72],
      [236, 79],
      [270, 57],
      [300, 66],
    ],
    "b497ff",
    "8062d2",
    112,
  );
  for (let i = 0; i < 360; i++) {
    let y = 112 + rand() * 60,
      x = rand() * 300;
    rect(
      x,
      y,
      rand() * 14 + 1,
      1,
      Math.abs(x - 152) < rand() * (y - 92)
        ? "ffe1c4"
        : rand() > 0.5
          ? "dfbaff"
          : "9468de",
    );
  }
  function pine(x, y, s, c) {
    rect(x, y - s, 1, s, c);
    for (let a = 2; a < s * 0.91; a++) {
      const r = Math.floor(
        a * 0.21 * (0.5 + ((a % (s / 5)) / (s / 5)) * 0.6) + rand(),
      );
      rect(x - r, y - s + a, 2 * r + 1, 1, c);
    }
  }
  for (let [color, limit, depth, height] of [
    ["644cc0", 132, 114, 16],
    ["432d96", 110, 127, 31],
    ["261b61", 87, 147, 56],
    ["17133e", 72, 172, 85],
  ]) {
    for (let side of [-1, 1])
      for (let i = 0; i < limit; i++) {
        let x = side < 0 ? i : 299 - i,
          t = 1 - i / limit,
          y = Math.floor(depth - t * t * 27 + Math.sin(i / 7) * t * 4);
        rect(x, y, 1, depth - y + 1, color);
        if (rand() < 0.45)
          pine(x, y, height * t * (0.22 + rand() * 0.78) + 2, color);
      }
  }
  for (let [x, y] of [
    [120, 47],
    [129, 43],
    [134, 50],
    [174, 58],
  ])
    for (let i = -3; i <= 3; i++)
      rect(x + i, y - Math.round(Math.sqrt(Math.abs(i))), 1, 1, "4e368d");
  await sharp(pixels, { raw: { width: w, height: h, channels: 3 } })
    .png()
    .toFile(mobile ? "public/phone.png" : "public/dusk.png");
}
