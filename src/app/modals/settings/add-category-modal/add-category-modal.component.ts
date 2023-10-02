import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule, ModalController } from '@ionic/angular';
import { Category } from 'src/app/models/category';

@Component({
  selector: 'app-add-category-modal',
  templateUrl: './add-category-modal.component.html',
  styleUrls: ['./add-category-modal.component.scss'],
  imports: [IonicModule, FormsModule, CommonModule],
  standalone: true,
})
export class AddCategoryModalComponent {
  category_name!: string; // Input to receive the category to edit
  is_default: boolean = false; // Input to receive the category to edit

  constructor(private modalController: ModalController) {}

  // Function to close the edit category modal
  dismiss() {
    this.modalController.dismiss(); 
  }

  // Function to save the edited category and close the modal
  saveChanges() {
    // Implement logic to save the edited category, e.g., using a service
    // Then close the modal
    this.modalController.dismiss({
      category_name: this.category_name,
      is_default: this.is_default,
    });
  }
}
