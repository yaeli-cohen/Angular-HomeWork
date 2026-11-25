import { Component, OnInit } from '@angular/core';
import { Lesson7 } from '../lesson-7';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-request-distance-lesson-7',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './request-distance-lesson-7.html',
  styleUrl: './request-distance-lesson-7.css',
})
export class RequestDistanceLesson7 implements OnInit {
  constructor(private readonly lesson7: Lesson7) {}

  language = '';
  date = '';
  submissionMessage = '';
  name = '';
  phone = '';
  address = '';
  numberOfChildren: number | null = null;
  averageIncome: number | null = null;
  comments = '';

  ngOnInit(): void {
    this.language = this.lesson7.language;
    this.date = this.lesson7.finalDate;
  }

  onSubmit(): void {
    const result = this.lesson7.checkSubmissionDeadline(new Date());

    if (result.isPassed) {
      this.submissionMessage = this.language === 'en'
        ? `We are sorry, ${result.daysPassed} days have passed since the application deadline`
        : `אנו מצטערים, עברו כבר ${result.daysPassed} ימים מזמן הגשת הבקשות`;
    } else {
      this.submissionMessage = this.language === 'en'
        ? 'Your request was submitted successfully'
        : 'בקשתך נשלחה בהצלחה';
    }
  }
}

