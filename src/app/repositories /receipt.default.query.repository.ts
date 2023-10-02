
import { DBSQLiteValues } from '@capacitor-community/sqlite';
import { Injectable } from '@angular/core';
import { SQLiteService } from '../services/sqlite.service';
import { environment } from 'src/environments/environment';
import { Receipt } from '../models/receipt';


@Injectable()
export class ReceiptDefaultQueryRepository {
  constructor(private sqliteService: SQLiteService) {
  }

  async getReceipts(): Promise<Receipt[]> {
    //create a connection and open
    const db = await this.sqliteService.createConnection(environment.databaseName, false, "no-encryption", 1);
    await db.open();

    //do your queries
    var receipts: DBSQLiteValues = await db.query("select * from receipts");

    //close the connection
    await this.sqliteService.closeConnection(environment.databaseName);

    //return the data
    return receipts.values as Receipt[];
  }

}