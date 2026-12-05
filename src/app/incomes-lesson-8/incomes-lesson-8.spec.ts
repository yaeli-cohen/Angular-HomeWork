import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IncomesLesson8 } from './incomes-lesson-8';

describe('IncomesLesson8', () => {
  let component: IncomesLesson8;
  let fixture: ComponentFixture<IncomesLesson8>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IncomesLesson8]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IncomesLesson8);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
