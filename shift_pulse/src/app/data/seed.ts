import { DeskRole, AssistCategory, GrievanceCategory, GrievanceStatus } from "../models/enums";
import { Grievance } from "../models/grievance.model";
import { Kudos } from "../models/kudos.model";

/** Mock data. Swap the repositories' seed for an HTTP source later without touching components. */
export const KUDOS_SEED: readonly Kudos[] = [
  new Kudos({
    id: 1, sender: 'T. Mokoena', senderRole: DeskRole.Controller,
    recipient: 'L. Van Der Merwe', recipientRole: DeskRole.CctvMonitor,
    category: AssistCategory.CameraTracking, rating: 5, postedAt: '18 mins ago',
    message: 'Locked onto the suspect vehicle across 6 perimeter PTZ feeds without losing visual while I coordinated armed response.',
  }),
  new Kudos({
    id: 2, sender: 'K. Dlamini', senderRole: DeskRole.CctvMonitor,
    recipient: 'R. Patel', recipientRole: DeskRole.Dispatcher,
    category: AssistCategory.DispatchRelay, rating: 5, postedAt: '1 hr ago',
    message: 'Cleared radio backlog immediately during the Gate 2 alarm surge and kept ground units updated every 30 seconds.',
  }),
  new Kudos({
    id: 3, sender: 'R. Patel', senderRole: DeskRole.Dispatcher,
    recipient: 'N. Khumalo', recipientRole: DeskRole.Controller,
    category: AssistCategory.ShiftHandoverSupport, rating: 4, postedAt: '3 hrs ago',
    message: 'Stayed 15 minutes past end-of-shift to walk me through two open incident logs so nothing slipped through handover.',
  }),
];

export const GRIEVANCE_SEED: readonly Grievance[] = [
  new Grievance({
    id: 101, category: GrievanceCategory.Equipment, isAnon: true, author: 'Anonymous Operator',
    title: 'Sector 4 PTZ cameras have a 4-second joystick latency on Night/Alpha switch',
    description: 'Tracking moving vehicles in Sector 4 is nearly impossible due to input lag on Consoles 3 and 4. Happens consistently after 06:00.',
    status: GrievanceStatus.UnderReview, endorsements: 19, endorsedByMe: true, postedAt: '4 hrs ago',
    managerResponse: 'IT & VMS vendor scheduled for firmware patch on Consoles 3 & 4 tomorrow at 10:00.',
  }),
  new Grievance({
    id: 102, category: GrievanceCategory.Comms, isAnon: false, author: 'R. Patel (Dispatcher)',
    title: 'Secondary radio channel drops audio when 3+ units key mics simultaneously',
    description: 'During multi-alarm events, dispatchers miss acknowledgments from patrol vehicles because Channel B clips.',
    status: GrievanceStatus.Open, endorsements: 14, endorsedByMe: false, postedAt: '1 day ago',
    managerResponse: '',
  }),
  new Grievance({
    id: 103, category: GrievanceCategory.Workload, isAnon: true, author: 'Anonymous Operator',
    title: 'Single CCTV Monitor coverage during 13:00–14:00 lunch rotation is too thin',
    description: 'When two operators rotate out for lunch, one monitor is watching 90+ active feeds alone during peak delivery traffic.',
    status: GrievanceStatus.Actioned, endorsements: 21, endorsedByMe: false, postedAt: '2 days ago',
    managerResponse: 'Updated roster effective Monday: staggered 30-min breaks with float controller cover.',
  }),
];
