import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-category-total-table',
  templateUrl: './category-total-table.component.html',
  styleUrls: ['./category-total-table.component.scss'],
  imports: [
    IonicModule,
    CommonModule,
    MatInputModule,
    MatTableModule,
    MatSortModule,
    CategoryTotalTableComponent,
  ],
  standalone: true,
})
export class CategoryTotalTableComponent implements OnInit {
  @Input()
  data: any[] = [];
  @Input()
  title: string = "";
  displayedColumns: string[] = ['category', 'total'];
  constructor() {}

  ngOnInit() {}
}
