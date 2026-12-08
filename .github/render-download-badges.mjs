import { writeFile } from 'node:fs/promises';

const windowsDownloads = process.env.WINDOWS_DOWNLOADS;
const npmVersion = process.env.NPM_VERSION;
const npmDownloads = process.env.NPM_DOWNLOADS;
if (!/^\d+$/.test(windowsDownloads ?? '') || !/^\d+$/.test(npmDownloads ?? '') ||
    !/^\d+\.\d+\.\d+(?:[-+][a-z0-9.+-]+)?$/i.test(npmVersion ?? '')) {
  throw new Error('Download counts or npm version are missing or invalid');
}

function badge(label, message) {
  const labelWidth = label.length * 7 + 12;
  const messageWidth = message.length * 7 + 12;
  const width = labelWidth + messageWidth;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="20" role="img" aria-label="${label}: ${message}">
  <title>${label}: ${message}</title>
  <rect width="${width}" height="20" rx="3" fill="#18353a"/>
  <path d="M${labelWidth} 0H${width - 3}Q${width} 0 ${width} 3V17Q${width} 20 ${width - 3} 20H${labelWidth}Z" fill="#086d69"/>
  <g fill="white" text-anchor="middle" font-family="Verdana, sans-serif" font-size="11">
    <text x="${labelWidth / 2}" y="14">${label}</text>
    <text x="${labelWidth + messageWidth / 2}" y="14">${message}</text>
  </g>
</svg>
`;
}

const figures = [
  ['npm-version', 'npm', 'v' + npmVersion],
  ['npm-downloads', 'npm downloads (30d)', npmDownloads],
  ['windows-exe-downloads', 'Windows EXE downloads (total)', windowsDownloads],
];
await Promise.all(figures.map(([name, label, message]) =>
  writeFile(new URL(`../assets/${name}.svg`, import.meta.url), badge(label, message))));
