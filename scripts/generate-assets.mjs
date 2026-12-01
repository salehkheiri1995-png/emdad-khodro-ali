import { readFileSync } from "node:fs";
import sharp from "sharp";

const logoSvg = readFileSync("src/app/icon.svg", "utf8");

await sharp(Buffer.from(logoSvg)).resize(192, 192).png().toFile("public/icon-192.png");
await sharp(Buffer.from(logoSvg)).resize(512, 512).png().toFile("public/icon-512.png");
await sharp(Buffer.from(logoSvg)).resize(180, 180).png().toFile("public/apple-icon.png");

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0B1B2B"/>
      <stop offset="1" stop-color="#123A5A"/>
    </linearGradient>
    <pattern id="grid" width="54" height="54" patternUnits="userSpaceOnUse">
      <path d="M54 0H0V54" fill="none" stroke="#ffffff" stroke-opacity="0.06" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <circle cx="1080" cy="90" r="220" fill="#F59E0B" fill-opacity="0.08"/>
  <circle cx="120" cy="590" r="180" fill="#14B8A6" fill-opacity="0.08"/>

  <rect x="90" y="96" width="96" height="96" rx="24" fill="#F59E0B"/>
  <g transform="translate(110 114) scale(2.4)" fill="none" stroke="#0B1B2B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
    <path d="M8 27h24M11 27l2-8h14l2 8M13 19l3-5h8l3 5"/>
    <circle cx="14" cy="30" r="2.4" fill="#0B1B2B"/>
    <circle cx="26" cy="30" r="2.4" fill="#0B1B2B"/>
  </g>

  <text x="90" y="300" font-family="Segoe UI, Arial, sans-serif" font-size="96" font-weight="800" fill="#ffffff">EMDAD ALI</text>
  <text x="90" y="356" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="600" fill="#F59E0B">24/7 ROADSIDE ASSISTANCE</text>
  <text x="90" y="404" font-family="Segoe UI, Arial, sans-serif" font-size="26" fill="#c9d3dc">Flatbed tow &#183; Mobile mechanic &#183; Battery boost</text>

  <rect x="90" y="470" width="420" height="86" rx="20" fill="#ffffff" fill-opacity="0.08" stroke="#ffffff" stroke-opacity="0.18"/>
  <text x="122" y="525" font-family="Segoe UI, Arial, sans-serif" font-size="38" font-weight="700" fill="#ffffff">0914 759 6020</text>

  <text x="1110" y="525" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="600" fill="#c9d3dc">Hashtrud, East Azerbaijan</text>
  <rect x="0" y="596" width="1200" height="34" fill="#F59E0B"/>
</svg>`;

await sharp(Buffer.from(og)).png().toFile("public/og.png");
console.log("assets generated");
