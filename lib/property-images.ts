export type ImagePalette = {
  sky: string;
  skyEnd: string;
  wall: string;
  roof: string;
  lawn: string;
  accent: string;
};

/**
 * Campora intentionally keeps demo imagery as data:image SVG Base64 strings.
 * This mirrors the data URL produced before an uploaded image is sent to
 * Firebase Storage with uploadString(..., "data_url").
 */
export function propertyImageBase64(palette: ImagePalette, label: string) {
  const safeLabel = label.replace(/[&<>"']/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 510" role="img" aria-label="${safeLabel}">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${palette.sky}"/><stop offset="1" stop-color="${palette.skyEnd}"/></linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e9fbff"/><stop offset="1" stop-color="#93b5c3"/></linearGradient>
  </defs>
  <rect width="760" height="510" fill="url(#sky)"/>
  <circle cx="624" cy="83" r="39" fill="#fff5c4" opacity=".93"/>
  <path d="M0 261C104 231 184 249 285 221s195 27 291 4 132-4 184-28v313H0z" fill="${palette.lawn}"/>
  <path d="M0 377c165-41 329-20 474-40 115-16 215-53 286-36v209H0z" fill="#6c9b69" opacity=".28"/>
  <rect x="153" y="203" width="454" height="184" rx="3" fill="${palette.wall}"/>
  <path d="M114 212l177-126 170 126z" fill="${palette.roof}"/>
  <path d="M265 212l168-112 183 112z" fill="${palette.roof}" opacity=".9"/>
  <path d="M146 213h469" stroke="#fff" stroke-opacity=".26" stroke-width="8"/>
  <rect x="321" y="265" width="82" height="122" rx="2" fill="#514a43"/>
  <circle cx="387" cy="329" r="5" fill="#e4c077"/>
  <rect x="190" y="250" width="82" height="74" rx="2" fill="url(#glass)"/>
  <rect x="461" y="244" width="100" height="80" rx="2" fill="url(#glass)"/>
  <path d="M231 250v74m-41-37h82m239-3h-50m25-40v80" stroke="#fff" stroke-opacity=".55" stroke-width="5"/>
  <path d="M150 388h459l74 64H87z" fill="#d9cbb7"/>
  <path d="M0 452h760v58H0z" fill="#4b7861"/>
  <path d="M81 451h601" stroke="#ede3d3" stroke-width="7" stroke-linecap="round"/>
  <g fill="${palette.accent}"><circle cx="113" cy="367" r="31"/><circle cx="639" cy="361" r="39"/><circle cx="668" cy="380" r="27"/></g>
  <g fill="#f7d878" opacity=".78"><rect x="207" y="266" width="48" height="41"/><rect x="476" y="258" width="70" height="54"/></g>
  </svg>`;

  // SVG markup only has ASCII characters, so btoa is safe in modern browsers and Node.
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}
