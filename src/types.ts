export type FieldKey = 'nameField' | 'phoneField';

export type TextAlignOption = 'left' | 'center' | 'right';
export type FontWeightOption = '400' | '600' | '700' | '800';

export interface FieldStyle {
  enabled: boolean;
  /** Normalized horizontal coordinate (0 to 1) relative to poster width */
  x: number;
  /** Normalized vertical coordinate (0 to 1) relative to poster height */
  y: number;
  fontFamily: string;
  /** Font size in px relative to a 1080px wide reference poster */
  fontSize: number;
  fontWeight: FontWeightOption;
  color: string;
  align: TextAlignOption;
  prefix: string;
  bgEnabled: boolean;
  bgColor: string;
  bgOpacity: number;
  bgPaddingX: number;
  bgPaddingY: number;
  bgRadius: number;
  shadowEnabled: boolean;
}

export interface PosterTemplate {
  id: string;
  name: string;
  imageDataUrl: string;
  width: number;
  height: number;
  nameField: FieldStyle;
  phoneField: FieldStyle;
  updatedAt: number;
}

export interface Reseller {
  id: string;
  name: string;
  phone: string;
  createdAt: number;
}

export type ExportFormat = 'image/png' | 'image/jpeg';

export const FONT_OPTIONS: { label: string; value: string }[] = [
  { label: 'Plus Jakarta Sans', value: '"Plus Jakarta Sans", sans-serif' },
  { label: 'Poppins', value: '"Poppins", sans-serif' },
  { label: 'Montserrat', value: '"Montserrat", sans-serif' },
  { label: 'Inter', value: '"Inter", sans-serif' },
  { label: 'Oswald (Tegas)', value: '"Oswald", sans-serif' },
  { label: 'Playfair Display (Elegan)', value: '"Playfair Display", serif' },
];

export function createDefaultNameField(): FieldStyle {
  return {
    enabled: true,
    x: 0.5,
    y: 0.84,
    fontFamily: '"Plus Jakarta Sans", sans-serif',
    fontSize: 40,
    fontWeight: '700',
    color: '#111827',
    align: 'center',
    prefix: '',
    bgEnabled: false,
    bgColor: '#ffffff',
    bgOpacity: 0.9,
    bgPaddingX: 24,
    bgPaddingY: 12,
    bgRadius: 12,
    shadowEnabled: false,
  };
}

export function createDefaultPhoneField(): FieldStyle {
  return {
    enabled: true,
    x: 0.5,
    y: 0.91,
    fontFamily: '"Plus Jakarta Sans", sans-serif',
    fontSize: 44,
    fontWeight: '800',
    color: '#065f46',
    align: 'center',
    prefix: 'WA: ',
    bgEnabled: false,
    bgColor: '#ffffff',
    bgOpacity: 0.9,
    bgPaddingX: 24,
    bgPaddingY: 12,
    bgRadius: 12,
    shadowEnabled: false,
  };
}
