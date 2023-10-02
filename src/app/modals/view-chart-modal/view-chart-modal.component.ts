import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { Receipt } from 'src/app/models/receipt';
import { Chart, registerables } from 'chart.js';
import { IonicModule, ModalController } from '@ionic/angular';
import 'chartjs-adapter-moment';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatSortModule } from '@angular/material/sort';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { CategoryTotalTableComponent } from 'src/app/tables/category-total-table/category-total-table.component';
import { DailyCategoryTableComponent } from 'src/app/tables/daily-category-table/daily-category-table.component';

Chart.register(...registerables);

@Component({
  selector: 'app-view-chart-modal',
  templateUrl: './view-chart-modal.component.html',
  styleUrls: ['./view-chart-modal.component.scss'],
  imports: [
    IonicModule,
    CommonModule,
    MatInputModule,
    MatTableModule,
    MatSortModule,
    CategoryTotalTableComponent,
    DailyCategoryTableComponent,
  ],
  standalone: true,
  animations: [
    trigger('routerAnimations', [
      state('collapsed', style({ height: '0px', minHeight: '0' })),
      state('expanded', style({ height: '*' })),
      transition(
        'expanded <=> collapsed',
        animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')
      ),
    ]),
  ],
})
export class ViewChartModalComponent implements OnInit {
  @Input('receipts') receipts!: Receipt[];
  @ViewChild('chartCanvas')
  chartCanvas!: ElementRef;
  @ViewChild('chartCanvasDailyTrend')
  chartCanvasDailyTrend!: ElementRef;
  dataSource: any;
  dataSourceCategory: any;
  displayedColumnsDailyCatagory: any;
  colors = [
    '#FF5733',
    '#33FF57',
    '#5733FF',
    '#FF33F9',
    '#33F9FF',
    '#F9FF33',
    '#E14B4B',
    '#4BE158',
    '#4B6DE1',
    '#E1A84B',
  ];

  // Define the table columns
  displayedColumns: string[] = [
    'date',
    'title',
    'category_name',
    'amount_str',
    'actions', // You can add an actions column for edit/delete buttons, if needed
  ];
  dataSourceDailyCatagory: any;

  constructor(
    private modalCtrl: ModalController,
    private currencyPipe: CurrencyPipe
  ) {}

  ngOnInit() {}

  calculateCategoryTotal() {
    const categoryTotals: { [key: string]: number } = {};

    for (const receipt of this.receipts) {
      const categoryName = receipt.category_name;

      if (categoryTotals[categoryName]) {
        categoryTotals[categoryName] += receipt.amount;
      } else {
        categoryTotals[categoryName] = receipt.amount;
      }
    }

    return {
      labels: Object.keys(categoryTotals),
      data: Object.values(categoryTotals),
    };
  }

  calculateDailyCategoryTotals() {
    const dailyCategoryTotals: {
      [key: string]: { date: string; total: number }[];
    } = {};

    for (const receipt of this.receipts) {
      const categoryName = receipt.category_name;

      var dateObject = new Date(receipt.date); // Or the date you'd like converted.
      var isoDateTime = new Date(
        dateObject.getTime() - dateObject.getTimezoneOffset() * 60000
      ).toISOString();

      if (!dailyCategoryTotals[categoryName]) {
        dailyCategoryTotals[categoryName] = [];
      }

      const existingEntry = dailyCategoryTotals[categoryName].find(
        (entry) => entry.date === isoDateTime
      );

      if (existingEntry) {
        existingEntry.total += receipt.amount;
      } else {
        dailyCategoryTotals[categoryName].push({
          date: isoDateTime,
          total: receipt.amount,
        });
      }
    }

    return dailyCategoryTotals;
  }

  ngAfterViewInit() {
    const categoryData = this.calculateCategoryTotal();
    const ctx = this.chartCanvas.nativeElement.getContext('2d');

    const pieChart = new Chart(ctx, {
      type: 'pie',
      data: {
        labels: categoryData.labels,
        datasets: [
          {
            data: categoryData.data,
            backgroundColor: this.colors,
          },
        ],
      },
    });

    // Daily
    const uniqueDates = this.getUniqueDates();
    const dailyCategoryTotals = this.calculateDailyCategoryTotals();
    const ctx2 = this.chartCanvasDailyTrend.nativeElement.getContext('2d');

    const lineChart = new Chart(ctx2, {
      type: 'line',
      data: {
        labels: uniqueDates,
        datasets: Object.keys(dailyCategoryTotals).map(
          (categoryName, index) => {
            return {
              label: categoryName,
              data: uniqueDates.map((date) => {
                const entry = dailyCategoryTotals[categoryName].find(
                  (item) => item.date === date
                );
                return entry ? entry.total : 0;
              }),
              borderColor: this.getCategoryColor(index), // You can implement getRandomColor() to generate random colors
              fill: false,
            };
          }
        ),
      },
      options: {
        scales: {
          x: {
            type: 'time',
            time: {
              unit: 'day',
              displayFormats: {
                day: 'MMM D', // Customize date format
              },
            },
          },
          y: {
            beginAtZero: true,
          },
        },
      },
    });

    // mat table
    // Create a data source for the mat-table
    this.dataSource = new MatTableDataSource<Receipt>(this.receipts);
    this.dataSourceCategory = new MatTableDataSource(
      categoryData.data.map((value, index) => ({
        value,
        label: categoryData.labels[index],
      }))
    );

    // Extract unique categories from the data
    const uniqueCategories = Object.keys(dailyCategoryTotals);

    // Build the header row for the mat-table
    const headerRow = ['Date', ...uniqueCategories];

    // Initialize the data array with rows
    const tableData = [];

    // Iterate through dates to build each row

    for (const index in uniqueDates) {
      const day = uniqueDates[index].split('T')[0];
      const row: { [key: string]: any } = {
        Date: day,
      };

      let total = 0;

      // Populate the row with daily totals for each category
      for (const category of uniqueCategories) {
        const dailyTotal = dailyCategoryTotals[category].find(
          (daily) => daily.date.split('T')[0] === row['Date']
        );

        row[category] = dailyTotal
          ? this.currencyPipe.transform(dailyTotal.total, 'USD')
          : 0;
        total += dailyTotal ? dailyTotal.total : 0;
      }
      row['Total'] = this.currencyPipe.transform(total, 'USD');

      tableData.push(row);
    }
    this.dataSourceDailyCatagory = new MatTableDataSource(tableData);
    this.displayedColumnsDailyCatagory = Object.keys(tableData[0]);
  }
  // Function to sort receipts by date in descending order
  sortByDateDescending() {
    this.dataSource.data = this.receipts.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }
  getUniqueDates() {
    const uniqueDates = new Set<string>();

    for (const receipt of this.receipts) {
      // Convert receipt.date to a Date object
      var date = new Date(receipt.date); // Or the date you'd like converted.
      var isoDateTime = new Date(
        date.getTime() - date.getTimezoneOffset() * 60000
      ).toISOString();

      uniqueDates.add(isoDateTime.split('T')[0]);
    }

    return Array.from(uniqueDates);
  }

  cancel() {
    return this.modalCtrl.dismiss(null, 'cancel');
  }

  getCategoryColor(category_id: number): string {
    // Define an array of possible colors

    // Use the category_id to select a color from the array
    const index = category_id % this.colors.length;

    return this.colors[index];
  }
}
