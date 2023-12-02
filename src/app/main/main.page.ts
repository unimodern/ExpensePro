import { Component, ViewChild } from '@angular/core';
import {
  AlertController,
  IonModal,
  IonicModule,
  ModalController,
} from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { DatabaseService } from '../services/database.service';
import { CommonModule } from '@angular/common';
import { PhotoService } from '../services/photo.service';
import { CreateReceiptModalComponent } from '../modals/create-receipt-modal/create-receipt-modal.component';
import { UpdateReceiptModalComponent } from '../modals/update-receipt-modal/update-receipt-modal.component';
import { ViewReceiptModalComponent } from '../modals/view-receipt-modal/view-receipt-modal.component';
import { ReceiptRepository } from '../repositories /receipt.repository';
import { Receipt } from '../models/receipt';
import {
  initial_categories,
  initial_occasions,
  initial_payment_types,
  initial_receipts,
  initial_receipts_itmes,
} from '../util/no-encryption-utils';
import { ViewChartModalComponent } from '../modals/view-chart-modal/view-chart-modal.component';
import { DatePipe } from '@angular/common';
import { SettingsModalComponent } from '../modals/settings-modal/settings-modal.component';
import { Category } from '../models/category';
import { SettingRepository } from '../repositories /setting.repository';
import { PaymentType } from '../models/payment_type';
import { Occasion } from '../models/occasion';
import { FilterSheetComponent } from '../modals/filter-sheet/filter-sheet.component';
import { FileOpener } from '@capacitor-community/file-opener';
import { Filesystem, FilesystemDirectory } from '@capacitor/filesystem';
import { Directory } from '@capacitor/filesystem';
import { Capacitor } from '@capacitor/core';
import write_blob from 'capacitor-blob-writer';
@Component({
  selector: 'app-main',
  templateUrl: 'main.page.html',
  styleUrls: ['main.page.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule],
})
export class MainPage {
  public receipts: Receipt[] = [];
  @ViewChild(IonModal) createReceipt!: IonModal;
  @ViewChild(IonModal) updateReceip!: IonModal;
  name!: string;

  showAdvancedFields: boolean = true;
  categories!: Category[];
  occasions!: Occasion[];
  payment_types!: PaymentType[];
  selectedCategories: number[] = [];
  selectedOccasions: number[] = [];
  selectedPaymentTypes: number[] = [];
  start_date: string = '';
  end_date: string = '';
  filters: any;
  filtered: boolean = false;

  constructor(
    public photoService: PhotoService,
    private modalCtrl: ModalController,
    private receiptRepository: ReceiptRepository,
    private alertController: AlertController,
    private datePipe: DatePipe,
    private settingRepository: SettingRepository
  ) {}

  ngOnInit(): void {
    let that = this;
    this.receiptRepository
      .createCheckTablesExists('Categories', initial_categories)
      .then(() => {
        this.receiptRepository
          .createCheckTablesExists('Occasions', initial_occasions)
          .then(() => {
            this.receiptRepository
              .createCheckTablesExists('PaymentTypes', initial_payment_types)
              .then(() => {
                this.receiptRepository
                  .createCheckTablesExists(
                    'Receipts',
                    initial_receipts + initial_receipts_itmes
                  )
                  .then(() => {
                    that.getCategories();
                    that.getOccasions();
                    that.getPaymentTypes();
                    that.getReceipts();
                  });
              });
          });
      });
  }

  //Categories
  async updateCategory(category_id: number, editedCategory: Category) {
    this.categories = await this.settingRepository.updateCategory(
      category_id,
      editedCategory
    );
    this.selectedCategories = this.categories.map(
      (category) => category.category_id
    );
    var that = this;
    this.receipts.forEach((receipt) => {
      const category = that.categories.find(
        (cat: Category) => cat.category_id === receipt.category_id
      );
      if (category) {
        receipt.category_name = category.category_name;
        // Now, you can safely use default_category_id
      } else {
        // Handle the case where no default category is found
        console.error('No category found');
      }
    });
    return this.categories;
  }

  async addCategory(category_name: string, is_default: boolean) {
    this.categories = await this.settingRepository.addCategory(
      category_name,
      is_default
    );
    this.selectedCategories = this.categories.map(
      (category) => category.category_id
    );
    return this.categories;
  }

  async deleteCategory(category_id: number) {
    const defaultCategory = this.categories.find(
      (category: Category) => category.is_default
    );
    let default_category_id = 1;
    if (defaultCategory) {
      default_category_id = defaultCategory.category_id;
      // Now, you can safely use default_category_id
    } else {
      // Handle the case where no default category is found
      console.error('No default category found');
    }
    this.categories = await this.settingRepository.deleteCategory(
      category_id,
      default_category_id
    );
    this.selectedCategories = this.categories.map(
      (category) => category.category_id
    );
    var that = this;
    this.receipts.forEach((receipt) => {
      const category = that.categories.find(
        (cat: Category) => cat.category_id === receipt.category_id
      );
      if (category) {
        receipt.category_name = category.category_name;
        // Now, you can safely use default_category_id
      } else {
        // Handle the case where no default category is found
        console.error('No category found');
      }
    });
    return this.categories;
  }

  async makeCategoryDefault(category_id: number) {
    this.categories = await this.settingRepository.makeCategoryDefault(
      category_id
    );
    this.selectedCategories = this.categories.map(
      (category) => category.category_id
    );
    return this.categories;
  }

  //Occasions
  async updateOccasion(occasion_id: number, editedOccasion: Occasion) {
    this.occasions = await this.settingRepository.updateOccasion(
      occasion_id,
      editedOccasion
    );
    this.selectedOccasions = this.occasions.map(
      (occasion) => occasion.occasion_id
    );
    var that = this;
    this.receipts.forEach((receipt) => {
      const occasion = that.occasions.find(
        (cat: Occasion) => cat.occasion_id === receipt.occasion_id
      );
      if (occasion) {
        receipt.occasion_name = occasion.occasion_name;
        // Now, you can safely use default_occasion_id
      } else {
        // Handle the case where no default occasion is found
        console.error('No occasion found');
      }
    });
    return this.occasions;
  }

  async addOccasion(occasion_name: string, is_default: boolean) {
    this.occasions = await this.settingRepository.addOccasion(
      occasion_name,
      is_default
    );
    this.selectedOccasions = this.occasions.map(
      (occasion) => occasion.occasion_id
    );
    return this.occasions;
  }

  async deleteOccasion(occasion_id: number) {
    const defaultOccasion = this.occasions.find(
      (occasion: Occasion) => occasion.is_default
    );
    let default_occasion_id = 1;
    if (defaultOccasion) {
      default_occasion_id = defaultOccasion.occasion_id;
      // Now, you can safely use default_occasion_id
    } else {
      // Handle the case where no default occasion is found
      console.error('No default occasion found');
    }
    this.occasions = await this.settingRepository.deleteOccasion(
      occasion_id,
      default_occasion_id
    );
    this.selectedOccasions = this.occasions.map(
      (occasion) => occasion.occasion_id
    );
    var that = this;
    this.receipts.forEach((receipt) => {
      const occasion = that.occasions.find(
        (cat: Occasion) => cat.occasion_id === receipt.occasion_id
      );
      if (occasion) {
        receipt.occasion_name = occasion.occasion_name;
        // Now, you can safely use default_occasion_id
      } else {
        // Handle the case where no default occasion is found
        console.error('No occasion found');
      }
    });
    return this.occasions;
  }

  async makeOccasionDefault(occasion_id: number) {
    this.occasions = await this.settingRepository.makeOccasionDefault(
      occasion_id
    );
    this.selectedOccasions = this.occasions.map(
      (occasion) => occasion.occasion_id
    );
    return this.occasions;
  }

  //PaymentTypes
  async updatePaymentType(
    payment_type_id: number,
    editedPaymentType: PaymentType
  ) {
    this.payment_types = await this.settingRepository.updatePaymentType(
      payment_type_id,
      editedPaymentType
    );
    this.selectedPaymentTypes = this.payment_types.map(
      (payment_type) => payment_type.payment_type_id
    );
    var that = this;
    this.receipts.forEach((receipt) => {
      const payment_type = that.payment_types.find(
        (cat: PaymentType) => cat.payment_type_id === receipt.payment_type_id
      );
      if (payment_type) {
        receipt.payment_type_name = payment_type.payment_type_name;
        // Now, you can safely use default_payment_type_id
      } else {
        // Handle the case where no default payment_type is found
        console.error('No payment_type found');
      }
    });
    return this.payment_types;
  }

  async addPaymentType(
    payment_type_name: string,
    card_last_digits: string,
    cardholder_name: string,
    bank_name: string,
    is_default: boolean
  ) {
    this.payment_types = await this.settingRepository.addPaymentType(
      payment_type_name,
      card_last_digits,
      cardholder_name,
      bank_name,
      is_default
    );
    this.selectedPaymentTypes = this.payment_types.map(
      (payment_type) => payment_type.payment_type_id
    );
    return this.payment_types;
  }

  async deletePaymentType(payment_type_id: number) {
    const defaultPaymentType = this.payment_types.find(
      (payment_type: PaymentType) => payment_type.is_default
    );
    let default_payment_type_id = 1;
    if (defaultPaymentType) {
      default_payment_type_id = defaultPaymentType.payment_type_id;
      // Now, you can safely use default_payment_type_id
    } else {
      // Handle the case where no default payment_type is found
      console.error('No default payment_type found');
    }
    this.payment_types = await this.settingRepository.deletePaymentType(
      payment_type_id,
      default_payment_type_id
    );
    this.selectedPaymentTypes = this.payment_types.map(
      (payment_type) => payment_type.payment_type_id
    );
    var that = this;
    this.receipts.forEach((receipt) => {
      const payment_type = that.payment_types.find(
        (cat: PaymentType) => cat.payment_type_id === receipt.payment_type_id
      );
      if (payment_type) {
        receipt.payment_type_name = payment_type.payment_type_name;
        // Now, you can safely use default_payment_type_id
      } else {
        // Handle the case where no default payment_type is found
        console.error('No payment_type found');
      }
    });
    return this.payment_types;
  }

  async makePaymentTypeDefault(payment_type_id: number) {
    this.payment_types = await this.settingRepository.makePaymentTypeDefault(
      payment_type_id
    );
    this.selectedPaymentTypes = this.payment_types.map(
      (payment_type) => payment_type.payment_type_id
    );
    return this.payment_types;
  }

  async openFilterSheet() {
    const d = await this.receiptRepository.getDates();
    const dates = d.map((d: any) => new Date(d.date));

    // Calculate the minimum and maximum dates
    const minDate = dates.reduce(
      (min: Date, date: Date) => (date < min ? date : min),
      dates[0]
    );
    const maxDate = dates.reduce(
      (max: Date, date: Date) => (date > max ? date : max),
      dates[0]
    );

    var minDateIsoDateTime = new Date(
      minDate.getTime() - minDate.getTimezoneOffset() * 60000
    ).toISOString();
    var maxDateIsoDateTime = new Date(
      maxDate.getTime() - maxDate.getTimezoneOffset() * 60000
    ).toISOString();
    console.log('Date range:', minDateIsoDateTime, maxDateIsoDateTime);
    if (this.start_date === '') {
      this.start_date = minDateIsoDateTime;
    }
    if (this.end_date === '') {
      this.end_date = maxDateIsoDateTime;
    }
    const modal = await this.modalCtrl.create({
      component: FilterSheetComponent,
      componentProps: {
        mainPage: this,
        minDate: minDateIsoDateTime,
        maxDate: maxDateIsoDateTime,
      },
    });

    modal.onDidDismiss().then(async (data) => {
      if (data.role === 'apply') {
        this.filters = {
          start_date: this.start_date,
          end_date: this.end_date,
          selectedCategories: this.selectedCategories,
          selectedOccasions: this.selectedOccasions,
          selectedPaymentTypes: this.selectedPaymentTypes,
        };
        this.filtered = true;
        this.receipts = await this.receiptRepository.getReceipts(this.filters);
      } else if (data.role === 'clear') {
        this.filters = {};
        this.selectedCategories = this.categories.map(
          (category) => category.category_id
        );
        this.selectedOccasions = this.occasions.map(
          (occasion) => occasion.occasion_id
        );
        this.selectedPaymentTypes = this.payment_types.map(
          (payment_type) => payment_type.payment_type_id
        );
        this.start_date = '';
        this.end_date = '';
        this.filtered = false;
        this.receipts = await this.receiptRepository.getReceipts(this.filters);
      }
    });

    return await modal.present();
  }

  async openCreateReceiptModal() {
    console.log('my cats:', this.categories);
    const modal = await this.modalCtrl.create({
      component: CreateReceiptModalComponent,
      componentProps: {
        categories: this.categories,
        occasions: this.occasions,
        paymentTypes: this.payment_types,
      },
    });

    modal.present();
    const { data: createdReceipt, role } = await modal.onWillDismiss<Receipt>();

    if (role === 'confirm') {
      console.log(`creating receipt: ${JSON.stringify(createdReceipt)}`);

      const receipts = await this.receiptRepository.createReceipt(
        createdReceipt!
      );

      this.receipts = receipts;
    }
  }

  async openViewReceiptModal(receipt: Receipt) {
    const modal = await this.modalCtrl.create({
      component: ViewReceiptModalComponent,
      componentProps: {
        receipt: receipt,
        mainPage: this,
      },
    });

    modal.present();
    const { data: createdReceipt, role } = await modal.onWillDismiss<Receipt>();

    if (role === 'confirm') {
      console.log(`creating receipt: ${JSON.stringify(createdReceipt)}`);

      await this.receiptRepository.createReceipt(createdReceipt!);

      this.receipts.push(createdReceipt!);
    }
  }

  async openUpdateReceiptModal(receipt: Receipt) {
    let res: Receipt;
    const modal = await this.modalCtrl.create({
      component: UpdateReceiptModalComponent,
      componentProps: {
        receipt: Object.assign({}, receipt),
        categories: this.categories,
        occasions: this.occasions,
        paymentTypes: this.payment_types,
      },
    });

    modal.present();

    const { data: updatedReceipt, role } = await modal.onWillDismiss<Receipt>();

    if (role === 'confirm') {
      console.log(`updating receipt: ${JSON.stringify(updatedReceipt)}`);

      res = await this.receiptRepository.updateReceipt(updatedReceipt!);

      this.receipts.splice(
        this.receipts.findIndex(
          (p) => p.receipt_id === updatedReceipt!.receipt_id
        ),
        1,
        updatedReceipt!
      );
    }
    return res!;
  }

  async getCategories() {
    this.categories = await this.receiptRepository.getCategories();
    this.selectedCategories = this.categories.map(
      (category) => category.category_id
    );
    console.log(`databaseService used: categories:`);
    console.log(this.categories);
  }

  async getOccasions() {
    this.occasions = await this.receiptRepository.getOccasions();
    this.selectedOccasions = this.occasions.map(
      (occasion) => occasion.occasion_id
    );
    console.log(`databaseService used: occasions:`);
    console.log(this.occasions);
  }

  async getPaymentTypes() {
    this.payment_types = await this.receiptRepository.getPaymentTypes();
    this.selectedPaymentTypes = this.payment_types.map(
      (payment_type) => payment_type.payment_type_id
    );
    console.log(`databaseService used: paymentTypes:`);
    console.log(this.payment_types);
  }

  async getReceipts() {
    // await this.receiptRepository.createTestData();
    this.receipts = await this.receiptRepository.getReceipts(this.filters);
    console.log(`databaseService used: receipts:`);
    console.log(this.receipts);

    // normal db open db close version
    // await this.receiptDefaultQueryRepository.getReceipts();
    // console.log(`default dbopen dbclose used:`);
    // console.log(this.receipts);
  }

  async trash() {
    let alert = this.alertController.create({
      message: 'Are you sure you want to permanently delete this receipt?',
      buttons: [
        {
          text: 'No',
          handler: () => {
            console.log('Cancel clicked');
          },
        },
        {
          text: 'Yes',
          handler: async () => {
            let that = this;
            const ids = this.receipts.map((receipt) => receipt.receipt_id);
            that.receipts = await that.receiptRepository.delete(
              that.filters,
              ids
            );
            console.log(`databaseService used: receipts:`);
            console.log(that.receipts);
          },
        },
      ],
    });
    await (await alert).present();
  }

  async deleteReceipt(receiptId: number) {
    let alert = this.alertController.create({
      message: 'Are you sure you want to permanently delete this receipts?',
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
            let that = this;
            this.receiptRepository.deleteReceiptById(receiptId).then(() => {
              that.receipts = that.receipts.filter(
                (p) => p.receipt_id !== receiptId
              );
            });
          },
        },
      ],
    });
    await (await alert).present();
  }

  async editReceipt(receiptId: number) {
    console.log(`editing receipt ${receiptId}`);
  }

  // ionViewDidEnter() {
  //   this.loadOptions();
  // }

  toggleAdvancedFields() {
    this.showAdvancedFields = !this.showAdvancedFields;
  }

  async chart() {
    const modal = await this.modalCtrl.create({
      component: ViewChartModalComponent,
      cssClass: 'fullscreen',
      componentProps: {
        filter: [],
        mainPage: this,
      },
    });
    modal.present();
  }

  async openSettingsModal() {
    const modal = await this.modalCtrl.create({
      component: SettingsModalComponent,
      componentProps: {
        mainPage: this,
      },
    });
    modal.present();
  }

  async export() {
    const ExcelJS = require('exceljs');

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Receipts');
    // const img_worksheet = workbook.addWorksheet('Images');

    // Define column headers
    const columns = [
      { header: 'Receipt ID', key: 'receipt_id' },
      { header: 'Date', key: 'date' },
      { header: 'Title', key: 'title' },
      { header: 'Amount', key: 'amount' },
      { header: 'Description', key: 'description' },
      { header: 'Category', key: 'category' },
      { header: 'Occasion', key: 'occasion' },
      { header: 'Payment Type', key: 'payment_type_name' },
      // Add more columns as needed
    ];

    // Add columns to the worksheet
    worksheet.columns = columns;

    // Add data to the worksheet
    this.receipts.forEach((receipt, index) => {
      var date = new Date(receipt.date); // Or the date you'd like converted.
      var isoDateTime = new Date(
        date.getTime() - date.getTimezoneOffset() * 60000
      ).toISOString();
      worksheet.addRow({
        receipt_id: receipt.receipt_id,
        date: receipt.date_str,
        title: receipt.title,
        amount: receipt.amount_str,
        description: receipt.description,
        category: receipt.category_name,
        occasion: receipt.occasion_name,
        payment_type_name: receipt.payment_type_name,
        // Add more data properties as needed
      });
      // if(receipt.image_filenames.length > 0){
      //   const img = workbook.addImage(receipt.image_filenames[0]);

      //   img_worksheet.addImage(img, `L3:L3`);
      //   const imageId = workbook.addImage({
      //     buffer: fs.readFileSync('dk2.png'),
      //     base64: `${receipt.image_filenames[0]}`,
      //     extension: 'jpeg',
      //   });
      //   worksheet.addImage(imageId, `A${index+1}:A${index+1}`);
      // }
    });
    const mime =
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    var FileSaver = require('file-saver');
    // Create a blob containing the Excel workbook
    workbook.xlsx.writeBuffer().then(async (data: BlobPart) => {
      const blob = new Blob([data], {
        type: mime,
      });
      const status = await Filesystem.checkPermissions();
      console.log('Status', status);
      const state = status.publicStorage;
      await write_blob({
        // The 'path' option should be a string describing where to write the file. It
        // may be specified as an absolute URL (beginning with "file://") or a relative
        // path, in which case it is assumed to be relative to the 'directory' option.

        path: 'receipts.xlsx',

        // The 'directory' option is used to resolve 'path' to a location on the disk.
        // It is ignored if the 'path' option begins with "file://".

        directory: Directory.Data,

        // The 'blob' option must be a Blob, which will be written to the file. The file
        // on disk is overwritten, not appended to.

        blob: blob,

        // Fast mode vastly improves read and write speeds on the web platform. For
        // files written with 'fast_mode' set to true, Filesystem.readFile will produce
        // a Blob rather than a Base64-encoded string. The 'fast_mode' option is
        // ignored on iOS and Android. For backwards compatibility, it defaults to
        // false.

        fast_mode: true,

        // If the 'recursive' option is 'true', intermediate directories will be created
        // as required. It defaults to 'false' if not specified.

        recursive: true,

        // If 'write_blob' falls back to its alternative strategy on failure, the
        // 'on_fallback' function will be called with the underlying error. This can be
        // useful to diagnose slow writes. It is optional.

        // See the "Fallback mode" section below for a detailed explanation.

        on_fallback(error) {
          console.error('on_fallback', error);
          FileSaver.saveAs(blob, 'receipts.xlsx');
        },
      });

      Filesystem.getUri({
        path: 'receipts.xlsx',
        directory: Directory.Data,
      }).then(async function ({ uri }) {
        const url = Capacitor.convertFileSrc(uri);

        // const result = await Filesystem.writeFile({
        //   path: "filename.txt",
        //   data: "base64 data",
        //   directory: FilesystemDirectory.Documents,
        // });
        try {
          await FileOpener.open({ filePath: uri, contentType: mime }).catch(
            (error) => {
              console.log(error);
              FileSaver.saveAs(blob, 'receipts.xlsx');
            }
          );
        } catch (error) {
          console.log(error);
          FileSaver.saveAs(blob, 'receipts.xlsx');
        }
        // const a = document.createElement('a');
        // a.href = url;
        // document.body.appendChild(a);
        // a.click();
        // window.URL.revokeObjectURL(url);
      });

      // Create a download link and trigger the download
      // const url = window.URL.createObjectURL(blob);
      // const a = document.createElement('a');
      // a.href = url;
      // a.download = 'receipts.xlsx';
      // document.body.appendChild(a);
      // a.click();
      // window.URL.revokeObjectURL(url);
    });
  }
}
