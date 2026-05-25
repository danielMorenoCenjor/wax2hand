import 'server-only';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import type { Catalogue, Jacket } from './types';

const DATA_PATH = path.join(process.cwd(), 'data', 'jackets.json');

export async function loadCatalogue(): Promise<Catalogue> {
  const raw = await fs.readFile(DATA_PATH, 'utf8');
  return JSON.parse(raw) as Catalogue;
}

export async function getJackets(): Promise<Jacket[]> {
  const cat = await loadCatalogue();
  return cat.jackets;
}

export async function getJacket(id: string): Promise<Jacket | undefined> {
  const list = await getJackets();
  return list.find((j) => j.id === id);
}
