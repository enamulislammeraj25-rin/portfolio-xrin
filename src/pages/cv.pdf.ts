// The CV keeps one address, /cv.pdf, whichever file was uploaded last in the admin panel.
import { readFileSync } from 'node:fs';
import { contact } from '../data/site';
export const GET = () => new Response(readFileSync(`${process.cwd()}/public${decodeURI(contact.cv)}`), { headers: { 'Content-Type': 'application/pdf' } });
