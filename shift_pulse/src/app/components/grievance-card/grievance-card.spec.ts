import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrievanceCard } from './grievance-card';

describe('GrievanceCard', () => {
  let component: GrievanceCard;
  let fixture: ComponentFixture<GrievanceCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GrievanceCard],
    }).compileComponents();

    fixture = TestBed.createComponent(GrievanceCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
