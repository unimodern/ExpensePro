import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { AlertController, IonicModule, ModalController } from '@ionic/angular';
import { Category } from 'src/app/models/category';
import { MainPage } from 'src/app/main/main.page';
import { EditCategoryModalComponent } from '../settings/edit-category-modal/edit-category-modal.component';
import { AddCategoryModalComponent } from '../settings/add-category-modal/add-category-modal.component';
import { EditOccasionModalComponent } from '../settings/edit-occasion-modal/edit-occasion-modal.component';
import { Occasion } from '../../models/occasion';
import { PaymentType } from 'src/app/models/payment_type';
import { EditPaymentTypeModalComponent } from '../settings/edit-payment-type-modal/edit-payment-type-modal.component';
import { AddPaymentTypeModalComponent } from '../settings/add-payment-type-modal/add-payment-type-modal.component';
import { AddOccasionModalComponent } from '../settings/add-occasion-modal/add-occasion-modal.component';

@Component({
  selector: 'app-settings-modal',
  templateUrl: './settings-modal.component.html',
  styleUrls: ['./settings-modal.component.scss'],
  imports: [IonicModule, CommonModule],
  standalone: true,
})
export class SettingsModalComponent implements OnInit {
  @Input('mainPage') mainPage!: MainPage;
  constructor(private modalController: ModalController, private alertController: AlertController) {}

  ngOnInit() {}

  cancel() {
    return this.modalController.dismiss(null, 'cancel');
  }

  // Categories
  async editCategory(category: Category) {
    const modal = await this.modalController.create({
      component: EditCategoryModalComponent,
      componentProps: {
        editedCategory: category, // Pass the category to edit to the modal
      },
    });

    // Subscribe to the modal's close occasion to handle the edited category
    modal.onDidDismiss().then((data) => {
      if (data.data) {
        // The user saved the edited category, handle the data as needed
        const editedCategory = data.data as Category;
        // Implement logic to update the category in your data source
        this.mainPage.updateCategory(category.category_id, editedCategory);
      }
    });

    return await modal.present();
  }

  async addCategory() {
    const modal = await this.modalController.create({
      component: AddCategoryModalComponent,
    });

    // Subscribe to the modal's close occasion to handle the edited category
    modal.onDidDismiss().then((data) => {
      if (data.data) {
        // Implement logic to update the category in your data source
        this.mainPage.addCategory(data.data.category_name, data.data.is_default);
      }
    });

    return await modal.present();
  }

  async deleteCategory(category: Category) {
    let alert = this.alertController.create({
      message: 'Are you sure you want to permanently delete this category? All receipts of this category will be moved to the default category.',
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
            this.mainPage.deleteCategory(category.category_id);
          },
        },
      ],
    });
    await (await alert).present();
  }

  setDefaultCategory(category: Category) {
    this.mainPage.makeCategoryDefault(category.category_id);
  }


  // Occasions
  async editOccasion(occasion: Occasion) {
    const modal = await this.modalController.create({
      component: EditOccasionModalComponent,
      componentProps: {
        editedOccasion: occasion, // Pass the occasion to edit to the modal
      },
    });

    // Subscribe to the modal's close occasion to handle the edited occasion
    modal.onDidDismiss().then((data) => {
      if (data.data) {
        // The user saved the edited occasion, handle the data as needed
        const editedOccasion = data.data as Occasion;
        // Implement logic to update the occasion in your data source
        this.mainPage.updateOccasion(occasion.occasion_id, editedOccasion);
      }
    });

    return await modal.present();
  }

  async addOccasion() {
    const modal = await this.modalController.create({
      component: AddOccasionModalComponent,
    });

    // Subscribe to the modal's close occasion to handle the edited occasion
    modal.onDidDismiss().then((data) => {
      if (data.data) {
        // Implement logic to update the occasion in your data source
        this.mainPage.addOccasion(data.data.occasion_name, data.data.is_default);
      }
    });

    return await modal.present();
  }

  async deleteOccasion(occasion: Occasion) {
    let alert = this.alertController.create({
      message: 'Are you sure you want to permanently delete this occasion? All receipts of this occasion will be moved to the default occasion.',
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
            this.mainPage.deleteOccasion(occasion.occasion_id);
          },
        },
      ],
    });
    await (await alert).present();
  }

  setDefaultOccasion(occasion: Occasion) {
    this.mainPage.makeOccasionDefault(occasion.occasion_id);
  }


  // PaymentType
  async editPaymentType(paymentType: PaymentType) {
    const modal = await this.modalController.create({
      component: EditPaymentTypeModalComponent,
      componentProps: {
        editedPaymentType: paymentType, // Pass the paymentType to edit to the modal
      },
    });

    // Subscribe to the modal's close occasion to handle the edited paymentType
    modal.onDidDismiss().then((data) => {
      if (data.data) {
        // The user saved the edited paymentType, handle the data as needed
        const editedPaymentType = data.data as PaymentType;
        // Implement logic to update the paymentType in your data source
        this.mainPage.updatePaymentType(paymentType.payment_type_id, editedPaymentType);
      }
    });

    return await modal.present();
  }

  async addPaymentType() {
    const modal = await this.modalController.create({
      component: AddPaymentTypeModalComponent,
    });

    // Subscribe to the modal's close occasion to handle the edited paymentType
    modal.onDidDismiss().then((data) => {
      if (data.data) {
        // Implement logic to update the paymentType in your data source
        this.mainPage.addPaymentType(data.data.payment_type_name, data.data.card_last_digits, data.data.cardholder_name, data.data.bank_name, data.data.is_default);
      }
    });

    return await modal.present();
  }

  async deletePaymentType(paymentType: PaymentType) {
    let alert = this.alertController.create({
      message: 'Are you sure you want to permanently delete this paymentType? All receipts of this paymentType will be moved to the default paymentType.',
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
            this.mainPage.deletePaymentType(paymentType.payment_type_id);
          },
        },
      ],
    });
    await (await alert).present();
  }

  setDefaultPaymentType(paymentType: PaymentType) {
    this.mainPage.makePaymentTypeDefault(paymentType.payment_type_id);
  }


}
