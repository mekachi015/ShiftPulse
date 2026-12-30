import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrievanceTriagePanel } from './grievance-triage-panel';

describe('GrievanceTriagePanel', () => {
  let component: GrievanceTriagePanel;
  let fixture: ComponentFixture<GrievanceTriagePanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GrievanceTriagePanel],
    }).compileComponents();

    fixture = TestBed.createComponent(GrievanceTriagePanel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
