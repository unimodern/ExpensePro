import { CommonModule, DatePipe } from '@angular/common';
import { Component, OnInit, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AlertController, IonicModule, ModalController } from '@ionic/angular';
import { Receipt } from 'src/app/models/receipt';
import { PaymentType } from 'src/app/models/payment_type';
import { PhotoService } from 'src/app/services/photo.service';

@Component({
  selector: 'app-create-receipt-modal',
  templateUrl: './create-receipt-modal.component.html',
  styleUrls: ['./create-receipt-modal.component.scss'],
  imports: [IonicModule, FormsModule, CommonModule],
  standalone: true,
})
export class CreateReceiptModalComponent implements OnInit {
  receipt!: Receipt;
  showAdvancedFields: boolean = true;
  @Input('categories') categories: any[] = [];
  @Input('occasions') occasions: any[] = [];
  @Input('paymentTypes') paymentTypes: PaymentType[] = [];
  defaultCategoryId: number = 1; // Initialize the default category ID
  defaultOccasionId: number = 1; // Initialize the default category ID
  defaultPaymentTypeId: number = 1; // Initialize the default category ID

  constructor(
    private modalCtrl: ModalController,
    private photoService: PhotoService,
    private alertController: AlertController,
    private datePipe: DatePipe
  ) {}

  ngOnInit(): void {
    console.log('categories:', this.categories);
    // Find the default category and set its category_id as the defaultCategoryId
    const defaultCategory = this.categories?.find(
      (category) => category.is_default
    );
    if (defaultCategory) {
      this.defaultCategoryId = defaultCategory.category_id;
    }
    // Find the default occation and set its occation_id as the defaultOccationId
    const defaultOccasion = this.occasions?.find(
      (occasion) => occasion.is_default
      );
      if (defaultOccasion) {
        this.defaultOccasionId = defaultOccasion.occasion_id;
      }
      // Find the default paymentType and set its paymentType_id as the defaultPaymentTypeId
      const defaultPaymentType = this.paymentTypes?.find(
        (paymentType) => paymentType.is_default
      );
      if (defaultPaymentType) {
        this.defaultPaymentTypeId = defaultPaymentType.payment_type_id;
      }
    var date = new Date(); // Or the date you'd like converted.
    var isoDateTime = new Date(
      date.getTime() - date.getTimezoneOffset() * 60000
    ).toISOString();
    this.receipt = {
      receipt_id: 0,
      title: '',
      date: isoDateTime,
      date_str: this.datePipe.transform(isoDateTime, 'yyyy-MM-dd HH:mm'),
      category_id: this.defaultCategoryId,
      occasion_id: this.defaultOccasionId,
      image_filenames: [],
      tags: [],
      location: '',
      currency: '',
      vendor_name: '',
      payment_type_id: this.defaultPaymentTypeId,
      tax_amount: 0,
      tax_rate: 0,
      status: '',
      amount: 0,
      amount_str: '0.00',
      description: '',
      category_name: '',
      payment_type_name: '',
      occasion_name: '',
    } as Receipt;
  }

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
            this.receipt.image_filenames = this.receipt.image_filenames.filter(
              (filename) => filename !== photo
            );
            let that = this;
          },
        },
      ],
    });
    await (await alert).present();
  }
}
