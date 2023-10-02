import { Category } from "./category";

export interface Receipt {
  receipt_id: number;
  title: string;
  date: string;
  date_str: string;
  category_id: number;
  occasion_id: number;
  image_filenames: string[]; // Store multiple image filenames as an array
  tags: string[]; // Store tags as an array
  location: string;
  currency: string;
  vendor_name: string;
  payment_type_id: number;
  tax_amount: number;
  tax_rate: number;
  status: string;
  amount: number;
  amount_str: string;
  description: string; // Description field can include mileage, attachments, and notes
  category_name: string;
  payment_type_name: string;
  occasion_name: string;
}
