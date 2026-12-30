export enum DeskRole {
  Controller = 'Controller',
  Dispatcher = 'Dispatcher',
  CctvMonitor = 'CCTV Monitor',

  Proactive = 'Proactive',
  Reactive = 'Reactive',
  CctvSmartGuard = 'CCTV SmartGuard',
  ShiftCommander = 'Shift Commander',
}


export enum AssistCategory {
  IncidentBackup = 'Incident Backup',
  CameraTracking = 'Camera Tracking',
  DispatchRelay = 'Dispatch Relay',
  ShiftHandoverSupport = 'Shift Handover Support',
}

export enum GrievanceCategory {
  Equipment = 'Equipment / CCTV',
  Comms = 'Comms / Dispatch',
  Workload = 'Shift / Workload',
  Sop = 'SOP / Floor Environment',
}

export enum GrievanceStatus {
  Open = 'OPEN',
  UnderReview = 'UNDER_REVIEW',
  Actioned = 'ACTIONED',
  Resolved = 'RESOLVED',
}

export enum ViewRole {
  Staff = 'STAFF',
  Manager = 'MANAGER',
}

export enum StaffRole {
  Proactive = 'Proactive',
  Reactive = 'Reactive',
  CctvSmartGuard = 'CCTV SmartGuard',
  ShiftCommander = 'Shift Commander',
}
