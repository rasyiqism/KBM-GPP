import { useRef, useState } from 'react';
import type { Reseller } from '../types';
import { AppIcon } from './AppIcon';
import { BulkImportDialog } from './BulkImportDialog';

interface ResellerPanelProps {
  resellers: Reseller[];
  activeResellerId: string | null;
  isExportingZip: boolean;
  zipProgress: { current: number; total: number } | null;
  onSelectReseller: (id: string) => void;
  onAddReseller: (name: string, phone: string) => void;
  onAddResellersBatch: (items: { name: string; phone: string }[]) => void;
  onUpdateReseller: (id: string, name: string, phone: string) => void;
  onDeleteReseller: (id: string) => void;
  onDownloadOne: (reseller: Reseller) => void;
  onCopyOne: (reseller: Reseller) => void;
  onDownloadAllZip: () => void;
}

export function ResellerPanel({
  resellers,
  activeResellerId,
  isExportingZip,
  zipProgress,
  onSelectReseller,
  onAddReseller,
  onAddResellersBatch,
  onUpdateReseller,
  onDeleteReseller,
  onDownloadOne,
  onCopyOne,
  onDownloadAllZip,
}: ResellerPanelProps) {
  const [nameInput, setNameInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');

  const bulkDialogRef = useRef<HTMLDialogElement | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = nameInput.trim();
    const trimmedPhone = phoneInput.trim();
    if (!trimmedName && !trimmedPhone) {
      setFormError('Isi nama atau nomor HP reseller.');
      return;
    }
    setFormError(null);
    onAddReseller(trimmedName, trimmedPhone);
    setNameInput('');
    setPhoneInput('');
  };

  const startEdit = (r: Reseller) => {
    setEditingId(r.id);
    setEditName(r.name);
    setEditPhone(r.phone);
  };

  const saveEdit = (id: string) => {
    if (!editName.trim() && !editPhone.trim()) return;
    onUpdateReseller(id, editName.trim(), editPhone.trim());
    setEditingId(null);
  };

  const filtered = resellers.filter((r) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      r.name.toLowerCase().includes(q) || r.phone.toLowerCase().includes(q)
    );
  });

  return (
    <section aria-labelledby="reseller-heading" className="flex flex-col h-full space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <AppIcon name="users" className="h-4 w-4 text-red-700" />
          <h2 id="reseller-heading" className="text-sm font-bold text-stone-900">
            Kontak ({resellers.length})
          </h2>
        </div>
        <button
          type="button"
          onClick={() => bulkDialogRef.current?.showModal()}
          className="min-h-[38px] rounded-lg border border-red-300 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-800 hover:bg-red-100 active:scale-[0.98]"
        >
          Import
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-stone-200 bg-white p-3.5 space-y-2.5"
        noValidate
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label htmlFor="reseller-name" className="block text-xs font-semibold text-stone-700 mb-1">
              Nama Reseller
            </label>
            <input
              id="reseller-name"
              name="reseller_name"
              type="text"
              autoComplete="name"
              enterKeyHint="next"
              value={nameInput}
              onChange={(e) => {
                setNameInput(e.target.value);
                if (formError) setFormError(null);
              }}
              placeholder="Budi Santoso"
              className="w-full min-h-[44px] rounded-lg border border-stone-300 px-3 py-2 text-base sm:text-sm text-stone-900 placeholder:text-stone-500"
            />
          </div>
          <div>
            <label htmlFor="reseller-phone" className="block text-xs font-semibold text-stone-700 mb-1">
              Nomor HP / WA
            </label>
            <input
              id="reseller-phone"
              name="reseller_phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              enterKeyHint="done"
              value={phoneInput}
              onChange={(e) => {
                setPhoneInput(e.target.value);
                if (formError) setFormError(null);
              }}
              placeholder="0812-3456-7890"
              className="w-full min-h-[44px] rounded-lg border border-stone-300 px-3 py-2 text-base sm:text-sm font-mono text-stone-900 placeholder:text-stone-500"
            />
          </div>
        </div>

        {formError && (
          <p role="alert" className="text-xs font-medium text-red-700">
            {formError}
          </p>
        )}

        <button
          type="submit"
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg bg-red-600 px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 active:scale-[0.99]"
        >
          <AppIcon name="plus" className="h-4 w-4" />
          Tambah
        </button>
      </form>

      {resellers.length > 4 && (
        <search>
          <label htmlFor="reseller-search" className="visually-hidden">
            Cari reseller
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone-600">
              <AppIcon name="search" className="h-4 w-4" />
            </span>
            <input
              id="reseller-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama atau nomor..."
              className="w-full min-h-[44px] rounded-lg border border-stone-300 bg-white pl-9 pr-3 py-2 text-base sm:text-sm text-stone-900 placeholder:text-stone-500"
            />
          </div>
        </search>
      )}

      <div className="flex-1 min-h-0 overflow-y-auto space-y-2 max-h-[340px]">
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-stone-300 bg-white p-5 text-center text-xs text-stone-600">
            {resellers.length === 0
              ? 'Belum ada kontak. Isi nama atau nomor HP di atas.'
              : 'Kontak tidak ditemukan.'}
          </div>
        ) : (
          <ul className="space-y-2">
            {filtered.map((r) => {
              const isSelected = r.id === activeResellerId;
              const isEditing = editingId === r.id;

              return (
                <li
                  key={r.id}
                  className={`rounded-xl border transition-colors ${
                    isSelected
                      ? 'border-red-600 bg-red-50/70'
                      : 'border-stone-200 bg-white hover:border-stone-300'
                  }`}
                >
                  {isEditing ? (
                    <div className="p-2.5 space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          aria-label="Edit nama reseller"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="min-h-[40px] rounded-md border border-stone-300 px-2.5 py-1 text-base sm:text-xs"
                        />
                        <input
                          type="tel"
                          aria-label="Edit nomor HP reseller"
                          value={editPhone}
                          onChange={(e) => setEditPhone(e.target.value)}
                          className="min-h-[40px] rounded-md border border-stone-300 px-2.5 py-1 font-mono text-base sm:text-xs"
                        />
                      </div>
                      <div className="flex justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="inline-flex min-h-[38px] items-center gap-1 rounded-md border border-stone-300 bg-white px-2.5 py-1 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                        >
                          <AppIcon name="x" className="h-3.5 w-3.5" />
                          Batal
                        </button>
                        <button
                          type="button"
                          onClick={() => saveEdit(r.id)}
                          className="inline-flex min-h-[38px] items-center gap-1 rounded-md bg-red-600 px-3 py-1 text-xs font-semibold text-white hover:bg-red-700"
                        >
                          <AppIcon name="check" className="h-3.5 w-3.5" />
                          Simpan
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-1.5 p-2">
                      <button
                        type="button"
                        onClick={() => onSelectReseller(r.id)}
                        className="flex-1 min-w-0 min-h-[44px] text-left rounded-md px-1.5 py-1"
                      >
                        <p className="truncate text-sm font-semibold text-stone-900">
                          {r.name || '(Tanpa Nama)'}
                        </p>
                        <p className="truncate text-xs font-mono tracking-wide text-stone-600">
                          {r.phone || '(Tanpa Nomor)'}
                        </p>
                      </button>

                      <div className="flex items-center shrink-0">
                        <button
                          type="button"
                          onClick={() => onCopyOne(r)}
                          aria-label={`Salin gambar poster ${r.name || r.phone}`}
                          title="Salin"
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-stone-600 hover:bg-stone-100 hover:text-stone-900"
                        >
                          <AppIcon name="copy" className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDownloadOne(r)}
                          aria-label={`Unduh poster ${r.name || r.phone}`}
                          title="Unduh"
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-red-700 hover:bg-red-100"
                        >
                          <AppIcon name="download" className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => startEdit(r)}
                          aria-label={`Ubah kontak ${r.name || r.phone}`}
                          title="Ubah"
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-stone-600 hover:bg-stone-100 hover:text-stone-900"
                        >
                          <AppIcon name="edit" className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteReseller(r.id)}
                          aria-label={`Hapus kontak ${r.name || r.phone}`}
                          title="Hapus"
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-stone-600 hover:bg-stone-100 hover:text-stone-900"
                        >
                          <AppIcon name="trash" className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {resellers.length > 0 && (
        <button
          type="button"
          disabled={isExportingZip}
          onClick={onDownloadAllZip}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-stone-800 disabled:opacity-60 active:scale-[0.99]"
        >
          <AppIcon name="archive" className="h-4 w-4" />
          {isExportingZip && zipProgress
            ? `ZIP (${zipProgress.current}/${zipProgress.total})...`
            : `Ekspor ZIP (${resellers.length})`}
        </button>
      )}

      <BulkImportDialog dialogRef={bulkDialogRef} onImport={onAddResellersBatch} />
    </section>
  );
}
