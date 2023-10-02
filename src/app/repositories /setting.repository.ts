import {
  DBSQLiteValues,
  SQLiteDBConnection,
} from '@capacitor-community/sqlite';
import { Injectable } from '@angular/core';
import { DatabaseService } from '../services/database.service';
import { Receipt } from '../models/receipt';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Category } from '../models/category';
import { Occasion } from '../models/occasion';
import { PaymentType } from '../models/payment_type';

@Injectable()
export class SettingRepository {
  public categories = [];

  constructor(
    private _databaseService: DatabaseService,
    private datePipe: DatePipe,
    private currencyPipe: CurrencyPipe
  ) {}

  async getCategories(): Promise<any[]> {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        var rows: DBSQLiteValues = await db.query('select * from Categories');
        return rows.values;
      }
    );
  }

  async getOccasions(): Promise<any[]> {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        var rows: DBSQLiteValues = await db.query('select * from Occasions');
        return rows.values;
      }
    );
  }

  async getPaymentTypes(): Promise<any[]> {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        var rows: DBSQLiteValues = await db.query('select * from PaymentTypes');
        return rows.values;
      }
    );
  }

  async createReceipt(receipt: Receipt) {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        if (receipt.image_filenames.length == 0) {
          receipt.image_filenames.push('https://via.placeholder.com/150');
        }

        let sqlcmd: string =
          'insert into receipts (title,date,category_id,occasion_id,image_filenames,tags,location,currency,vendor_name,payment_type_id,tax_amount,tax_rate,status,amount,description) values (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)';
        let values: Array<any> = [
          receipt.title,
          receipt.date,
          receipt.category_id,
          receipt.occasion_id,
          receipt.image_filenames.join(','),
          receipt.tags.join(','),
          receipt.location,
          receipt.currency,
          receipt.vendor_name,
          receipt.payment_type_id,
          receipt.tax_amount,
          receipt.tax_rate,
          receipt.status,
          receipt.amount,
          receipt.description,
        ];
        console.log(values);
        let ret: any = await db.run(sqlcmd, values);
        if (ret.changes.lastId > 0) {
          return ret.changes as Receipt;
        }
        throw Error('create receipt failed');
      }
    );
  }

  // Categories
  async updateCategory(category_id: number, editedCategory: Category) {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let sqlcmd: string = `update Categories set category_name = ? where category_id = ?`;
        let values: Array<any> = [editedCategory.category_name, category_id];
        let ret: any = await db.run(sqlcmd, values);
        if (ret.changes.changes > 0) {
          return await this.getCategories();
        }
        throw Error('update category failed');
      }
    );
  }

  async addCategory(category_name: string, is_default: boolean) {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        if (is_default) {
          let sqlcmd: string = `update Categories set is_default=0;`;
          let ret: any = await db.run(sqlcmd, []);
        }
        let sqlcmd: string = `INSERT INTO Categories (category_name, is_default) VALUES (?,?)`;
        let values: Array<any> = [category_name, is_default];
        let ret: any = await db.run(sqlcmd, values);
        if (ret.changes.changes > 0) {
          return await this.getCategories();
        }
        throw Error('add category failed');
      }
    );
  }

  async deleteCategory(category_id: number, default_category_id: number) {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let sqlcmd: string = `update Receipts set category_id = ? where category_id = ?`;
        let values: Array<any> = [default_category_id, category_id];
        let ret: any = await db.run(sqlcmd, values);
        sqlcmd = `Delete FROM Categories where category_id = ?`;
        values = [category_id];
        ret = await db.run(sqlcmd, values);
        if (ret.changes.changes > 0) {
          return await this.getCategories();
        }
        throw Error('delete category failed');
      }
    );
  }

  async makeCategoryDefault(category_id: number) {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let sqlcmd: string = `update Categories set is_default=0;`;
        let ret: any = await db.run(sqlcmd, []);
        sqlcmd = `update Categories set is_default = 1 where category_id = ?`;
        let values: Array<any> = [category_id];
        ret = await db.run(sqlcmd, values);
        if (ret.changes.changes > 0) {
          return await this.getCategories();
        }
        throw Error('make category default failed');
      }
    );
  }

  async getCategoryById(id: number): Promise<Receipt> {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let sqlcmd: string = 'select * from Categories where category_id=?';
        let values: Array<any> = [id];
        let ret: any = await db.query(sqlcmd, values);

        if (ret.values.length > 0) {
          const rec = ret.values[0];
          return rec as Category;
        }
        throw Error('get category by id failed');
      }
    );
  }

  // Occasions
  async updateOccasion(occasion_id: number, editedOccasion: Occasion) {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let sqlcmd: string = `update Occasions set occasion_name = ? where occasion_id = ?`;
        let values: Array<any> = [editedOccasion.occasion_name, occasion_id];
        let ret: any = await db.run(sqlcmd, values);
        if (ret.changes.changes > 0) {
          return await this.getOccasions();
        }
        throw Error('update occasion failed');
      }
    );
  }

  async addOccasion(occasion_name: string, is_default: boolean) {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        if (is_default) {
          let sqlcmd: string = `update Occasions set is_default=0;`;
          let ret: any = await db.run(sqlcmd, []);
        }
        let sqlcmd: string = `INSERT INTO Occasions (occasion_name, is_default) VALUES (?,?)`;
        let values: Array<any> = [occasion_name, is_default];
        let ret: any = await db.run(sqlcmd, values);
        if (ret.changes.changes > 0) {
          return await this.getOccasions();
        }
        throw Error('add occasion failed');
      }
    );
  }

  async deleteOccasion(occasion_id: number, default_occasion_id: number) {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let sqlcmd: string = `update Receipts set occasion_id = ? where occasion_id = ?`;
        let values: Array<any> = [default_occasion_id, occasion_id];
        let ret: any = await db.run(sqlcmd, values);
        sqlcmd = `Delete FROM Occasions where occasion_id = ?`;
        values = [occasion_id];
        ret = await db.run(sqlcmd, values);
        if (ret.changes.changes > 0) {
          return await this.getOccasions();
        }
        throw Error('delete occasion failed');
      }
    );
  }

  async makeOccasionDefault(occasion_id: number) {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let sqlcmd: string = `update Occasions set is_default=0;`;
        let ret: any = await db.run(sqlcmd, []);
        sqlcmd = `update Occasions set is_default = 1 where occasion_id = ?`;
        let values: Array<any> = [occasion_id];
        ret = await db.run(sqlcmd, values);
        if (ret.changes.changes > 0) {
          return await this.getOccasions();
        }
        throw Error('make occasion default failed');
      }
    );
  }

  async getOccasionById(id: number): Promise<Receipt> {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let sqlcmd: string = 'select * from Occasions where occasion_id=?';
        let values: Array<any> = [id];
        let ret: any = await db.query(sqlcmd, values);

        if (ret.values.length > 0) {
          const rec = ret.values[0];
          return rec as Occasion;
        }
        throw Error('get occasion by id failed');
      }
    );
  }

  async deleteReceiptById(id: number): Promise<void> {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        await db.query(`delete from Receipts where receipt_id = ${id};`);
      }
    );
  }

  async getReceiptsByCategory(category: string): Promise<Receipt[]> {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let sqlcmd: string = 'select * from Receipts where category = ?';
        let values: Array<any> = [category];
        let ret: any = await db.query(sqlcmd, values);
        if (ret.values.length > 0) {
          return ret.values as Receipt[];
        }
        throw Error('get receipts by category failed');
      }
    );
  }

  // PaymentTypes
  async updatePaymentType(
    payment_type_id: number,
    editedPaymentType: PaymentType
  ) {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let sqlcmd: string = `update PaymentTypes set payment_type_name = ?, card_last_digits = ?, cardholder_name = ?, bank_name = ? where payment_type_id = ?`;
        let values: Array<any> = [
          editedPaymentType.payment_type_name,
          editedPaymentType.card_last_digits,
          editedPaymentType.cardholder_name,
          editedPaymentType.bank_name,
          payment_type_id,
        ];
        let ret: any = await db.run(sqlcmd, values);
        if (ret.changes.changes > 0) {
          return await this.getPaymentTypes();
        }
        throw Error('update payment_type failed');
      }
    );
  }

  async addPaymentType(
    payment_type_name: string,
    card_last_digits: string,
    cardholder_name: string,
    bank_name: string,
    is_default: boolean
  ) {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        if (is_default) {
          let sqlcmd: string = `update PaymentTypes set is_default=0;`;
          let ret: any = await db.run(sqlcmd, []);
        }
        let sqlcmd: string = `INSERT INTO PaymentTypes (payment_type_name, card_last_digits, cardholder_name, bank_name, is_default) VALUES (?,?,?,?,?)`;
        let values: Array<any> = [
          payment_type_name,
          card_last_digits,
          cardholder_name,
          bank_name,
          is_default,
        ];
        let ret: any = await db.run(sqlcmd, values);
        if (ret.changes.changes > 0) {
          return await this.getPaymentTypes();
        }
        throw Error('add payment_type failed');
      }
    );
  }

  async deletePaymentType(
    payment_type_id: number,
    default_payment_type_id: number
  ) {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let sqlcmd: string = `update Receipts set payment_type_id = ? where payment_type_id = ?`;
        let values: Array<any> = [default_payment_type_id, payment_type_id];
        let ret: any = await db.run(sqlcmd, values);
        sqlcmd = `Delete FROM PaymentTypes where payment_type_id = ?`;
        values = [payment_type_id];
        ret = await db.run(sqlcmd, values);
        if (ret.changes.changes > 0) {
          return await this.getPaymentTypes();
        }
        throw Error('delete payment_type failed');
      }
    );
  }

  async makePaymentTypeDefault(payment_type_id: number) {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let sqlcmd: string = `update PaymentTypes set is_default=0;`;
        let ret: any = await db.run(sqlcmd, []);
        sqlcmd = `update PaymentTypes set is_default = 1 where payment_type_id = ?`;
        let values: Array<any> = [payment_type_id];
        ret = await db.run(sqlcmd, values);
        if (ret.changes.changes > 0) {
          return await this.getPaymentTypes();
        }
        throw Error('make payment_type default failed');
      }
    );
  }

  async getPaymentTypeById(id: number): Promise<Receipt> {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let sqlcmd: string =
          'select * from PaymentTypes where payment_type_id=?';
        let values: Array<any> = [id];
        let ret: any = await db.query(sqlcmd, values);

        if (ret.values.length > 0) {
          const rec = ret.values[0];
          return rec as PaymentType;
        }
        throw Error('get payment_type by id failed');
      }
    );
  }
}
