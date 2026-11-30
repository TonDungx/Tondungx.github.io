import type { ImageMetadata } from 'astro';
import type { Text } from '../lib/i18n';
import cleandrive from '../assets/projects/cleandrive-dark.png';
import nabi from '../assets/projects/nabi.png';
import amari from '../assets/projects/amari.png';
import amariExam from '../assets/projects/amari-exam.png';

export type Project = {
  slug: string;
  name: Text;
  kind: Text;
  when?: Text;
  pitch: Text;
  stack: string;
  href: string;
  /** Shown instead of the URL for internal links. */
  label?: Text;
  image?: ImageMetadata;
};

const same = (s: string): Text => ({ en: s, vi: s });

export const projects: Project[] = [
  {
    slug: 'fda-plus',
    name: same('FDA Plus'),
    kind: same('FPT IS'),
    when: { en: '2024 – now', vi: '2024 – nay' },
    pitch: { en: 'A mailbox of invoices, turned into verified accounting entries.', vi: 'Biến hộp thư đầy hoá đơn thành bút toán đã xác thực.' },
    stack: 'Python, FastAPI, Flask, MongoDB, OpenShift',
    href: '/work/fda-plus/',
    label: { en: 'Read the case study', vi: 'Đọc case study' },
  },
  {
    slug: 'cleandrive',
    name: same('CleanDrive'),
    kind: { en: 'Personal product', vi: 'Sản phẩm cá nhân' },
    when: same('2025 – 2026'),
    pitch: { en: 'A Windows disk cleaner where every delete can be undone.', vi: 'Dọn ổ đĩa Windows, xoá gì cũng lấy lại được.' },
    stack: 'Electron, Node.js, PowerShell',
    href: 'https://tondungx.github.io/cleandrive/',
    image: cleandrive,
  },
  {
    slug: 'nabi',
    name: same('Đồ Nail Nabi'),
    kind: same('Freelance'),
    when: same('2026'),
    pitch: { en: 'A bilingual online store for nail tools and supplies.', vi: 'Cửa hàng online đồ nghề nail, song ngữ.' },
    stack: 'FastAPI, React, PostgreSQL, Docker',
    href: 'https://donailnabi.vn/',
    image: nabi,
  },
  {
    slug: 'amari',
    name: same('Amari Academy'),
    kind: same('Freelance'),
    when: same('2026'),
    pitch: { en: 'Website for a nail academy, with student and certificate lookup.', vi: 'Website học viện nail, tra cứu học viên và chứng chỉ.' },
    stack: 'FastAPI, React',
    href: 'https://amarinail.vn/',
    image: amari,
  },
  {
    slug: 'amari-exam',
    name: { en: 'Amari Exam', vi: 'Amari · Thi' },
    kind: same('Freelance'),
    when: same('2026'),
    pitch: { en: 'Online certification exams. Every answer is saved the moment it is picked.', vi: 'Thi lấy chứng chỉ trực tuyến, đáp án được lưu ngay khi chọn.' },
    stack: 'FastAPI, React',
    href: 'https://thi.amarinail.vn/',
    image: amariExam,
  },
];

export const archive: { name: Text; note: Text; what: Text; stack: string }[] = [
  { name: same('InvoiceVerifyCrawler'), note: { en: 'Company', vi: 'Công ty' }, what: { en: 'Checks invoices on the tax portal, with a screenshot as proof.', vi: 'Tự tra hoá đơn trên cổng thuế, kèm ảnh làm bằng chứng.' }, stack: 'C#, Selenium' },
  { name: same('Invoice Downloader'), note: { en: 'Company', vi: 'Công ty' }, what: { en: 'Downloads invoices from supplier portals.', vi: 'Tải hoá đơn từ cổng nhà cung cấp.' }, stack: 'Python, Selenium, OpenCV' },
  { name: same('ConvertPDFService'), note: { en: 'Company', vi: 'Công ty' }, what: { en: 'HTML to PDF as a small Windows service.', vi: 'Chuyển HTML sang PDF bằng một Windows Service nhỏ.' }, stack: 'C#, Headless Chrome' },
  { name: { en: 'Private invitations', vi: 'Thiệp mời riêng tư' }, note: { en: 'Personal', vi: 'Cá nhân' }, what: { en: 'Invitations only people with the link can read.', vi: 'Thiệp mời chỉ người có link mới đọc được.' }, stack: 'Firebase, Web Crypto' },
  { name: same('Sticker Keyboard'), note: { en: 'In progress', vi: 'Đang làm' }, what: { en: 'Android keyboard that turns photos into stickers.', vi: 'Bàn phím Android biến ảnh thành sticker.' }, stack: 'Kotlin, ML Kit' },
];

export const isExternal = (p: Project) => p.href.startsWith('http');
export const host = (url: string) => new URL(url).host + new URL(url).pathname.replace(/\/$/, '');
