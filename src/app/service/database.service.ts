import { Injectable } from '@angular/core';

import { Storage } from '@ionic/storage-angular';
import { v4 as uuidv4 } from 'uuid'; // Import UUID library for key generation
import { Observable } from 'rxjs';
import { SQLiteService } from '../service/sqlite.service';
import { createSchema } from '../util/no-encryption-utils';
import { SQLiteDBConnection } from '@capacitor-community/sqlite';

@Injectable({
  providedIn: 'root',
})
export class DatabaseService {
  private _storage: Storage | null = null;
  public list: any[] = [];
  private db!: SQLiteDBConnection;

  constructor(private storage: Storage, private _sqlite: SQLiteService) {
    // this.init();
  }
  ngAfterViewInit() {
    this.init();
  }

  async init() {
    // If using, define drivers here: await this.storage.defineDriver(/*...*/);
    const storage = await this.storage.create();
    this._storage = storage;
    await this._sqlite.copyFromAssets();
    this.db = await this._sqlite.createConnection(
      '_expenseProDB',
      false,
      'no-encryption',
      1
    );
    await this.db.open();
    // let ret: any = await this.db.execute(createSchema);
  }

  // Create and expose methods that users of this service can
  // call, for example:
  public set(key: string, value: any) {
    this._storage?.set(key, value);
  }

  async get(key: string) {
    return await this._storage?.get(key);
  }

  async getOptions() {
    await this._sqlite.copyFromAssets();
    this.db = await this._sqlite.createConnection(
      '_expenseProDB',
      false,
      'no-encryption',
      1
    );
    await this.db.open();
    // let ret: any = await this.db.execute(createSchema);
    // console.log(ret);
    let query = 'SELECT * FROM Categories';
    const categories = await this.db.query(query);
    query = 'SELECT * FROM Events';
    const events = await this.db.query(query);
    query = 'SELECT * FROM PaymentTypes';
    const paymentTypes = await this.db.query(query);
    // let ret = await this.db.execute(query);
    const options = {
      categories: categories.values,
      events: events.values,
      paymentTypes: paymentTypes.values,
    };
    return options;
  }

  async createReceipt(receiptData: any) {
    // Generate a unique key (e.g., UUID) for the receipt
    // const receiptId = 'item-' + uuidv4().substring(5);

    // // Store the receipt data in the database using the generated key
    // this.set(receiptId, receiptData);

    // // Return an observable that resolves to the inserted receipt
    // return new Observable<any>((observer) => {
    //   observer.next({ id: receiptId, data: receiptData });
    //   observer.complete();
    // });
    let sqlcmd = `INSERT INTO Receipts (
      title,
      date,
      category_id,
      event_id,
      image_filenames,
      tags,
      location,
      currency,
      vendor_name,
      payment_type_id,
      tax_amount,
      tax_rate,
      payment_status,
      receipt_amount,
      description
    )  VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`;
    const res = await this.db.run(sqlcmd,receiptData);
    return res;
  }

  async getAllReceipts() {
    // let items: any[] = [];
    // return this.storage.keys().then((keys) =>
    //   Promise.all(
    //     keys.map((k) => {
    //       this.storage.get(k);
    //     })
    //   )
    // );
    await this._sqlite.copyFromAssets();
    this.db = await this._sqlite.createConnection(
      '_expenseProDB',
      false,
      'no-encryption',
      1
    );
    await this.db.open();
    // let ret: any = await this.db.execute(createSchema);
    // console.log(ret);
    let query = 'SELECT * FROM Receipts';
    const receipts = await this.db.query(query);
    return receipts.values;
  }
}
