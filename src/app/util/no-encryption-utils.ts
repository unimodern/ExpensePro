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
  ('Housing', 0),
  ('Transportation', 0),
  ('Dining out', 0),
  ('Healthcare', 0),
  ('Utilities', 0),
  ('Debt Payments', 0),
  ('Entertainment/Recreation', 0),
  ('Education', 0),
  ('Personal Care', 0),
  ('Savings/Investments', 0),
  ('Childcare', 0),
  ('Education', 0),
  ('Insurance', 0),
  ('Donations', 0),
  ('Taxes', 0),
  ('Miscellaneous', 0)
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
  ('Credit Card', '1234', 'John Doe', 'Bank A', 0),
  ('Debit Card', '5678', 'Jane Smith', 'Bank B', 0),
  ('Cash', NULL, NULL, NULL, 0),
  ('PayPal', '9876', 'Robert Johnson', 'PayPal', 0),
  ('Travel Card', '4321', 'Alice Brown', 'Bank C', 0),
  ('Apple Pay', NULL, NULL, NULL, 0); 
`
;
export const initial_receipts_itmes: string = `
-- Inserting dummy receipts into the Receipts table
INSERT INTO Receipts (title, date, category_id, occasion_id, payment_type_id, image_filenames, tags, location, currency, vendor_name, tax_amount, tax_rate, status, amount, description)
VALUES
  ('Grocery Shopping', '2023-09-15', 1, 1, 1, 'assets/images/receipt1.jpg', 'groceries,food', 'Local Market', 'USD', 'FreshMart', 5.00, 7.5, 'Paid', 67.50, 'Weekly grocery shopping'),
  ('Monthly Rent', '2023-09-01', 2, 1, 1, 'assets/images/receipt2.jpg', 'rent,housing', '123 Main St', 'USD', 'Property Management', 0.00, 0.0, 'Paid', 1200.00, 'Rent for September'),
  ('Gasoline Refill', '2023-09-10', 3, 1, 4, 'assets/images/receipt3.jpg', 'fuel,transportation', 'Shell Station', 'USD', 'Shell', 4.00, 8.0, 'Paid', 50.00, 'Car fuel refill'),
  ('Dinner with Friends', '2023-09-05', 4, 1, 1, 'assets/images/receipt4.jpg', 'dining-out,food', 'Local Bistro', 'USD', 'Bistro XYZ', 7.00, 7.0, 'Paid', 100.00, 'Casual dinner outing'),
  ('Doctor Visit', '2023-08-25', 5, 1, 3, 'assets/images/receipt5.jpg', 'healthcare,medical', 'City Clinic', 'USD', 'City Clinic', 25.00, 10.0, 'Paid', 250.00, 'Annual checkup'),
  ('Electricity Bill', '2023-09-10', 6, 1, 1, 'assets/images/receipt6.jpg', 'utilities,bills', 'Your Utility Co.', 'USD', 'Your Utility Co.', 10.00, 5.0, 'Paid', 200.00, 'Monthly electricity bill'),
  ('Credit Card Payment', '2023-09-02', 7, 1, 2, 'assets/images/receipt7.jpg', 'debt-payments,finance', NULL, 'USD', 'My Bank', 0.00, 0.0, 'Paid', 300.00, 'Credit card payment'),
  ('Movie Night', '2023-09-08', 8, 1, 1, 'assets/images/receipt8.jpg', 'entertainment,fun', 'City Cinema', 'USD', 'City Cinema', 3.00, 7.5, 'Paid', 40.00, 'Movie night with friends'),
  ('Textbook Purchase', '2023-08-20', 9, 1, 2, 'assets/images/receipt9.jpg', 'education,books', 'Local Bookstore', 'USD', 'Bookstore XYZ', 2.00, 5.0, 'Paid', 30.00, 'Purchase of textbooks'),
  ('Haircut', '2023-09-12', 10, 1, 1, 'assets/images/receipt10.jpg', 'personal-care,grooming', 'Salon Glam', 'USD', 'Salon Glam', 2.50, 5.0, 'Paid', 35.00, 'Haircut and styling'),
  ('401(k) Contribution', '2023-09-15', 11, 1, 2, 'assets/images/receipt11.jpg', 'savings-investments,finance', NULL, 'USD', 'Your Investment Co.', 0.00, 0.0, 'Paid', 500.00, 'Monthly 401(k) contribution'),
  ('Childcare Services', '2023-09-03', 12, 1, 1, 'assets/images/receipt12.jpg', 'childcare,kids', 'Little Angels Daycare', 'USD', 'Little Angels Daycare', 50.00, 10.0, 'Paid', 500.00, 'Monthly childcare services'),
  ('Online Course Fee', '2023-09-07', 13, 1, 2, 'assets/images/receipt13.jpg', 'education,online', NULL, 'USD', 'Online Learning', 5.00, 5.0, 'Paid', 50.00, 'Enrollment in an online course'),
  ('Life Insurance Premium', '2023-09-05', 14, 1, 1, 'assets/images/receipt14.jpg', 'insurance,finance', NULL, 'USD', 'Insurance Co.', 20.00, 5.0, 'Paid', 400.00, 'Monthly life insurance premium'),
  ('Charitable Donation', '2023-09-10', 15, 1, 1, 'assets/images/receipt15.jpg', 'donations,charity', NULL, 'USD', 'Charity Foundation', 10.00, 5.0, 'Paid', 200.00, 'Donation to a local charity'),
  ('Airfare to Rome', '2023-09-20', 3, 2, 2, 'assets/images/receipt16.jpg', 'transportation,travel', 'Rome Fiumicino Airport', 'EUR', 'Airlines Italia', 30.00, 10.0, 'Paid', 300.00, 'Round-trip flight to Rome'),
  ('Hotel Accommodation', '2023-09-21', 2, 2, 1, 'assets/images/receipt17.jpg', 'housing,travel', 'Hotel Roma', 'EUR', 'Hotel Roma', 5.00, 7.5, 'Paid', 150.00, 'Stay at Hotel Roma'),
  ('Rome Metro Pass', '2023-09-21', 3, 2, 4, 'assets/images/receipt18.jpg', 'transportation,travel', 'Rome Metro', 'EUR', 'Rome Metro', 1.50, 5.0, 'Paid', 15.00, 'Metro pass for the duration of the trip'),
  ('Colosseum Entrance', '2023-09-22', 8, 2, 2, 'assets/images/receipt19.jpg', 'entertainment,travel', 'Colosseum, Rome', 'EUR', 'Colosseum Tickets', 5.00, 10.0, 'Paid', 50.00, 'Entrance fee to Colosseum'),
  ('Roman Forum Tour', '2023-09-22', 8, 2, 2, 'assets/images/receipt20.jpg', 'entertainment,travel', 'Roman Forum, Rome', 'EUR', 'Roman Forum Tours', 2.00, 5.0, 'Paid', 20.00, 'Guided tour of Roman Forum'),
  ('Italian Cuisine', '2023-09-22', 4, 2, 1, 'assets/images/receipt21.jpg', 'dining-out,food', 'Trattoria Buon Gusto', 'EUR', 'Trattoria Buon Gusto', 3.00, 7.5, 'Paid', 40.00, 'Authentic Italian dinner'),
  ('Vatican Museum Tickets', '2023-09-23', 8, 2, 2, 'assets/images/receipt22.jpg', 'entertainment,travel', 'Vatican City', 'EUR', 'Vatican Museum', 7.00, 10.0, 'Paid', 70.00, 'Tickets for Vatican Museum'),
  ('Sistine Chapel Tour', '2023-09-23', 8, 2, 2, 'assets/images/receipt23.jpg', 'entertainment,travel', 'Vatican City', 'EUR', 'Sistine Chapel Tours', 3.00, 5.0, 'Paid', 30.00, 'Guided tour of Sistine Chapel'),
  ('Gelato Delight', '2023-09-23', 4, 2, 1, 'assets/images/receipt24.jpg', 'dining-out,food', 'Gelateria Romana', 'EUR', 'Gelateria Romana', 1.50, 7.5, 'Paid', 20.00, 'Indulging in Italian gelato'),
  ('Souvenir Shopping', '2023-09-24', 15, 2, 2, 'assets/images/receipt25.jpg', 'donations,souvenirs', 'Via del Corso, Rome', 'EUR', 'Street Market', 1.00, 5.0, 'Paid', 10.00, 'Purchase of souvenirs in Rome');


`;