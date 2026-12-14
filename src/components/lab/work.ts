import type { ImageMetadata } from 'astro';
// Sample data for the lab directions: real screenshots, short labels.
import ta from '../../assets/shots/trangan-hero.webp';
import nabi from '../../assets/shots/nabi-d.webp';
import amari from '../../assets/shots/amari-d.webp';
import exam from '../../assets/shots/exam-d.webp';
import cd from '../../assets/projects/cleandrive-dark.png';
import kipi from '../../assets/shots/kipi-feature.webp';
import kipiHome from '../../assets/shots/kipi-home.webp';
import examM from '../../assets/shots/exam-m.webp';
import nabiM from '../../assets/shots/nabi-m.webp';
import amariM from '../../assets/shots/amari-m.webp';
import taM from '../../assets/shots/trangan-m.webp';
import cdM from '../../assets/shots/cleandrive-m.webp';

import { projects } from '../../data/projects';

const pics: Record<string, [ImageMetadata, ImageMetadata]> = {
  'trang-an': [ta, taM], kipi: [kipi, kipiHome], cleandrive: [cd, cdM],
  nabi: [nabi, nabiM], amari: [amari, amariM], 'amari-exam': [exam, examM],
};

/** Projects that have screenshots, with labels from the real project data (English). */
export const work = projects.filter(p => pics[p.slug]).map(p => ({
  slug: p.slug, name: p.name.en, kind: p.kind.en, year: p.when.en, img: pics[p.slug][0], phone: pics[p.slug][1],
}));
