import { Routes } from '@angular/router';
import { FloorVoice } from './pages/floor-voice/floor-voice';
import { Overview } from './pages/overview/overview';
import { Recognition } from './pages/recognition/recognition';
import { Authentication } from './components/authentication/authentication';

export const routes: Routes = [
  { path: '', component: Overview, title: 'Overview | ShiftPulse' },
  { path: 'recognition', component: Recognition, title: 'Recognition | ShiftPulse' },
  { path: 'floor-voice', component: FloorVoice, title: 'Floor voice | ShiftPulse' },
  { path: 'auth', component: Authentication, title: 'Authentication | ShiftPulse' },
  { path: '**', redirectTo: '' },
];
