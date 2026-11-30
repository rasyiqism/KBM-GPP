import { AppIcon } from './AppIcon';

interface OnboardingDropzoneProps {
  isDraggingFile: boolean;
  onDragStateChange: (dragging: boolean) => void;
  onDropFile: (e: React.DragEvent<HTMLDivElement>) => void;
  onPickFile: () => void;
  onUseSample: () => void;
}

export function OnboardingDropzone({
  isDraggingFile,
  onDragStateChange,
  onDropFile,
  onPickFile,
  onUseSample,
}: OnboardingDropzoneProps) {
  return (
    <div className="mx-auto max-w-xl py-8 px-3.5 sm:px-0">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          onDragStateChange(true);
        }}
        onDragLeave={() => onDragStateChange(false)}
        onDrop={onDropFile}
        className={`rounded-2xl border-2 border-dashed p-7 sm:p-10 text-center transition-colors ${
          isDraggingFile
            ? 'border-red-600 bg-red-50'
            : 'border-stone-300 bg-white'
        }`}
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-700">
          <AppIcon name="upload" className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-lg sm:text-xl font-extrabold tracking-tight text-stone-900">
          Unggah Poster Kosong
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-stone-600 leading-relaxed">
          Unggah pamflet yang kolom nama atau nomor HP-nya masih kosong, lalu generate untuk semua reseller.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onPickFile}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 active:scale-[0.98]"
          >
            <AppIcon name="upload" className="h-4 w-4" />
            Unggah
          </button>
          <button
            type="button"
            onClick={onUseSample}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-800 hover:bg-stone-50 active:scale-[0.98]"
          >
            <AppIcon name="poster" className="h-4 w-4 text-red-700" />
            Contoh
          </button>
        </div>

        <p className="mt-4 text-xs text-stone-600">
          PNG, JPG, WebP • Diproses lokal di browser
        </p>
      </div>
    </div>
  );
}
