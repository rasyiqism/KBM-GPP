import JSZip from 'jszip';
import { saveFile, shareFile } from './fileOutput';
import type { ExportFormat, FieldStyle, PosterTemplate, Reseller } from '../types';

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return `rgba(255, 255, 255, ${alpha})`;
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function drawFieldOnCanvas(
  ctx: CanvasRenderingContext2D,
  field: FieldStyle,
  value: string,
  posterWidth: number,
  posterHeight: number,
): void {
  if (!field.enabled) return;
  const text = `${field.prefix}${value}`.trim();
  if (!text) return;

  const scale = posterWidth / 1080;
  const fontSize = Math.max(8, field.fontSize * scale);
  const posX = field.x * posterWidth;
  const posY = field.y * posterHeight;

  ctx.save();
  ctx.font = `${field.fontWeight} ${fontSize}px ${field.fontFamily}`;
  ctx.textAlign = field.align;
  ctx.textBaseline = 'middle';

  const metrics = ctx.measureText(text);
  const textWidth = metrics.width;
  const textHeight = fontSize * 1.15;

  if (field.bgEnabled) {
    const padX = field.bgPaddingX * scale;
    const padY = field.bgPaddingY * scale;
    const boxW = textWidth + padX * 2;
    const boxH = textHeight + padY * 2;

    let boxX = posX - boxW / 2;
    if (field.align === 'left') {
      boxX = posX - padX;
    } else if (field.align === 'right') {
      boxX = posX - textWidth - padX;
    }
    const boxY = posY - boxH / 2;

    ctx.fillStyle = hexToRgba(field.bgColor, field.bgOpacity);
    drawRoundedRect(ctx, boxX, boxY, boxW, boxH, field.bgRadius * scale);
    ctx.fill();
  }

  if (field.shadowEnabled) {
    ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
    ctx.shadowBlur = 8 * scale;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 3 * scale;
  }

  ctx.fillStyle = field.color;
  ctx.fillText(text, posX, posY);
  ctx.restore();
}

export function renderPosterToCanvas(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement,
  template: PosterTemplate,
  reseller: { name: string; phone: string },
): void {
  canvas.width = template.width;
  canvas.height = template.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, template.width, template.height);
  ctx.drawImage(img, 0, 0, template.width, template.height);

  drawFieldOnCanvas(
    ctx,
    template.nameField,
    reseller.name,
    template.width,
    template.height,
  );
  drawFieldOnCanvas(
    ctx,
    template.phoneField,
    reseller.phone,
    template.width,
    template.height,
  );
}

export function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  format: ExportFormat,
  quality = 0.94,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Gagal membuat file gambar'));
      },
      format,
      quality,
    );
  });
}

function sanitizeFilename(input: string): string {
  return (
    input
      .toLowerCase()
      .replace(/[^a-z0-9]+/gi, '-')
      .replace(/^-+|-+$/g, '') || 'poster'
  );
}

export async function downloadSinglePoster(
  img: HTMLImageElement,
  template: PosterTemplate,
  reseller: Reseller,
  format: ExportFormat = 'image/png',
): Promise<void> {
  const canvas = document.createElement('canvas');
  renderPosterToCanvas(canvas, img, template, reseller);
  const blob = await canvasToBlob(canvas, format);
  const ext = format === 'image/jpeg' ? 'jpg' : 'png';
  const namePart = sanitizeFilename(reseller.name || reseller.phone);
  const tplPart = sanitizeFilename(template.name);
  await saveFile(blob, `${tplPart}-${namePart}.${ext}`);
}

export async function copyPosterToClipboard(
  img: HTMLImageElement,
  template: PosterTemplate,
  reseller: Reseller,
): Promise<void> {
  const canvas = document.createElement('canvas');
  renderPosterToCanvas(canvas, img, template, reseller);
  const blob = await canvasToBlob(canvas, 'image/png');
  await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
}

export async function shareSinglePoster(
  img: HTMLImageElement,
  template: PosterTemplate,
  reseller: Reseller,
  format: ExportFormat = 'image/png',
): Promise<'shared' | 'cancelled'> {
  const canvas = document.createElement('canvas');
  renderPosterToCanvas(canvas, img, template, reseller);
  const blob = await canvasToBlob(canvas, format);
  const ext = format === 'image/jpeg' ? 'jpg' : 'png';
  const namePart = sanitizeFilename(reseller.name || reseller.phone);
  const tplPart = sanitizeFilename(template.name);
  const shared = await shareFile(
    blob,
    `${tplPart}-${namePart}.${ext}`,
    `Poster ${reseller.name || reseller.phone}`,
  );
  return shared ? 'shared' : 'cancelled';
}

export async function downloadAllPostersZip(
  img: HTMLImageElement,
  template: PosterTemplate,
  resellers: Reseller[],
  format: ExportFormat = 'image/png',
  onProgress?: (current: number, total: number) => void,
): Promise<void> {
  const zip = new JSZip();
  const ext = format === 'image/jpeg' ? 'jpg' : 'png';
  const canvas = document.createElement('canvas');
  const usedNames = new Map<string, number>();

  for (let i = 0; i < resellers.length; i++) {
    const r = resellers[i];
    renderPosterToCanvas(canvas, img, template, r);
    const blob = await canvasToBlob(canvas, format);

    const baseName = sanitizeFilename(r.name || r.phone || `reseller-${i + 1}`);
    const count = usedNames.get(baseName) ?? 0;
    usedNames.set(baseName, count + 1);
    const fileName =
      count === 0 ? `${baseName}.${ext}` : `${baseName}-${count + 1}.${ext}`;

    zip.file(fileName, blob);
    onProgress?.(i + 1, resellers.length);
  }

  const zipBlob = await zip.generateAsync({ type: 'blob' });
  const tplPart = sanitizeFilename(template.name);
  await saveFile(zipBlob, `poster-reseller-${tplPart}.zip`);
}
