import { useCallback, useEffect, useRef, useState } from 'react';
import { AppHeader } from './components/AppHeader';
import { AppIcon } from './components/AppIcon';
import { FieldControls } from './components/FieldControls';
import { MobileDrawer } from './components/MobileDrawer';
import { OnboardingDropzone } from './components/OnboardingDropzone';
import { PosterCanvas } from './components/PosterCanvas';
import { ResellerPanel } from './components/ResellerPanel';
import {
  createDefaultNameField,
  createDefaultPhoneField,
  type ExportFormat,
  type FieldKey,
  type FieldStyle,
  type PosterTemplate,
  type Reseller,
} from './types';
import { canShareFiles } from './utils/fileOutput';
import {
  copyPosterToClipboard,
  downloadAllPostersZip,
  downloadSinglePoster,
  loadImageElement,
  shareSinglePoster,
} from './utils/posterRenderer';
import { createSamplePosterTemplate } from './utils/samplePoster';
import {
  getActiveResellerId,
  getActiveTemplateId,
  loadResellers,
  loadTemplates,
  removeReseller,
  removeTemplate,
  saveReseller,
  saveResellersBatch,
  saveTemplate,
  setActiveResellerId,
  setActiveTemplateId,
} from './utils/storage';

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export function App() {
  const [templates, setTemplates] = useState<PosterTemplate[]>([]);
  const [activeTemplate, setActiveTemplate] = useState<PosterTemplate | null>(null);
  const [posterImage, setPosterImage] = useState<HTMLImageElement | null>(null);
  const [resellers, setResellers] = useState<Reseller[]>([]);
  const [activeResellerIdState, setActiveResellerIdState] = useState<string | null>(null);

  const [activeField, setActiveField] = useState<FieldKey>('phoneField');
  const [isMenuDrawerOpen, setIsMenuDrawerOpen] = useState(false);
  const [isStyleDrawerOpen, setIsStyleDrawerOpen] = useState(false);
  const [showGuides, setShowGuides] = useState(true);
  const [exportFormat, setExportFormat] = useState<ExportFormat>('image/png');
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [isExportingZip, setIsExportingZip] = useState(false);
  const [zipProgress, setZipProgress] = useState<{ current: number; total: number } | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const statusTimerRef = useRef<number | null>(null);

  const notify = useCallback((msg: string) => {
    setStatusMessage(msg);
    if (statusTimerRef.current) window.clearTimeout(statusTimerRef.current);
    statusTimerRef.current = window.setTimeout(() => setStatusMessage(null), 3200);
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const [savedTemplates, savedResellers] = await Promise.all([
          loadTemplates(),
          loadResellers(),
        ]);
        if (!mounted) return;
        setTemplates(savedTemplates);
        setResellers(savedResellers);

        const initialTpl =
          savedTemplates.find((t) => t.id === getActiveTemplateId()) ??
          savedTemplates[0] ??
          null;
        if (initialTpl) {
          setActiveTemplate(initialTpl);
          setActiveTemplateId(initialTpl.id);
        }

        const initialRes =
          savedResellers.find((r) => r.id === getActiveResellerId()) ??
          savedResellers[0] ??
          null;
        if (initialRes) setActiveResellerIdState(initialRes.id);
      } finally {
        if (mounted) setIsLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const activeImageUrl = activeTemplate?.imageDataUrl ?? null;
  useEffect(() => {
    if (!activeImageUrl) return;
    let cancelled = false;
    loadImageElement(activeImageUrl)
      .then((img) => {
        if (!cancelled) setPosterImage(img);
      })
      .catch(() => {
        if (!cancelled) notify('Gagal memuat gambar poster.');
      });
    return () => {
      cancelled = true;
    };
  }, [activeImageUrl, notify]);

  useEffect(() => {
    if (!activeTemplate) return;
    const timer = window.setTimeout(() => {
      saveTemplate(activeTemplate).catch(() => {});
    }, 500);
    return () => window.clearTimeout(timer);
  }, [activeTemplate]);

  const handleUploadFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      notify('Pilih file gambar PNG, JPG, atau WebP.');
      return;
    }
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const img = await loadImageElement(dataUrl);
      const baseName = file.name.replace(/\.[^.]+$/, '') || 'Poster Baru';
      const newTemplate: PosterTemplate = {
        id: `tpl-${Date.now()}`,
        name: baseName,
        imageDataUrl: dataUrl,
        width: img.naturalWidth || img.width,
        height: img.naturalHeight || img.height,
        nameField: createDefaultNameField(),
        phoneField: createDefaultPhoneField(),
        updatedAt: Date.now(),
      };
      await saveTemplate(newTemplate);
      setTemplates((prev) => [newTemplate, ...prev]);
      setActiveTemplate(newTemplate);
      setActiveTemplateId(newTemplate.id);
      notify(`Poster "${baseName}" diunggah.`);
    } catch {
      notify('Gagal membaca file gambar.');
    }
  };

  const handleUseSamplePoster = async () => {
    const sample = createSamplePosterTemplate();
    await saveTemplate(sample);
    setTemplates((prev) => [sample, ...prev]);
    setActiveTemplate(sample);
    setActiveTemplateId(sample.id);
    if (resellers.length === 0) {
      const demoResellers: Reseller[] = [
        { id: `res-${Date.now()}-1`, name: 'Andi Pratama', phone: '0812-3456-7890', createdAt: Date.now() },
        { id: `res-${Date.now()}-2`, name: 'Siti Rahmawati', phone: '0857-9876-5432', createdAt: Date.now() + 1 },
      ];
      await saveResellersBatch(demoResellers);
      setResellers(demoResellers);
      setActiveResellerIdState(demoResellers[0].id);
      setActiveResellerId(demoResellers[0].id);
    }
    notify('Poster contoh dimuat.');
  };

  const handleSelectTemplate = (id: string) => {
    const found = templates.find((t) => t.id === id);
    if (found) {
      setActiveTemplate(found);
      setActiveTemplateId(found.id);
    }
  };

  const handleDeleteTemplate = async (id: string) => {
    await removeTemplate(id);
    const remaining = templates.filter((t) => t.id !== id);
    setTemplates(remaining);
    if (activeTemplate?.id === id) {
      const next = remaining[0] ?? null;
      setActiveTemplate(next);
      setActiveTemplateId(next?.id ?? null);
    }
    notify('Template dihapus.');
  };

  const updateActiveTemplate = (updater: (prev: PosterTemplate) => PosterTemplate) => {
    setActiveTemplate((prev) => {
      if (!prev) return prev;
      const updated = { ...updater(prev), updatedAt: Date.now() };
      setTemplates((list) => list.map((t) => (t.id === updated.id ? updated : t)));
      return updated;
    });
  };

  const handleUpdateFieldPos = (fieldKey: FieldKey, x: number, y: number) => {
    updateActiveTemplate((prev) => ({
      ...prev,
      [fieldKey]: { ...prev[fieldKey], x, y },
    }));
  };

  const handleUpdateFieldStyle = (updated: FieldStyle) => {
    updateActiveTemplate((prev) => ({ ...prev, [activeField]: updated }));
  };

  const handleAddReseller = async (name: string, phone: string) => {
    const item: Reseller = { id: `res-${Date.now()}`, name, phone, createdAt: Date.now() };
    await saveReseller(item);
    setResellers((prev) => [...prev, item]);
    setActiveResellerIdState(item.id);
    setActiveResellerId(item.id);
    notify(`Kontak "${name || phone}" disimpan.`);
  };

  const handleAddResellersBatch = async (items: { name: string; phone: string }[]) => {
    const now = Date.now();
    const created: Reseller[] = items.map((item, idx) => ({
      id: `res-${now}-${idx}`,
      name: item.name,
      phone: item.phone,
      createdAt: now + idx,
    }));
    await saveResellersBatch(created);
    setResellers((prev) => [...prev, ...created]);
    if (created[0]) {
      setActiveResellerIdState(created[0].id);
      setActiveResellerId(created[0].id);
    }
    notify(`${created.length} kontak ditambahkan.`);
  };

  const handleUpdateReseller = async (id: string, name: string, phone: string) => {
    const existing = resellers.find((r) => r.id === id);
    if (!existing) return;
    const updated: Reseller = { ...existing, name, phone };
    await saveReseller(updated);
    setResellers((prev) => prev.map((r) => (r.id === id ? updated : r)));
    notify('Kontak diperbarui.');
  };

  const handleDeleteReseller = async (id: string) => {
    await removeReseller(id);
    const remaining = resellers.filter((r) => r.id !== id);
    setResellers(remaining);
    if (activeResellerIdState === id) {
      const nextId = remaining[0]?.id ?? null;
      setActiveResellerIdState(nextId);
      setActiveResellerId(nextId);
    }
    notify('Kontak dihapus.');
  };

  const activeReseller = resellers.find((r) => r.id === activeResellerIdState) ?? null;
  const previewTarget: Reseller = activeReseller ?? {
    id: 'preview',
    name: 'Nama Reseller',
    phone: '0812-3456-7890',
    createdAt: 0,
  };

  const handleDownloadOne = async (target: Reseller) => {
    if (!activeTemplate || !posterImage) return;
    try {
      await downloadSinglePoster(posterImage, activeTemplate, target, exportFormat);
      notify(`Mengunduh poster ${target.name || target.phone}...`);
    } catch {
      notify('Gagal mengunduh poster.');
    }
  };

  const handleCopyOne = async (target: Reseller) => {
    if (!activeTemplate || !posterImage) return;
    try {
      await copyPosterToClipboard(posterImage, activeTemplate, target);
      notify('Poster disalin ke clipboard.');
    } catch {
      notify('Browser tidak mendukung salin gambar.');
    }
  };

  const handleShareOne = async (target: Reseller) => {
    if (!activeTemplate || !posterImage) return;
    try {
      const res = await shareSinglePoster(posterImage, activeTemplate, target, exportFormat);
      if (res === 'shared') notify('Poster dibagikan.');
    } catch {
      await handleCopyOne(target);
    }
  };

  const handleDownloadAllZip = async () => {
    if (!activeTemplate || !posterImage || resellers.length === 0) return;
    setIsExportingZip(true);
    setZipProgress({ current: 0, total: resellers.length });
    try {
      await downloadAllPostersZip(
        posterImage,
        activeTemplate,
        resellers,
        exportFormat,
        (current, total) => setZipProgress({ current, total }),
      );
      notify(`${resellers.length} poster diunduh dalam ZIP.`);
    } catch {
      notify('Gagal membuat file ZIP.');
    } finally {
      setIsExportingZip(false);
      setZipProgress(null);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingFile(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleUploadFile(file);
  };

  const supportsFileShare = canShareFiles();

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="visually-hidden"
        aria-label="Unggah file gambar poster"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleUploadFile(file);
          e.target.value = '';
        }}
      />

      <AppHeader
        templates={templates}
        activeTemplate={activeTemplate}
        exportFormat={exportFormat}
        isMenuDrawerOpen={isMenuDrawerOpen}
        isStyleDrawerOpen={isStyleDrawerOpen}
        onOpenMenuDrawer={() => setIsMenuDrawerOpen(true)}
        onOpenStyleDrawer={() => setIsStyleDrawerOpen(true)}
        onSelectTemplate={handleSelectTemplate}
        onDeleteTemplate={handleDeleteTemplate}
        onPickFile={() => fileInputRef.current?.click()}
        onChangeFormat={setExportFormat}
        onSaveTemplate={async () => {
          if (!activeTemplate) return;
          await saveTemplate(activeTemplate);
          notify('Template tersimpan.');
        }}
      />

      <MobileDrawer
        open={isMenuDrawerOpen}
        onClose={() => setIsMenuDrawerOpen(false)}
        title="Menu & Template"
        side="left"
      >
        <div className="space-y-5">
          <button
            type="button"
            onClick={() => {
              setIsMenuDrawerOpen(false);
              fileInputRef.current?.click();
            }}
            className="inline-flex w-full min-h-[44px] items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
          >
            <AppIcon name="upload" className="h-4 w-4" />
            Unggah Poster
          </button>

          {templates.length > 0 && activeTemplate && (
            <div className="space-y-3 border-t border-stone-200 pt-4">
              <div>
                <label htmlFor="template-select-drawer" className="block text-xs font-semibold text-stone-700 mb-1.5">
                  Template Tersimpan
                </label>
                <select
                  id="template-select-drawer"
                  value={activeTemplate.id}
                  onChange={(e) => {
                    handleSelectTemplate(e.target.value);
                    setIsMenuDrawerOpen(false);
                  }}
                  className="w-full min-h-[44px] rounded-lg border border-stone-300 bg-white px-3 py-2 text-base font-semibold text-stone-800"
                >
                  {templates.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="export-format-drawer" className="block text-xs font-semibold text-stone-700 mb-1.5">
                  Format Unduhan
                </label>
                <select
                  id="export-format-drawer"
                  value={exportFormat}
                  onChange={(e) => setExportFormat(e.target.value as ExportFormat)}
                  className="w-full min-h-[44px] rounded-lg border border-stone-300 bg-white px-3 py-2 text-base font-semibold text-stone-800"
                >
                  <option value="image/png">PNG (Tajam)</option>
                  <option value="image/jpeg">JPG (Ringan)</option>
                </select>
              </div>

              <button
                type="button"
                onClick={() => {
                  handleDeleteTemplate(activeTemplate.id);
                  setIsMenuDrawerOpen(false);
                }}
                className="inline-flex w-full min-h-[44px] items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-800 hover:bg-stone-100"
              >
                <AppIcon name="trash" className="h-4 w-4" />
                Hapus Template
              </button>
            </div>
          )}
        </div>
      </MobileDrawer>

      {activeTemplate && (
        <MobileDrawer
          open={isStyleDrawerOpen}
          onClose={() => setIsStyleDrawerOpen(false)}
          title="Atur Teks"
          side="right"
        >
          <FieldControls
            activeField={activeField}
            field={activeTemplate[activeField]}
            onSelectField={setActiveField}
            onChange={handleUpdateFieldStyle}
          />
        </MobileDrawer>
      )}

      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed bottom-20 lg:bottom-4 left-1/2 z-50 -translate-x-1/2 w-[max-content] max-w-[90vw]"
      >
        {statusMessage && (
          <div className="flex items-center gap-2 rounded-full bg-stone-900 px-4 py-2.5 text-xs font-semibold text-white shadow-lg">
            <AppIcon name="check" className="h-4 w-4 text-white shrink-0" />
            <span className="truncate">{statusMessage}</span>
          </div>
        )}
      </div>

      <main className={`mx-auto w-full max-w-[1440px] flex-1 ${activeTemplate ? 'pb-20 lg:pb-0' : ''}`}>
        {isLoading ? (
          <div className="flex h-64 items-center justify-center text-sm text-stone-600">
            Memuat...
          </div>
        ) : !activeTemplate ? (
          <OnboardingDropzone
            isDraggingFile={isDraggingFile}
            onDragStateChange={setIsDraggingFile}
            onDropFile={handleDrop}
            onPickFile={() => fileInputRef.current?.click()}
            onUseSample={handleUseSamplePoster}
          />
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)_300px] xl:grid-cols-[350px_minmax(0,1fr)_350px] lg:divide-x lg:divide-stone-200 lg:border-b lg:border-stone-200 lg:bg-white items-stretch">
              <div className="hidden lg:block p-5 bg-stone-50/50">
                <FieldControls
                  activeField={activeField}
                  field={activeTemplate[activeField]}
                  onSelectField={setActiveField}
                  onChange={handleUpdateFieldStyle}
                />
              </div>

              <div
                className="flex flex-col items-center lg:p-5 bg-white min-w-0"
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDraggingFile(true);
                }}
                onDragLeave={() => setIsDraggingFile(false)}
                onDrop={handleDrop}
              >
                <div className="w-full flex items-center justify-between gap-2 border-b border-stone-200 bg-white px-3.5 py-2 lg:mb-3 lg:rounded-xl lg:border">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="text-xs font-semibold text-stone-600 shrink-0">Pratinjau:</span>
                    <span className="truncate text-xs font-bold text-stone-900">
                      {activeReseller ? `${activeReseller.name || '-'} (${activeReseller.phone || '-'})` : 'Contoh'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowGuides((v) => !v)}
                    aria-pressed={!showGuides}
                    className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-stone-200 px-2.5 py-1 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                  >
                    <AppIcon name={showGuides ? 'eye-off' : 'eye'} className="h-3.5 w-3.5" />
                    <span>Panduan</span>
                  </button>
                </div>

                <PosterCanvas
                  template={activeTemplate}
                  posterImage={posterImage}
                  previewName={previewTarget.name}
                  previewPhone={previewTarget.phone}
                  activeField={activeField}
                  showGuides={showGuides}
                  onSelectField={setActiveField}
                  onUpdateFieldPos={handleUpdateFieldPos}
                />

                <div className="mt-4 hidden lg:flex items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleCopyOne(previewTarget)}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50 active:scale-[0.98]"
                  >
                    <AppIcon name="copy" className="h-4 w-4 text-stone-700" />
                    Salin
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadOne(previewTarget)}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 active:scale-[0.98]"
                  >
                    <AppIcon name="download" className="h-4 w-4" />
                    Unduh
                  </button>
                </div>
              </div>

              <div className="border-t border-stone-200 lg:border-t-0 bg-stone-50/60 p-3.5 sm:p-5">
                <ResellerPanel
                  resellers={resellers}
                  activeResellerId={activeResellerIdState}
                  isExportingZip={isExportingZip}
                  zipProgress={zipProgress}
                  onSelectReseller={(id) => {
                    setActiveResellerIdState(id);
                    setActiveResellerId(id);
                  }}
                  onAddReseller={handleAddReseller}
                  onAddResellersBatch={handleAddResellersBatch}
                  onUpdateReseller={handleUpdateReseller}
                  onDeleteReseller={handleDeleteReseller}
                  onDownloadOne={handleDownloadOne}
                  onCopyOne={handleCopyOne}
                  onDownloadAllZip={handleDownloadAllZip}
                />
              </div>
            </div>

            <div className="fixed inset-x-0 bottom-0 z-30 border-t border-stone-200 bg-white px-3.5 pt-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] lg:hidden">
              <div className="mx-auto flex max-w-lg items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    supportsFileShare ? handleShareOne(previewTarget) : handleCopyOne(previewTarget)
                  }
                  className="inline-flex flex-1 min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm font-semibold text-stone-800 active:scale-[0.98]"
                >
                  <AppIcon name={supportsFileShare ? 'share' : 'copy'} className="h-4 w-4 text-red-700" />
                  {supportsFileShare ? 'Bagikan' : 'Salin'}
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadOne(previewTarget)}
                  className="inline-flex flex-[1.4] min-h-[46px] items-center justify-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 active:scale-[0.98]"
                >
                  <AppIcon name="download" className="h-4 w-4" />
                  Unduh
                </button>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
