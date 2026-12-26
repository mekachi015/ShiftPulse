import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoleSwitch } from './role-switch';

describe('RoleSwitch', () => {
  let component: RoleSwitch;
  let fixture: ComponentFixture<RoleSwitch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoleSwitch],
    }).compileComponents();

    fixture = TestBed.createComponent(RoleSwitch);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
