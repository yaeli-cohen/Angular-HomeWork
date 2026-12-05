import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomersLesson8 } from './customers-lesson-8';

describe('CustomersLesson8', () => {
  let component: CustomersLesson8;
  let fixture: ComponentFixture<CustomersLesson8>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomersLesson8]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomersLesson8);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
