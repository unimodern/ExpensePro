import { CommonModule } from '@angular/common';
import { Component, OnInit, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AlertController, IonicModule, ModalController } from '@ionic/angular';
import { Receipt } from 'src/app/models/receipt';
import { PaymentType } from 'src/app/models/payment_type';
import { PhotoService } from 'src/app/services/photo.service';

@Component({
  selector: 'app-update-receipt-modal',
  templateUrl: './update-receipt-modal.component.html',
  styleUrls: ['./update-receipt-modal.component.scss'],
  imports: [IonicModule, FormsModule, CommonModule],
  standalone: true,
})
export class UpdateReceiptModalComponent {
  receipt!: Receipt;
  showAdvancedFields: boolean = true;
  @Input('categories') categories: any[] = [];
  @Input('occasions') occasions: any[] = [];
  @Input('paymentTypes') paymentTypes: PaymentType[] = [];
  imageFilenames: string[] = [];

  constructor(
    private modalCtrl: ModalController,
    private photoService: PhotoService,
    private alertController: AlertController
  ) {}

  // ngOnInit() {
  //   this.imageFilenames = this.receipt.image_filenames.
  // }

  cancel() {
    console.log(this.receipt);
    return this.modalCtrl.dismiss(null, 'cancel');
  }

  confirm() {
    if (this.receipt.title && this.receipt.amount) {
      return this.modalCtrl.dismiss(this.receipt, 'confirm');
    }
    return false;
  }
  addPhotoToGallery() {
    this.photoService.addNewToGallery().then((photo) => {
      if (photo) this.receipt.image_filenames.push(photo);
    });
  }

  toggleAdvancedFields() {
    this.showAdvancedFields = !this.showAdvancedFields;
  }
  async deleteImg(photo: string) {
    let alert = this.alertController.create({
      message: 'Are you sure you want to permanently delete this image?',
      buttons: [
        {
          text: 'No',
          handler: () => {
            console.log('Cancel clicked');
          },
        },
        {
          text: 'Yes',
          handler: () => {
            this.receipt.image_filenames = this.receipt.image_filenames.filter(filename => filename !== photo);
            let that = this;
          },
        },
      ],
    });
    await (await alert).present();
  }
}
