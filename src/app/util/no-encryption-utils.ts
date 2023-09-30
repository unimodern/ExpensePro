import { capSQLiteSet } from '@capacitor-community/sqlite';
export const createSchema: string = `
-- Create the PaymentTypes table
CREATE TABLE IF NOT EXISTS PaymentTypes (
    payment_type_id INTEGER PRIMARY KEY,
    payment_type_name TEXT,
    card_last_digits TEXT,
    cardholder_name TEXT,
    bank_name TEXT
);

-- Create the Categories table
CREATE TABLE IF NOT EXISTS Categories (
    category_id INTEGER PRIMARY KEY,
    category_name TEXT
);

-- Create the Event table
CREATE TABLE IF NOT EXISTS Events (
    event_id INTEGER PRIMARY KEY,
    event_name TEXT
);

-- Create the Receipts table
CREATE TABLE IF NOT EXISTS Receipts (
    receipt_id INTEGER PRIMARY KEY,
    title TEXT,
    date DATE,
    category_id INTEGER REFERENCES Categories(category_id),
    event_id INTEGER REFERENCES Events(event_id),
    transaction_type_id INTEGER REFERENCES TransactionTypes(transaction_type_id),
    image_filenames TEXT,  -- Store multiple image filenames as a comma-separated string
    tags TEXT,             -- Store tags as a comma-separated string
    location TEXT,
    currency TEXT,
    vendor_name TEXT,
    payment_type_id INTEGER REFERENCES PaymentTypes(payment_type_id),
    tax_amount DECIMAL(10, 2),
    tax_rate DECIMAL(5, 2),
    payment_status TEXT,
    receipt_amount DECIMAL(10, 2),
    description TEXT        -- Description field can include mileage, attachments, and notes
);

CREATE INDEX IF NOT EXISTS idx_event_type_id ON Receipts (event_id);
CREATE INDEX IF NOT EXISTS idx_transaction_type_id ON Receipts (transaction_type_id);
CREATE INDEX IF NOT EXISTS idx_payment_type_id ON Receipts (payment_type_id);

`;

export const initial: string = `
INSERT INTO Categories (category_name) VALUES
  ('Groceries'),
  ('Entertainment'),
  ('Transportation'),
  ('Dining Out');

-- Insert sample data into the Events table
INSERT INTO Events (event_name) VALUES
  ('General'),
  ('Travel 1');

-- Insert sample data into the PaymentTypes table
INSERT INTO PaymentTypes (payment_type_name, card_last_digits, cardholder_name, bank_name) VALUES
  ('Cash', NULL, NULL, NULL),
  ('MasterCard I', '1234', 'John Doe', 'Bank A'),
  ('Visa Card I', '5678', 'Jane Smith', 'Bank B'),
  ('Debit', '9876', 'Robert Johnson', 'Bank C'),
  ('Mobile Payment', NULL, NULL, NULL);
`;