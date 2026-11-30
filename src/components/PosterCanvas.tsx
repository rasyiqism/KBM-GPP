import { useEffect, useRef, useState } from 'react';
import type { FieldKey, FieldStyle, PosterTemplate } from '../types';
import { renderPosterToCanvas } from '../utils/posterRenderer';

interface PosterCanvasProps {
  template: PosterTemplate;
  posterImage: HTMLImageElement | null;
  previewName: string;
  previewPhone: string;
  activeField: FieldKey;
  showGuides: boolean;
  onSelectField: (field: FieldKey) => void;
  onUpdateFieldPos: (field: FieldKey, x: number, y: number) => void;
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

export function PosterCanvas({
  template,
  posterImage,
  previewName,
  previewPhone,
  activeField,
  showGuides,
  onSelectField,
  onUpdateFieldPos,
}: PosterCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [draggingField, setDraggingField] = useState<FieldKey | null>(null);
  const dragStartRef = useRef<{
    pointerX: number;
    pointerY: number;
    fieldX: number;
    fieldY: number;
  } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !posterImage) return;

    // Ensure fonts are loaded before drawing so Canvas uses the chosen Google Font
    let cancelled = false;
    const draw = () => {
      if (cancelled) return;
      renderPosterToCanvas(canvas, posterImage, template, {
        name: previewName,
        phone: previewPhone,
      });
    };

    draw();
    if (document.fonts?.ready) {
      document.fonts.ready.then(draw);
    }

    return () => {
      cancelled = true;
    };
  }, [posterImage, template, previewName, previewPhone]);

  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    fieldKey: FieldKey,
    field: FieldStyle,
  ) => {
    e.preventDefault();
    e.stopPropagation();
    onSelectField(fieldKey);
    setDraggingField(fieldKey);
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      fieldX: field.x,
      fieldY: field.y,
    };
  };

  const handlePointerMove = (
    e: React.PointerEvent<HTMLDivElement>,
    fieldKey: FieldKey,
  ) => {
    if (draggingField !== fieldKey || !dragStartRef.current || !containerRef.current) {
      return;
    }
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dx = (e.clientX - dragStartRef.current.pointerX) / rect.width;
    const dy = (e.clientY - dragStartRef.current.pointerY) / rect.height;

    onUpdateFieldPos(
      fieldKey,
      clamp(dragStartRef.current.fieldX + dx, 0.03, 0.97),
      clamp(dragStartRef.current.fieldY + dy, 0.03, 0.97),
    );
  };

  const handlePointerUp = (
    e: React.PointerEvent<HTMLDivElement>,
    fieldKey: FieldKey,
  ) => {
    if (draggingField === fieldKey) {
      setDraggingField(null);
      dragStartRef.current = null;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLDivElement>,
    fieldKey: FieldKey,
    field: FieldStyle,
  ) => {
    const step = e.shiftKey ? 0.025 : 0.005;
    let nx = field.x;
    let ny = field.y;
    let handled = true;

    switch (e.key) {
      case 'ArrowLeft':
        nx -= step;
        break;
      case 'ArrowRight':
        nx += step;
        break;
      case 'ArrowUp':
        ny -= step;
        break;
      case 'ArrowDown':
        ny += step;
        break;
      default:
        handled = false;
    }

    if (handled) {
      e.preventDefault();
      onUpdateFieldPos(fieldKey, clamp(nx, 0.03, 0.97), clamp(ny, 0.03, 0.97));
    }
  };

  const renderHandle = (fieldKey: FieldKey, label: string, field: FieldStyle) => {
    if (!field.enabled || !showGuides) return null;
    const isActive = activeField === fieldKey;
    const isDragging = draggingField === fieldKey;

    let transformX = '-50%';
    if (field.align === 'left') transformX = '-10%';
    if (field.align === 'right') transformX = '-90%';

    return (
      <div
        key={fieldKey}
        role="button"
        tabIndex={0}
        aria-label={`Posisi ${label}. Seret atau gunakan tombol panah untuk menggeser.`}
        onPointerDown={(e) => handlePointerDown(e, fieldKey, field)}
        onPointerMove={(e) => handlePointerMove(e, fieldKey)}
        onPointerUp={(e) => handlePointerUp(e, fieldKey)}
        onPointerCancel={(e) => handlePointerUp(e, fieldKey)}
        onKeyDown={(e) => handleKeyDown(e, fieldKey, field)}
        onFocus={() => onSelectField(fieldKey)}
        style={{
          left: `${field.x * 100}%`,
          top: `${field.y * 100}%`,
          transform: `translate(${transformX}, -50%)`,
          touchAction: 'none',
        }}
        className={`absolute select-none cursor-grab active:cursor-grabbing rounded-md px-5 py-3 min-h-[34px] flex items-center justify-center transition-shadow ${
          isActive
            ? 'ring-2 ring-red-500 bg-red-500/10'
            : 'ring-1 ring-dashed ring-stone-700/60 bg-white/10 hover:ring-red-500'
        } ${isDragging ? 'scale-[1.03]' : ''}`}
      >
        <span
          className={`pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] font-bold tracking-wide shadow-xs ${
            isActive
              ? 'bg-red-600 text-white'
              : 'bg-stone-800/85 text-white'
          }`}
        >
          {label}
        </span>
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center justify-center w-full">
      <div
        ref={containerRef}
        className="relative w-full sm:w-auto max-w-full overflow-hidden rounded-none border-0 bg-white sm:rounded-xl sm:border sm:border-stone-200 sm:shadow-md sm:max-h-[56vh] lg:max-h-[68vh]"
        style={{
          aspectRatio: `${template.width} / ${template.height}`,
        }}
      >
        <canvas
          ref={canvasRef}
          aria-label={`Pratinjau poster ${template.name}`}
          className="block h-full w-full"
        />

        {/* Center vertical alignment guide when dragging near center */}
        {showGuides && draggingField && Math.abs(template[draggingField].x - 0.5) < 0.015 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 border-l border-dashed border-red-500/80"
          />
        )}

        {renderHandle('nameField', 'Nama', template.nameField)}
        {renderHandle('phoneField', 'No. HP', template.phoneField)}
      </div>

      {showGuides && (
        <p className="mt-2.5 px-3 text-center text-xs text-stone-600">
          Seret kotak <span className="font-semibold text-stone-900">Nama</span> atau{' '}
          <span className="font-semibold text-stone-900">No. HP</span> langsung di atas poster.
        </p>
      )}
    </div>
  );
}
