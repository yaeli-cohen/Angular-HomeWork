import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VocationApartments } from './vocation-apartments';

describe('VocationApartments', () => {
  let component: VocationApartments;
  let fixture: ComponentFixture<VocationApartments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VocationApartments]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VocationApartments);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
