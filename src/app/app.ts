import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Lesson6 } from './lesson-6/lesson-6';
import { RequestDistanceLesson7 } from './request-distance-lesson-7/request-distance-lesson-7';
import { CustomersLesson8 } from './customers-lesson-8/customers-lesson-8';
import { IncomesLesson8 } from './incomes-lesson-8/incomes-lesson-8';
//import {Promise} from 'es6-promise';
import { DirectiveLesson10 } from './directive-lesson-10/directive-lesson-10';
import { CateringMenuLesson11 } from './catering-menu-lesson11/catering-menu-lesson11';

type UserRole = 'מנהל' | 'מזכיר';

@Component({
  imports: [FormsModule, Lesson6, RequestDistanceLesson7, CustomersLesson8, IncomesLesson8, DirectiveLesson10, CateringMenuLesson11],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  userRole = signal<UserRole | null>(null);
  permissionPending = signal(false);
  private router = inject(Router);

  title: string = "Access to install educational software on the computer";
  id: number | null = null;

  /** האם המשתמש אישר את התקנון */
  question = signal(false);

  /** נקרא בכל שינוי של התיבה ומעדכן את הסיגנל לערך המדויק שלה */
  onQuestionChange(event: Event): void {
    this.question.set((event.target as HTMLInputElement).checked);
  }

  checkTheCheckbox(): void {
    // TODO: כאן תבוא הפעולה שתרצה לבצע בלחיצה על "היכנס"
  }

  /** ניווט פנימי של Angular — לא טוען מחדש את הדף */
  goToParentLesson4(): void {
    if (this.question()) {
      void this.router.navigate(['/parent-lesson-4']);
    }
  }

  getPermission(role: UserRole): Promise<UserRole> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(role), 2000);
    });
  }

  async requestPermission(role: UserRole): Promise<void> {
    this.userRole.set(null);
    this.permissionPending.set(true);

    try {
      this.userRole.set(await this.getPermission(role));
    } finally {
      this.permissionPending.set(false);
    }
  }
}