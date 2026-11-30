import { useState } from 'react';
import { AppIcon } from './AppIcon';

interface BulkImportDialogProps {
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  onImport: (items: { name: string; phone: string }[]) => void;
}

function parseBulkLines(raw: string): { name: string; phone: string }[] {
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const results: { name: string; phone: string }[] = [];
  for (const line of lines) {
    const sepMatch = line.match(/^(.+?)\s*(?:\t|\||,|;|\s+-\s+)\s*(.+)$/);
    if (sepMatch) {
      results.push({
        name: sepMatch[1].trim(),
        phone: sepMatch[2].trim(),
      });
    } else {
      const digits = line.replace(/\D/g, '');
      if (digits.length >= 7) {
        results.push({ name: '', phone: line });
      } else {
        results.push({ name: line, phone: '' });
      }
    }
  }
  return results;
}

export function BulkImportDialog({ dialogRef, onImport }: BulkImportDialogProps) {
  const [bulkText, setBulkText] = useState('');
  const parsedBulk = parseBulkLines(bulkText);

  const handleConfirm = () => {
    if (parsedBulk.length === 0) return;
    onImport(parsedBulk);
    setBulkText('');
    dialogRef.current?.close();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="bulk-dialog-title"
      className="m-auto w-[min(92vw,32rem)] rounded-2xl border border-stone-200 bg-white p-0 shadow-2xl backdrop:bg-stone-950/50"
    >
      <div className="p-5 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="bulk-dialog-title" className="text-base font-bold text-stone-900">
              Import Kontak
            </h2>
            <p className="mt-1 text-xs text-stone-600">
              Tempel satu kontak per baris. Pisahkan nama &amp; nomor dengan{' '}
              <code className="rounded bg-stone-100 px-1 py-0.5">-</code> atau{' '}
              <code className="rounded bg-stone-100 px-1 py-0.5">,</code>.
            </p>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Tutup dialog import"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-stone-600 hover:bg-stone-100 hover:text-stone-900"
          >
            <AppIcon name="x" className="h-5 w-5" />
          </button>
        </div>

        <div>
          <label
            htmlFor="bulk-textarea"
            className="block text-xs font-semibold text-stone-700 mb-1.5"
          >
            Daftar Nama &amp; Nomor HP
          </label>
          <textarea
            id="bulk-textarea"
            rows={6}
            value={bulkText}
            onChange={(e) => setBulkText(e.target.value)}
            placeholder={
              'Andi Pratama - 081234567890\nSiti Rahma, 085798765432\nToko Berkah | 081911223344'
            }
            className="w-full rounded-xl border border-stone-300 p-3 text-base sm:text-sm font-mono text-stone-900 placeholder:text-stone-500"
          />
        </div>

        {parsedBulk.length > 0 && (
          <div className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-900">
            Siap ditambahkan: <strong>{parsedBulk.length}</strong> kontak.
          </div>
        )}

        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="min-h-[44px] rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-50"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={parsedBulk.length === 0}
            className="min-h-[44px] rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
          >
            Tambah {parsedBulk.length > 0 ? `(${parsedBulk.length})` : ''}
          </button>
        </div>
      </div>
    </dialog>
  );
}
