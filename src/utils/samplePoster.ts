import {
  createDefaultNameField,
  createDefaultPhoneField,
  type PosterTemplate,
} from '../types';

/**
 * Generates an attractive 1080x1350 sample promotional poster with
 * intentional empty contact boxes at the bottom so users can test immediately.
 */
export function createSamplePosterTemplate(): PosterTemplate {
  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  // Background gradient
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#064e3b');
  bg.addColorStop(0.55, '#047857');
  bg.addColorStop(1, '#022c22');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Decorative subtle circles
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.beginPath();
  ctx.arc(920, 180, 260, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(140, 820, 200, 0, Math.PI * 2);
  ctx.fill();

  // Top badge
  ctx.fillStyle = '#fef3c7';
  ctx.beginPath();
  ctx.roundRect(340, 110, 400, 62, 31);
  ctx.fill();

  ctx.fillStyle = '#92400e';
  ctx.font = '800 28px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('PROMO SPESIAL BULAN INI', width / 2, 141);

  // Main headline
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 84px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('PAKET HEMAT', width / 2, 285);

  ctx.fillStyle = '#fde68a';
  ctx.font = '800 96px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('DISKON 30%', width / 2, 395);

  // Subheadline
  ctx.fillStyle = '#d1fae5';
  ctx.font = '600 34px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Gratis Ongkir Seluruh Indonesia • Stok Terbatas', width / 2, 485);

  // Feature card in center
  ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(110, 560, 860, 340, 32);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 40px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Kenapa Beli Sekarang?', width / 2, 635);

  ctx.fillStyle = '#ecfdf5';
  ctx.font = '600 32px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('✓ Produk 100% Original & Bergaransi Resmi', width / 2, 715);
  ctx.fillText('✓ Pengiriman Cepat Setiap Hari', width / 2, 775);
  ctx.fillText('✓ Bisa Konsultasi & COD via WhatsApp', width / 2, 835);

  // Bottom contact container (blank template area)
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(90, 960, 900, 300, 36);
  ctx.fill();

  ctx.fillStyle = '#065f46';
  ctx.font = '700 28px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('PESAN SEKARANG MELALUI AGEN RESMI:', width / 2, 1020);

  // Blank dashed boxes to visually show where name & phone go
  ctx.strokeStyle = '#cbd5e1';
  ctx.setLineDash([10, 8]);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(160, 1065, 760, 74, 18);
  ctx.stroke();

  ctx.beginPath();
  ctx.roundRect(160, 1158, 760, 74, 18);
  ctx.stroke();
  ctx.setLineDash([]);

  const nameField = createDefaultNameField();
  nameField.x = 0.5;
  nameField.y = 1102 / height;
  nameField.fontSize = 40;
  nameField.color = '#0f172a';

  const phoneField = createDefaultPhoneField();
  phoneField.x = 0.5;
  phoneField.y = 1195 / height;
  phoneField.fontSize = 42;
  phoneField.color = '#047857';

  return {
    id: `tpl-sample-${Date.now()}`,
    name: 'Contoh Poster Promo',
    imageDataUrl: canvas.toDataURL('image/png'),
    width,
    height,
    nameField,
    phoneField,
    updatedAt: Date.now(),
  };
}
