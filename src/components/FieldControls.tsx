import { useId } from 'react';
import {
  FONT_OPTIONS,
  type FieldKey,
  type FieldStyle,
  type FontWeightOption,
  type TextAlignOption,
} from '../types';
import { AppIcon, type AppIconName } from './AppIcon';

interface FieldControlsProps {
  activeField: FieldKey;
  field: FieldStyle;
  onSelectField: (field: FieldKey) => void;
  onChange: (updated: FieldStyle) => void;
}

const COLOR_SWATCHES = [
  '#111827',
  '#ffffff',
  '#065f46',
  '#dc2626',
  '#1d4ed8',
  '#b45309',
];

const ALIGN_OPTIONS: { val: TextAlignOption; icon: AppIconName; label: string }[] = [
  { val: 'left', icon: 'align-left', label: 'Rata kiri' },
  { val: 'center', icon: 'align-center', label: 'Rata tengah' },
  { val: 'right', icon: 'align-right', label: 'Rata kanan' },
];

export function FieldControls({
  activeField,
  field,
  onSelectField,
  onChange,
}: FieldControlsProps) {
  const uid = useId();
  const update = (patch: Partial<FieldStyle>) => {
    onChange({ ...field, ...patch });
  };

  return (
    <section aria-labelledby={`${uid}-heading`} className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 id={`${uid}-heading`} className="text-sm font-bold text-stone-900">
          Gaya Teks
        </h2>
        <button
          type="button"
          onClick={() => update({ x: 0.5 })}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50 active:scale-[0.98]"
          title="Posisikan teks tepat di tengah secara horizontal"
        >
          <AppIcon name="center-x" className="h-3.5 w-3.5 text-red-700" />
          Tengahkan
        </button>
      </div>

      <div
        className="grid grid-cols-2 gap-1.5 rounded-xl bg-stone-100 p-1"
        role="tablist"
        aria-label="Pilih field teks"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeField === 'nameField'}
          onClick={() => onSelectField('nameField')}
          className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
            activeField === 'nameField'
              ? 'bg-white text-red-800 shadow-xs'
              : 'text-stone-700 hover:text-stone-900'
          }`}
        >
          Nama
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeField === 'phoneField'}
          onClick={() => onSelectField('phoneField')}
          className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
            activeField === 'phoneField'
              ? 'bg-white text-red-800 shadow-xs'
              : 'text-stone-700 hover:text-stone-900'
          }`}
        >
          No. HP
        </button>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-stone-200 bg-white px-3.5 py-2.5">
        <label htmlFor={`${uid}-enabled`} className="text-sm font-medium text-stone-800">
          Tampilkan {activeField === 'nameField' ? 'Nama' : 'No. HP'}
        </label>
        <input
          id={`${uid}-enabled`}
          type="checkbox"
          checked={field.enabled}
          onChange={(e) => update({ enabled: e.target.checked })}
          className="h-4 w-4 rounded accent-red-600"
        />
      </div>

      {field.enabled && (
        <div className="space-y-3.5 rounded-xl border border-stone-200 bg-white p-3.5">
          <div>
            <label htmlFor={`${uid}-prefix`} className="block text-xs font-semibold text-stone-700 mb-1">
              Awalan Teks
            </label>
            <input
              id={`${uid}-prefix`}
              type="text"
              value={field.prefix}
              onChange={(e) => update({ prefix: e.target.value })}
              placeholder={activeField === 'phoneField' ? 'Contoh: WA: ' : 'Contoh: Agen: '}
              className="w-full min-h-[44px] rounded-lg border border-stone-300 px-3 py-2 text-base sm:text-sm text-stone-900 placeholder:text-stone-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label htmlFor={`${uid}-font`} className="block text-xs font-semibold text-stone-700 mb-1">
                Huruf
              </label>
              <select
                id={`${uid}-font`}
                value={field.fontFamily}
                onChange={(e) => update({ fontFamily: e.target.value })}
                className="w-full min-h-[44px] rounded-lg border border-stone-300 bg-white px-2.5 py-2 text-base sm:text-sm text-stone-900"
              >
                {FONT_OPTIONS.map((opt) => (
                  <option key={opt.label} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`${uid}-weight`} className="block text-xs font-semibold text-stone-700 mb-1">
                Ketebalan
              </label>
              <select
                id={`${uid}-weight`}
                value={field.fontWeight}
                onChange={(e) => update({ fontWeight: e.target.value as FontWeightOption })}
                className="w-full min-h-[44px] rounded-lg border border-stone-300 bg-white px-2.5 py-2 text-base sm:text-sm text-stone-900"
              >
                <option value="400">Normal</option>
                <option value="600">Semi Bold</option>
                <option value="700">Bold</option>
                <option value="800">Extra Bold</option>
              </select>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label htmlFor={`${uid}-size`} className="text-xs font-semibold text-stone-700">
                Ukuran
              </label>
              <span className="text-xs font-mono text-stone-600">{field.fontSize}px</span>
            </div>
            <input
              id={`${uid}-size`}
              type="range"
              min={16}
              max={110}
              value={field.fontSize}
              onChange={(e) => update({ fontSize: Number(e.target.value) })}
              className="w-full accent-red-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <div>
              <label htmlFor={`${uid}-color`} className="block text-xs font-semibold text-stone-700 mb-1.5">
                Warna
              </label>
              <div className="flex items-center gap-1.5 flex-wrap">
                <input
                  id={`${uid}-color`}
                  type="color"
                  value={field.color}
                  onChange={(e) => update({ color: e.target.value })}
                  className="h-9 w-9 rounded border border-stone-300 p-0.5 bg-white"
                />
                {COLOR_SWATCHES.map((swatch) => (
                  <button
                    key={swatch}
                    type="button"
                    aria-label={`Pilih warna ${swatch}`}
                    onClick={() => update({ color: swatch })}
                    style={{ backgroundColor: swatch }}
                    className={`h-7 w-7 rounded-full border transition-transform ${
                      field.color.toLowerCase() === swatch
                        ? 'border-red-700 ring-2 ring-red-500/40 scale-110'
                        : 'border-stone-300 hover:scale-105'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-stone-700 mb-1.5">Perataan</span>
              <div className="inline-flex rounded-lg border border-stone-200 bg-stone-50 p-0.5">
                {ALIGN_OPTIONS.map(({ val, icon, label }) => (
                  <button
                    key={val}
                    type="button"
                    aria-label={label}
                    aria-pressed={field.align === val}
                    onClick={() => update({ align: val })}
                    className={`min-h-[38px] min-w-[38px] flex items-center justify-center rounded-md transition-colors ${
                      field.align === val
                        ? 'bg-white text-red-800 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    <AppIcon name={icon} className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-stone-200 pt-3 space-y-2.5">
            <div className="flex items-center justify-between">
              <label htmlFor={`${uid}-bg-enabled`} className="text-xs font-semibold text-stone-700">
                Latar Teks
              </label>
              <input
                id={`${uid}-bg-enabled`}
                type="checkbox"
                checked={field.bgEnabled}
                onChange={(e) => update({ bgEnabled: e.target.checked })}
                className="h-4 w-4 rounded accent-red-600"
              />
            </div>

            {field.bgEnabled && (
              <div className="grid grid-cols-2 gap-2.5 rounded-lg bg-stone-50 p-2.5">
                <div>
                  <label htmlFor={`${uid}-bg-color`} className="block text-[11px] font-semibold text-stone-700 mb-1">
                    Warna Latar
                  </label>
                  <input
                    id={`${uid}-bg-color`}
                    type="color"
                    value={field.bgColor}
                    onChange={(e) => update({ bgColor: e.target.value })}
                    className="h-8 w-full rounded border border-stone-300 bg-white p-0.5"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor={`${uid}-bg-opacity`} className="text-[11px] font-semibold text-stone-700">
                      Opasitas
                    </label>
                    <span className="text-[11px] font-mono text-stone-600">
                      {Math.round(field.bgOpacity * 100)}%
                    </span>
                  </div>
                  <input
                    id={`${uid}-bg-opacity`}
                    type="range"
                    min={0.2}
                    max={1}
                    step={0.05}
                    value={field.bgOpacity}
                    onChange={(e) => update({ bgOpacity: Number(e.target.value) })}
                    className="w-full accent-red-600"
                  />
                </div>
              </div>
            )}

            <div className="flex items-center justify-between">
              <label htmlFor={`${uid}-shadow`} className="text-xs font-semibold text-stone-700">
                Bayangan Teks
              </label>
              <input
                id={`${uid}-shadow`}
                type="checkbox"
                checked={field.shadowEnabled}
                onChange={(e) => update({ shadowEnabled: e.target.checked })}
                className="h-4 w-4 rounded accent-red-600"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
