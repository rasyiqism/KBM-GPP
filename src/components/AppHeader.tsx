import type { ExportFormat, PosterTemplate } from '../types';
import { AppIcon } from './AppIcon';

interface AppHeaderProps {
  templates: PosterTemplate[];
  activeTemplate: PosterTemplate | null;
  exportFormat: ExportFormat;
  isMenuDrawerOpen: boolean;
  isStyleDrawerOpen: boolean;
  onOpenMenuDrawer: () => void;
  onOpenStyleDrawer: () => void;
  onSelectTemplate: (id: string) => void;
  onDeleteTemplate: (id: string) => void;
  onPickFile: () => void;
  onChangeFormat: (format: ExportFormat) => void;
  onSaveTemplate: () => void;
  onCopyPoster: () => void;
  onDownloadPoster: () => void;
}

export function AppHeader({
  templates,
  activeTemplate,
  exportFormat,
  isMenuDrawerOpen,
  isStyleDrawerOpen,
  onOpenMenuDrawer,
  onOpenStyleDrawer,
  onSelectTemplate,
  onDeleteTemplate,
  onPickFile,
  onChangeFormat,
  onSaveTemplate,
  onCopyPoster,
  onDownloadPoster,
}: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-3 py-2 sm:px-6 h-14">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onOpenMenuDrawer}
            aria-label="Buka menu template"
            aria-expanded={isMenuDrawerOpen}
            className="inline-flex lg:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
          >
            <AppIcon name="menu" className="h-5 w-5" />
          </button>

          <div className="hidden lg:flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-600 text-white">
            <AppIcon name="layers" className="h-4 w-4" />
          </div>
          <h1 className="truncate text-sm sm:text-base font-extrabold tracking-tight text-stone-900">
            KBM-GPP (Ganerate Poster Promosi)
          </h1>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {templates.length > 0 && activeTemplate && (
            <div className="hidden lg:flex items-center gap-1.5">
              <label htmlFor="template-select" className="visually-hidden">
                Pilih template poster
              </label>
              <select
                id="template-select"
                value={activeTemplate.id}
                onChange={(e) => onSelectTemplate(e.target.value)}
                className="max-w-[180px] min-h-[40px] rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-800"
              >
                {templates.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => onDeleteTemplate(activeTemplate.id)}
                aria-label={`Hapus template ${activeTemplate.name}`}
                title="Hapus"
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-stone-200 text-stone-600 hover:bg-stone-100 hover:text-stone-900"
              >
                <AppIcon name="trash" className="h-4 w-4" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onPickFile}
            className="hidden lg:inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-50 active:scale-[0.98]"
          >
            <AppIcon name="upload" className="h-4 w-4 text-red-700" />
            <span>Unggah</span>
          </button>

          {activeTemplate && (
            <>
              <button
                type="button"
                onClick={onOpenStyleDrawer}
                aria-expanded={isStyleDrawerOpen}
                className="inline-flex lg:hidden min-h-[44px] items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50 active:scale-[0.98]"
              >
                <AppIcon name="sliders" className="h-4 w-4 text-red-700" />
                <span>Teks</span>
              </button>

              <label htmlFor="export-format" className="visually-hidden">
                Format unduhan
              </label>
              <select
                id="export-format"
                value={exportFormat}
                onChange={(e) => onChangeFormat(e.target.value as ExportFormat)}
                className="hidden lg:block min-h-[40px] rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-800"
              >
                <option value="image/png">PNG</option>
                <option value="image/jpeg">JPG</option>
              </select>

              <button
                type="button"
                onClick={onSaveTemplate}
                className="inline-flex min-h-[44px] lg:min-h-[40px] items-center gap-1.5 rounded-lg border border-stone-300 lg:border-stone-300 bg-red-600 lg:bg-white px-3.5 py-2 text-xs font-semibold text-white lg:text-stone-800 hover:bg-red-700 lg:hover:bg-stone-50 active:scale-[0.98]"
              >
                <AppIcon name="save" className="h-4 w-4 lg:text-stone-700" />
                <span>Simpan</span>
              </button>

              <button
                type="button"
                onClick={onCopyPoster}
                className="hidden lg:inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-50 active:scale-[0.98]"
              >
                <AppIcon name="copy" className="h-4 w-4 text-stone-700" />
                <span>Salin</span>
              </button>

              <button
                type="button"
                onClick={onDownloadPoster}
                className="hidden lg:inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-red-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-red-700 active:scale-[0.98]"
              >
                <AppIcon name="download" className="h-4 w-4" />
                <span>Unduh</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
