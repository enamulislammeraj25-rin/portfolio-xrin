// Decoders and fonts that the PDF viewer (src/scripts/viewer.ts) fetches only when a PDF needs them,
// such as a scan or a file without its fonts. Copied from the installed pdfjs-dist, so the versions always match.
import { readFileSync, readdirSync } from 'node:fs';
const ROOT = `${process.cwd()}/node_modules/pdfjs-dist`;
export const getStaticPaths = () => ['wasm', 'standard_fonts'].flatMap((dir) =>
  readdirSync(`${ROOT}/${dir}`).filter((f) => !f.startsWith('quickjs')).map((f) => ({ params: { file: `${dir}/${f}` } })));
export const GET = ({ params }: { params: { file: string } }) => new Response(readFileSync(`${ROOT}/${params.file}`));
