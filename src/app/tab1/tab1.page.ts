import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
import { ReceiptData } from '../service/receipt-data.interface';
import { FormsModule } from '@angular/forms';
import { DatabaseService } from '../service/database.service';
import { CommonModule } from '@angular/common';
import { PhotoService } from '../service/photo.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [IonicModule, ExploreContainerComponent, FormsModule, CommonModule],
})
export class Tab1Page {
  showAdvancedFields: boolean = true;
  receipts: any = [];
  categories: any;
  events: any;
  paymentTypes: any;
  expenditureTypes: string[] = [];
  expenditureTypesDefault: string[] = [
    'Fuel',
    'Food',
    'Transportation',
    'Accomodation',
  ];

  transactionTypes: string[] = [];
  transactionTypesDefault: string[] = ['Cash', 'Credit Card', 'Debit Card'];

  constructor(
    private databaseService: DatabaseService,
    public photoService: PhotoService
  ) {}

  ionViewDidEnter() {
    this.loadOptions();
  }

  toggleAdvancedFields() {
    this.showAdvancedFields = !this.showAdvancedFields;
  }

  async loadOptions() {
    // Load expenditure_type options from storage (you can do the same for transaction_type)
    this.databaseService.get('expenditureTypes').then((data) => {
      if (data) {
        console.log('expenditureTypes exists');
        this.expenditureTypes = data;
      } else {
        this.databaseService.set(
          'expenditureTypes',
          this.expenditureTypesDefault
        );
        this.expenditureTypes = this.expenditureTypesDefault;
      }
    });
    this.databaseService.get('transactionTypes').then((data) => {
      if (data) {
        console.log('transactionTypes exists');
        this.transactionTypes = data;
      } else {
        this.databaseService.set(
          'transactionTypes',
          this.transactionTypesDefault
        );
        this.transactionTypes = this.transactionTypesDefault;
      }
    });
    const options = await this.databaseService.getOptions();
    this.categories = options.categories;
    this.events = options.events;
    this.paymentTypes = options.paymentTypes;
    // console.log(this.categories, this.events, this.paymentTypes);
  }

  receiptData: ReceiptData = {
    title: '',
    date: new Date(
      new Date().getTime() - new Date().getTimezoneOffset() * 60000
    ).toISOString(),
    category_id: 1,
    event_id: 1,
    image_filenames: [],
    category: '',
    tags: [],
    event_association: '',
    location: '',
    currency: '',
    vendor_name: '',
    payment_type_id: 0, // Initialize with default values
    tax_amount: 0,
    tax_rate: 0,
    payment_status: '',
    receipt_amount: 0,
    description: '',
  };

  async createReceipt() {
    // Call the ReceiptService to create the receipt with receiptData
    const res = await this.databaseService.createReceipt(this.receiptData);
    // .subscribe((response) => {
    //   // Receipt created successfully, you can handle the response here
    //   // Optionally, you can reset the form here
    this.receipts.push(res);
    console.log('Receipt created:', res);
    this.resetForm();
    // });
  }
  resetForm() {
    // Reset the form fields
    var date = new Date(); // Or the date you'd like converted.
    var isoDateTime = new Date(
      date.getTime() - date.getTimezoneOffset() * 60000
    ).toISOString();
    this.receiptData = {
      title: '',
      date: isoDateTime,
      category_id: 1,
      event_id: 1,
      image_filenames: [],
      category: '',
      tags: [],
      event_association: '',
      location: '',
      currency: '',
      vendor_name: '',
      payment_type_id: 0,
      tax_amount: 0,
      tax_rate: 0,
      payment_status: '',
      receipt_amount: 0,
      description: '',
    };
  }

  addPhotoToGallery() {
    this.photoService.addNewToGallery().then((photo) => {
      if (photo) this.receiptData.image_filenames.push(photo);
    });
  }
}
