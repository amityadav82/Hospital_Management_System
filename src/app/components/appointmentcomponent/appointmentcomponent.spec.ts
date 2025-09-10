import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Appointmentcomponent } from './appointmentcomponent';

describe('Appointmentcomponent', () => {
  let component: Appointmentcomponent;
  let fixture: ComponentFixture<Appointmentcomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Appointmentcomponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Appointmentcomponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
