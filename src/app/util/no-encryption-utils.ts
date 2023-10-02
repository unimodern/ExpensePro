import { capSQLiteSet } from '@capacitor-community/sqlite';
export const initial_receipts: string = `
-- Create the Receipts table
CREATE TABLE IF NOT EXISTS Receipts (
    receipt_id INTEGER PRIMARY KEY,
    title TEXT,
    date DATE,
    category_id INTEGER REFERENCES Categories(category_id),
    occasion_id INTEGER REFERENCES Occasions(occasion_id),
    payment_type_id INTEGER REFERENCES PaymentTypes(payment_type_id),
    image_filenames TEXT,  -- Store multiple image filenames as a comma-separated string
    tags TEXT,             -- Store tags as a comma-separated string
    location TEXT,
    currency TEXT,
    vendor_name TEXT,
    tax_amount DECIMAL(10, 2),
    tax_rate DECIMAL(5, 2),
    status TEXT,
    amount DECIMAL(10, 2),
    description TEXT        -- Description field can include mileage, attachments, and notes
);

CREATE INDEX IF NOT EXISTS idx_occasion_type_id ON Receipts (occasion_id);
CREATE INDEX IF NOT EXISTS idx_occasion_id ON Receipts (occasion_id);
CREATE INDEX IF NOT EXISTS idx_payment_type_id ON Receipts (payment_type_id);

`;

export const initial_categories: string = `
CREATE TABLE IF NOT EXISTS Categories (
  category_id INTEGER PRIMARY KEY,
  category_name TEXT,
  is_default BOOLEAN DEFAULT 0 CHECK (is_default IN (0, 1))
);

INSERT INTO Categories (category_name, is_default) VALUES
  ('Groceries', 1),
  ('Entertainment', 0),
  ('Transportation', 0),
  ('Dining Out', 0);
`;
export const initial_occasions: string = `
CREATE TABLE IF NOT EXISTS Occasions (
  occasion_id INTEGER PRIMARY KEY,
  occasion_name TEXT,
  is_default BOOLEAN DEFAULT 0 CHECK (is_default IN (0, 1))
);
-- Insert sample data into the Occasions table
INSERT INTO Occasions (occasion_name, is_default) VALUES
  ('General', 1),
  ('Travel to Roma', 0);
`;
export const initial_payment_types: string = `
CREATE TABLE IF NOT EXISTS PaymentTypes (
  payment_type_id INTEGER PRIMARY KEY,
  payment_type_name TEXT,
  card_last_digits TEXT,
  cardholder_name TEXT,
  bank_name TEXT,
  is_default BOOLEAN DEFAULT 0 CHECK (is_default IN (0, 1))
);
INSERT INTO PaymentTypes (payment_type_name, card_last_digits, cardholder_name, bank_name, is_default) VALUES
  ('Cash', NULL, NULL, NULL, 1),
  ('MasterCard I', '1234', 'John Doe', 'Bank A', 0),
  ('Visa Card I', '5678', 'Jane Smith', 'Bank B', 0),
  ('Debit', '9876', 'Robert Johnson', 'Bank C', 0),
  ('Mobile Payment', NULL, NULL, NULL, 0);
`;