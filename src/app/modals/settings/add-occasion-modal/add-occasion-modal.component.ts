import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule, ModalController } from '@ionic/angular';
import { Occasion } from 'src/app/models/occasion';

@Component({
  selector: 'app-add-occasion-modal',
  templateUrl: './add-occasion-modal.component.html',
  styleUrls: ['./add-occasion-modal.component.scss'],
  imports: [IonicModule, FormsModule, CommonModule],
  standalone: true,
})
export class AddOccasionModalComponent {
  occasion_name!: string; // Input to receive the occasion to edit
  is_default: boolean = false; // Input to receive the occasion to edit

  constructor(private modalController: ModalController) {}

  // Function to close the edit occasion modal
  dismiss() {
    this.modalController.dismiss(); 
  }

  // Function to save the edited occasion and close the modal
  saveChanges() {
    // Implement logic to save the edited occasion, e.g., using a service
    // Then close the modal
    this.modalController.dismiss({
      occasion_name: this.occasion_name,
      is_default: this.is_default,
    });
  }
}
