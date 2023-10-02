import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ModalController } from '@ionic/angular';
@Component({
  selector: 'app-add-payment-type-modal',
  templateUrl: './add-payment-type-modal.component.html',
  styleUrls: ['./add-payment-type-modal.component.scss'],
  imports: [IonicModule, FormsModule, CommonModule],
  standalone: true,
})
export class AddPaymentTypeModalComponent  {
  payment_type_name!: string; // Input to receive the payment_type to edit
  card_last_digits!: string; // Input to receive the payment_type to edit
  cardholder_name!: string; // Input to receive the payment_type to edit
  bank_name!: string; // Input to receive the payment_type to edit
  is_default: boolean = false; // Input to receive the payment_type to edit

  constructor(private modalController: ModalController) {}

  // Function to close the edit payment_type modal
  dismiss() {
    this.modalController.dismiss(); 
  }

  // Function to save the edited payment_type and close the modal
  saveChanges() {
    // Implement logic to save the edited payment_type, e.g., using a service
    // Then close the modal
    this.modalController.dismiss({
      payment_type_name: this.payment_type_name,
      card_last_digits: this.card_last_digits,
      cardholder_name: this.cardholder_name,
      bank_name: this.bank_name,
      is_default: this.is_default,
    });
  }
}
