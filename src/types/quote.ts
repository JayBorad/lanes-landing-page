export interface Surcharge {
  name: string;
  amount: number;
  currency: string;
  category: 'fuel' | 'terminal' | 'documentation' | 'customs' | 'handling' | 'other';
}

export interface Quote {
  id: string;
  carrier: string;
  logo: string;
  origin: string;
  destination: string;
  baseRate: number;
  currency: string;
  surcharges: Surcharge[];
  totalCost: number;
  transitDays: number;
  volume: number;
  volumeUnit: string;
  weight: number;
  weightUnit: string;
  uploadedFile: string;
  warnings?: string[];
  tags?: ('cheapest' | 'fastest')[];
}

export interface ProcessingFile {
  name: string;
  size: number;
  type: string;
  progress: number;
  status: 'uploading' | 'processing' | 'complete' | 'error';
}
