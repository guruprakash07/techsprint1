
export enum CaseStatus {
  COMPLAINT_RECEIVED = 'Complaint Received',
  FIR_REGISTERED = 'FIR Registered',
  TRACKING_ID_GENERATED = 'Tracking ID Generated',
  OFFICER_ASSIGNED = 'Officer Assigned',
  UNDER_INVESTIGATION = 'Under Investigation',
  CHARGE_SHEET_FILED = 'Charge Sheet Filed',
  CASE_CLOSED = 'Case Closed'
}

export interface InvolvedPerson {
  name: string;
  type: 'Accused' | 'Witness';
  address?: string;
  contact?: string;
  description?: string;
  isUnknown?: boolean;
}

export interface EvidenceRecord {
  type: 'Photo' | 'Video' | 'Audio' | 'Document';
  url: string;
  timestamp: string;
  label: string;
}

export interface FIRRecord {
  // Section 8: System Generated Metadata
  id: string; // FIR Number
  trackingId: string;
  registrationTimestamp: string;
  policeStation: string;
  district: string;
  registeringOfficerId: string;
  registeringOfficerName: string;

  // Section 1: Informant Details (Mandatory)
  informant: {
    name: string;
    address: string;
    contact: string;
    relationship: 'Victim' | 'Relative' | 'Witness' | 'Third Party';
    mode: 'In-person' | 'Phone' | 'Written' | 'Other';
  };

  // Section 2: Date & Time (Mandatory)
  incidentOccurrence: string; // Date & Time
  incidentRecording: string; // Date & Time

  // Section 3: Place of Occurrence (Mandatory)
  location: {
    address: string;
    area: string;
    district: string;
    state: string;
    latLng?: { lat: number; lng: number }; // Google Maps integration
  };

  // Section 4: Nature & Narrative (Mandatory)
  offenceNature: string;
  narrative: string;

  // Section 5: People Involved (Optional)
  involvedPersons: InvolvedPerson[];

  // Section 6: Evidence (Optional)
  evidence: EvidenceRecord[];

  // Section 9: System Add-ons (Optional/Enhancements)
  aiClassification?: {
    suggestedSections: string[];
    severity: 'Low' | 'Medium' | 'High' | 'Critical';
    priority: number;
  };
  assignedIO?: string;
  status: CaseStatus;
  isLocked: boolean; // Locked after Section 7 Authentication
  
  updates: Array<{
    date: string;
    description: string;
    isPublic: boolean;
    updatedBy: string;
  }>;
}

export type UserRole = 'POLICE' | 'VICTIM' | 'ADMIN' | null;
