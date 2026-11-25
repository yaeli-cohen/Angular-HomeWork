import { TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';

import { Lesson7 } from './lesson-7';

describe('Lesson7', () => {
  let service: Lesson7;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection()]
    });
    service = TestBed.inject(Lesson7);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should report the number of days after the submission deadline', () => {
    const result = service.checkSubmissionDeadline(new Date(2024, 0, 2));

    expect(result.isPassed).toBeTrue();
    expect(result.daysPassed).toBe(2);
  });
});
