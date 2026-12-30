import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KudosCard } from './kudos-card';

describe('KudosCard', () => {
  let component: KudosCard;
  let fixture: ComponentFixture<KudosCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KudosCard],
    }).compileComponents();

    fixture = TestBed.createComponent(KudosCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
