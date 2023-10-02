// receipt-data.interface.ts
export interface ReceiptData {
    title: string;
    date: string;
    category_id: number;
    occasion_id: number;
    image_filenames: string[];  // Store multiple image filenames as an array
    category: string;
    tags: string[];             // Store tags as an array
    occasion_association: string;
    location: string;
    currency: string;
    vendor_name: string;
    payment_type_id: number;
    tax_amount: number;
    tax_rate: number;
    status: string;
    amount: number;
    description: string;        // Description field can include mileage, attachments, and notes
  }
  