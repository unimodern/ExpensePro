import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular';
import { Receipt } from 'src/app/models/receipt';
import { MainPage } from 'src/app/main/main.page';

@Component({
  selector: 'app-view-receipt-modal',
  templateUrl: './view-receipt-modal.component.html',
  styleUrls: ['./view-receipt-modal.component.scss'],
  imports: [IonicModule, CommonModule],
  standalone: true,
})
export class ViewReceiptModalComponent implements OnInit {
  @Input('receipt') receipt!: Receipt;
  @Input('mainPage') mainPage!: MainPage;
  constructor(
    private modalCtrl: ModalController,
  ) {}

  ngOnInit() {
    console.log(this.receipt);
  }
  cancel() {
    console.log(this.receipt);
    return this.modalCtrl.dismiss(null, 'cancel');
  }
  async edit() {
    const res = await this.mainPage.openUpdateReceiptModal(this.receipt);
    this.receipt = res;
    this.mainPage.receipts = this.mainPage.receipts.map((receipt) => {
      if (receipt.receipt_id === this.receipt.receipt_id) {
        // If the receipt_id matches the one you want to update, replace it with the updatedReceipt
        return this.receipt;
      }
      // Otherwise, return the original receipt
      return receipt;
    });
  }
}
