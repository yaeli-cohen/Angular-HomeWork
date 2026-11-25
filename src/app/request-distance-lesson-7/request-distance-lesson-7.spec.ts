import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';

import { RequestDistanceLesson7 } from './request-distance-lesson-7';

describe('RequestDistanceLesson7', () => {
  let component: RequestDistanceLesson7;
  let fixture: ComponentFixture<RequestDistanceLesson7>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RequestDistanceLesson7],
      providers: [provideZonelessChangeDetection()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RequestDistanceLesson7);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
