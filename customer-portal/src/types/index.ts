export interface User {
  id: string;
  email: string;
  name: string;
  company: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  partNumber: string;
  partName: string;
  quantity: number;
  status: 'pending' | 'in-production' | 'quality-check' | 'shipped' | 'delivered';
  orderDate: string;
  estimatedDelivery: string;
  unitPrice: number;
  total: number;
}

export interface Quote {
  id: string;
  quoteNumber: string;
  partNumber: string;
  partName: string;
  quantity: number;
  status: 'draft' | 'submitted' | 'under-review' | 'approved' | 'expired';
  requestDate: string;
  validUntil: string;
  unitPrice?: number;
  total?: number;
  notes?: string;
}

export interface Part {
  id: string;
  partNumber: string;
  name: string;
  description: string;
  revision: string;
  material: string;
  lastOrdered?: string;
  fileName?: string;
  fileType?: string;
  uploadDate: string;
  status: 'active' | 'pending-review' | 'obsolete';
}
