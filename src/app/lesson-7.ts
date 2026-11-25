import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Lesson7 {
  language = 'en';
  finalDate = '2026-10-31';

  checkSubmissionDeadline(today: Date = new Date()): { isPassed: boolean; daysPassed: number } {
    const finalDate = new Date(`${this.finalDate}T00:00:00`);
    const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const millisecondsPerDay = 1000 * 60 * 60 * 24;
    const difference = startOfToday.getTime() - finalDate.getTime();
    const daysPassed = Math.max(0, Math.floor(difference / millisecondsPerDay));

    return {
      isPassed: difference > 0,
      daysPassed
    };
  }

  getDaysUntilFinalDate(today: Date = new Date()): number {
    return this.checkSubmissionDeadline(today).daysPassed;
  }
}
