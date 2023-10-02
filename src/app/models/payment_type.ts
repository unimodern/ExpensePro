export interface PaymentType {
    payment_type_id: number;
    payment_type_name: string;
    card_last_digits: string | null;
    cardholder_name: string | null;
    bank_name: string | null;
    is_default: boolean;    
  }