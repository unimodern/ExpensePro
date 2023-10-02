import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule, ModalController } from '@ionic/angular';
import { Category } from 'src/app/models/category';
import { Occasion } from 'src/app/models/occasion';
import { PaymentType } from 'src/app/models/payment_type';
import { MainPage } from 'src/app/main/main.page';

@Component({
  selector: 'app-filter-sheet',
  templateUrl: './filter-sheet.component.html',
  styleUrls: ['./filter-sheet.component.scss'],
  imports: [IonicModule, FormsModule, CommonModule],
  standalone: true,
})
export class FilterSheetComponent implements OnInit{
  @Input('mainPage') mainPage!: MainPage;
  @Input() minDate!: string; // Input for categories
  @Input() maxDate!: string; // Input for categories

  constructor(private modalController: ModalController) {

  }

  ngOnInit(): void {

  }

  applyFilters() {
    // Define your filter criteria and logic here

    // Emit the selected filter criteria
    this.modalController.dismiss({
      // Add other selected filter criteria here
    }, 'apply');
  }

  clearFilters() {
    // Define your filter criteria and logic here
    this.modalController.dismiss({
      // Add other selected filter criteria here
    }, 'clear');
  }
}
