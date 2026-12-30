import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FloorVoice } from './floor-voice';

describe('FloorVoice', () => {
  let component: FloorVoice;
  let fixture: ComponentFixture<FloorVoice>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FloorVoice],
    }).compileComponents();

    fixture = TestBed.createComponent(FloorVoice);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
