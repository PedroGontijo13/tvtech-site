// Generates public/og.png (1200x630). Run: node scripts/make-og.mjs
import sharp from "sharp";

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <radialGradient id="m" cx="85%" cy="8%" r="60%"><stop offset="0" stop-color="#ff2bd6" stop-opacity=".30"/><stop offset="1" stop-color="#ff2bd6" stop-opacity="0"/></radialGradient>
    <radialGradient id="g" cx="8%" cy="100%" r="60%"><stop offset="0" stop-color="#00ff88" stop-opacity=".24"/><stop offset="1" stop-color="#00ff88" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#0a0a0f"/>
  <rect width="1200" height="630" fill="url(#m)"/>
  <rect width="1200" height="630" fill="url(#g)"/>
  <g font-family="Consolas, 'Courier New', monospace">
    <path d="M72 100 92 80H136V124L116 144H72Z" fill="none" stroke="#00ff88" stroke-width="4"/>
    <text x="104" y="124" text-anchor="middle" font-size="26" font-weight="700" fill="#00ff88">TV</text>
    <text x="164" y="124" font-size="32" letter-spacing="6" fill="#e0e0e0">TVTECH</text>
    <text x="72" y="330" font-size="72" font-weight="700" fill="#00ff88">WE IMPROVE HOW YOUR</text>
    <text x="72" y="410" font-size="72" font-weight="700" fill="#00ff88">BUSINESS SELLS_</text>
    <text x="72" y="480" font-size="30" fill="#a9a9bd">Funnel strategy · AI agents · SaaS · landing pages</text>
    <text x="72" y="568" font-size="24" fill="#22d3ee">&gt; software studio // Belo Horizonte, Brazil</text>
  </g>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile("public/og.png");
console.log("wrote public/og.png");
