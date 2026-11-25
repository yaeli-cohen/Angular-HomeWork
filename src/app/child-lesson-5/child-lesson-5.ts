import { NgStyle } from '@angular/common';
import { Component, DestroyRef, EventEmitter, Output, inject } from '@angular/core';

@Component({
  selector: 'app-child-lesson-5',
  imports: [NgStyle],
  templateUrl: './child-lesson-5.html',
  styleUrl: './child-lesson-5.css',
})
export class ChildLesson5 {
  seconds: number = 0;
  private timer: ReturnType<typeof setInterval> | undefined;
  startButtonColor = 'lightblue';
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    this.destroyRef.onDestroy(() => this.stopTimer());
  }

  startTimer() {
    this.stopTimer();
    this.seconds = 0;
    this.startButtonColor="yellow";
    this.timer = setInterval(() => {
      this.seconds++;
    }, 1000);
  }
  
 @Output() secondsChanged = new EventEmitter<number>();
  sendToParent() {
    this.startButtonColor = 'lightblue';
    this.stopTimer();
    this.secondsChanged.emit(this.seconds);
  }

  private stopTimer(): void {
    if (this.timer !== undefined) {
      clearInterval(this.timer);
      this.timer = undefined;
    }
  }
}