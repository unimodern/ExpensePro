import {
  DBSQLiteValues,
  SQLiteDBConnection,
} from '@capacitor-community/sqlite';
import { Injectable } from '@angular/core';
import { DatabaseService } from '../services/database.service';
import { Receipt } from '../models/receipt';
import { CurrencyPipe, DatePipe } from '@angular/common';

@Injectable()
export class ReceiptRepository {

  public categories = [];

  constructor(
    private _databaseService: DatabaseService,
    private datePipe: DatePipe,
    private currencyPipe: CurrencyPipe
  ) {}

  async createCheckTablesExists(table: string, query: string): Promise<any> {
    await this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let table_count = 0;
        var table_exists: DBSQLiteValues = await db.query(
          `SELECT name FROM sqlite_master WHERE type='table' AND name='${table}';`
        );
        const rec = table_exists.values!.length as number;
        if (rec > 0) {
          const table_count_query: DBSQLiteValues = await db.query(
            `select COUNT(*) from ${table}`
          );
          table_count = table_count_query.values![0] as number;
        }
        if (table_count == 0) {
          console.log(query);
          const ret = await db.execute(query, false);
          console.log(
            `$$$ ${table} created and initialized: ` + ret.changes!.changes
          );
        }
      }
    );
  }
  async delete(filters: any, ids: number[]): Promise<Receipt[] | PromiseLike<Receipt[]>> {
    await this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        var rows: DBSQLiteValues = await db.query(
          `DELETE FROM Receipts WHERE receipt_id IN (${ids.join(', ')});`
        );
      }
    );
    return(this.getReceipts(filters))
  }
  async getReceipts(filters: any = {}): Promise<Receipt[]> {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        // Initial query
        let query =
          'SELECT a.*, b.*, c.*, d.* FROM Receipts a ' +
          'LEFT JOIN Categories b ON a.category_id = b.category_id ' +
          'LEFT JOIN Occasions c ON a.occasion_id = c.occasion_id ' +
          'LEFT JOIN PaymentTypes d ON a.payment_type_id = d.payment_type_id ';

        // Add filters to the query if they are defined
        if ('start_date' in filters) {
          query += `AND a.date >= '${filters.start_date}' `;
        }

        if ('end_date' in filters) {
          query += `AND a.date <= '${filters.end_date}' `;
        }

        if (
          'selectedCategories' in filters &&
          filters.selectedCategories.length > 0
        ) {
          const categoryIds = filters.selectedCategories.join(',');
          query += `AND a.category_id IN (${categoryIds}) `;
        }

        if (
          'selectedOccasions' in filters &&
          filters.selectedOccasions.length > 0
        ) {
          const occasionIds = filters.selectedOccasions.join(',');
          query += `AND a.occasion_id IN (${occasionIds}) `;
        }

        if (
          'selectedPaymentTypes' in filters &&
          filters.selectedPaymentTypes.length > 0
        ) {
          const paymentTypeIds = filters.selectedPaymentTypes.join(',');
          query += `AND a.payment_type_id IN (${paymentTypeIds}) `;
        }

        // Remove the leading 'AND' if it exists
        if (query.includes('AND ')) {
          query = query.replace('AND ', 'WHERE ');
        }

        // Now, 'query' contains your SQL query with the applied filters
        console.log(query);
        var rows: DBSQLiteValues = await db.query(query);
        const rec = rows.values;
        rec?.map((r) => {
          r.image_filenames = r.image_filenames.split(',');
          r.tags = r.tags.split(',');
          r.date_str = this.datePipe.transform(r.date, 'yyyy-MM-dd HH:mm');
          r.amount_str = this.currencyPipe.transform(r.amount, 'USD');
          return r;
        });
        return rec as Receipt[];
      }
    );
  }

  getDates() {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        var rows: DBSQLiteValues = await db.query('select date from Receipts');
        return rows.values;
      }
    );
  }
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
          return this.getReceipts([]);
        }
        throw Error('create receipt failed');
      }
    );
  }

  async updateReceipt(receipt: Receipt) {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let sqlcmd: string = `update Receipts set title = ?, date = ?, category_id = ?, occasion_id = ?, image_filenames = ?, tags = ?, location = ?, currency = ?, vendor_name = ?, payment_type_id = ?, tax_amount = ?, tax_rate = ?, status = ?, amount= ?, description = ? where receipt_id = ?`;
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
          receipt.receipt_id,
        ];
        let ret: any = await db.run(sqlcmd, values);
        if (ret.changes.changes > 0) {
          return await this.getReceiptById(receipt.receipt_id);
        }
        throw Error('update receipt failed');
      }
    );
  }

  async getReceiptById(id: number): Promise<Receipt> {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let sqlcmd: string =
          'select a.*, b.*, c.*, d.* from Receipts a LEFT JOIN Categories b on a.category_id = b.category_id LEFT JOIN Occasions c on a.occasion_id = c.occasion_id LEFT JOIN PaymentTypes d on a.payment_type_id = d.payment_type_id where receipt_id=?';
        let values: Array<any> = [id];
        let ret: any = await db.query(sqlcmd, values);

        if (ret.values.length > 0) {
          const rec = ret.values[0];
          rec.image_filenames = rec.image_filenames.split(',');
          rec.tags = rec.tags.split(',');
          rec.date_str = this.datePipe.transform(rec.date, 'yyyy-MM-dd HH:mm');
          rec.amount_str = this.currencyPipe.transform(rec.amount, 'USD');
          return rec as Receipt;
        }
        throw Error('get receipt by id failed');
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
}
