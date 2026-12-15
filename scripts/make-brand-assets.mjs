// Generates og-default.png and apple-touch-icon.png from the brand mark.
import sharp from 'sharp';
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<rect width="1200" height="630" fill="#eef2fb"/>
<rect x="0" y="600" width="1200" height="30" fill="#4338ca"/>
<g transform="translate(80,90) scale(4)"><rect x="1.5" y="1.5" width="31" height="31" rx="8" fill="#5eead4" stroke="#0b1533" stroke-width="3"/><path d="M9 23l5-6 4 3 7-9" fill="none" stroke="#0b1533" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="25" cy="11" r="2.6" fill="#4338ca"/></g>
<text x="80" y="340" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="78" fill="#0b1533">Best AI SEO Agents</text>
<text x="80" y="420" font-family="Arial, sans-serif" font-size="38" fill="#47506a">Ranked by task, with the vendor sources behind every pick</text>
<rect x="80" y="470" width="380" height="56" rx="28" fill="#5eead4" stroke="#0b1533" stroke-width="3"/>
<text x="270" y="508" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="26" fill="#0b1533">6 tasks · top 10 each</text>
</svg>`;
await sharp(Buffer.from(og)).png().toFile('public/og-default.png');
const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 34 34"><rect width="34" height="34" fill="#5eead4"/><path d="M9 23l5-6 4 3 7-9" fill="none" stroke="#0b1533" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="25" cy="11" r="2.6" fill="#4338ca"/></svg>`;
await sharp(Buffer.from(icon)).png().toFile('public/apple-touch-icon.png');
console.log('brand assets written');
