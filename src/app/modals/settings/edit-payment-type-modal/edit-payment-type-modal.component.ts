import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule, ModalController } from '@ionic/angular';
import { PaymentType } from 'src/app/models/payment_type';

@Component({
  selector: 'app-edit-payment-type-modal',
  templateUrl: './edit-payment-type-modal.component.html',
  styleUrls: ['./edit-payment-type-modal.component.scss'],
  imports: [IonicModule, FormsModule, CommonModule],
  standalone: true,
})
export class EditPaymentTypeModalComponent  {
  @Input()
  editedPaymentType!: PaymentType; // Input to receive the occasion to edit

  constructor(private modalController: ModalController) {}

  // Function to close the edit occasion modal
  dismiss() {
    this.modalController.dismiss();
  }

  // Function to save the edited occasion and close the modal
  saveChanges() {
    // Implement logic to save the edited occasion, e.g., using a service
    // Then close the modal
    this.modalController.dismiss(this.editedPaymentType);
  }

}
