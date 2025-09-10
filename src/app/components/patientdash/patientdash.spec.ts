import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Patientdash } from './patientdash';

describe('Patientdash', () => {
  let component: Patientdash;
  let fixture: ComponentFixture<Patientdash>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Patientdash]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Patientdash);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
