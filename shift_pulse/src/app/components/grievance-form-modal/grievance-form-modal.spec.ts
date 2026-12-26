import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrievanceFormModal } from './grievance-form-modal';

describe('GrievanceFormModal', () => {
  let component: GrievanceFormModal;
  let fixture: ComponentFixture<GrievanceFormModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GrievanceFormModal],
    }).compileComponents();

    fixture = TestBed.createComponent(GrievanceFormModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
