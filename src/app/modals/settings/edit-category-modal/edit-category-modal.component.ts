import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule, ModalController } from '@ionic/angular';
import { Category } from 'src/app/models/category';

@Component({
  selector: 'app-edit-category-modal',
  templateUrl: './edit-category-modal.component.html',
  styleUrls: ['./edit-category-modal.component.scss'],
  imports: [IonicModule, FormsModule, CommonModule],
  standalone: true,
})
export class EditCategoryModalComponent {
  @Input()
  editedCategory!: Category; // Input to receive the category to edit

  constructor(private modalController: ModalController) {}

  // Function to close the edit category modal
  dismiss() {
    this.modalController.dismiss();
  }

  // Function to save the edited category and close the modal
  saveChanges() {
    // Implement logic to save the edited category, e.g., using a service
    // Then close the modal
    this.modalController.dismiss(this.editedCategory);
  }

}
