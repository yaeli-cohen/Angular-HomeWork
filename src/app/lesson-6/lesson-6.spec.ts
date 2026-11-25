import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';

import { Lesson6 } from './lesson-6';

describe('Lesson6', () => {
  let component: Lesson6;
  let fixture: ComponentFixture<Lesson6>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lesson6],
      providers: [provideZonelessChangeDetection()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Lesson6);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
