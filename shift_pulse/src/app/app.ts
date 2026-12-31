import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideRail } from './components/side-rail/side-rail';
import { RoleSwitch } from './components/role-switch/role-switch';
import { Toast } from './components/toast/toast';
import { KuduosFormModal } from './components/kuduos-form-modal/kuduos-form-modal';
import { GrievanceFormModal } from './components/grievance-form-modal/grievance-form-modal';
import { AlertPopup } from './components/alert-popup/alert-popup';
import { ModalService } from './services/modal_service/modal-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SideRail, RoleSwitch, Toast, KuduosFormModal, GrievanceFormModal, AlertPopup],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('shift_pulse');
  protected readonly modals = inject(ModalService);
}
