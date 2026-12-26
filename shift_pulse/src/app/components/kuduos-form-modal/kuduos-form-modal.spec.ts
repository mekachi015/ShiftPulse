import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KuduosFormModal } from './kuduos-form-modal';

describe('KuduosFormModal', () => {
  let component: KuduosFormModal;
  let fixture: ComponentFixture<KuduosFormModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KuduosFormModal],
    }).compileComponents();

    fixture = TestBed.createComponent(KuduosFormModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
