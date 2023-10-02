import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-daily-category-table',
  templateUrl: './daily-category-table.component.html',
  styleUrls: ['./daily-category-table.component.scss'],
  imports: [
    IonicModule,
    CommonModule,
    MatInputModule,
    MatTableModule,
    MatSortModule,
    DailyCategoryTableComponent,
  ],
  standalone: true,
})
export class DailyCategoryTableComponent implements OnInit {
  @Input()
  data: any[] = [];

  @Input()
  displayedColumns: any[] = [];

  constructor() {}

  ngOnInit() {}
}
