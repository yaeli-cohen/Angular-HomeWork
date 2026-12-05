import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
//import { NgFor } from '@angular/common';

@Component({
  selector: 'app-incomes-lesson-8',
  imports: [CommonModule],
  templateUrl: './incomes-lesson-8.html',
  styleUrl: './incomes-lesson-8.css',
})
export class IncomesLesson8 {
incomesList = [
    { id: 1, name: 'Salary', amount: 5000,},
    { id: 2, name: 'Freelance', amount: 2000,  },
    { id: 3, name: 'Investments', amount: 1500, },
    { id: 4, name: 'Rental Income', amount: 1000, },
    { id: 5, name: 'Dividends', amount: 800, },
    { id: 6, name: 'Other Income', amount: 300, }

];
}
