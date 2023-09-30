import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
import { DatabaseService } from '../service/database.service';
import { PhotoService } from '../service/photo.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [IonicModule, ExploreContainerComponent, CommonModule],
})
export class Tab2Page {
  receipts: any = [];
  constructor(
    private databaseService: DatabaseService,
    public photoService: PhotoService
  ) {}
  
  ionViewDidEnter(){
    this.getAllReceipts();
  }
  
  async getAllReceipts() {
    const options = await this.databaseService.getOptions();
    console.log(options);
    // Call the ReceiptService to create the receipt with receiptData
    const receipts =
    await this.databaseService
      .getAllReceipts();
    this.receipts = receipts;
    console.log(this.receipts);
  }

}
