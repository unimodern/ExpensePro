// receipt-data.interface.ts
export interface ReceiptData {
    title: string;
    date: string;
    category_id: number;
    event_id: number;
    image_filenames: string[];  // Store multiple image filenames as an array
    category: string;
    tags: string[];             // Store tags as an array
    event_association: string;
    location: string;
    currency: string;
    vendor_name: string;
    payment_type_id: number;
    tax_amount: number;
    tax_rate: number;
    payment_status: string;
    receipt_amount: number;
    description: string;        // Description field can include mileage, attachments, and notes
  }
  