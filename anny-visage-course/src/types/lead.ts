export type LeadPayload = {
  name: string;
  email: string;
  contact: string;
  plan: 'Basic' | 'Pro';
  comment?: string;
  website?: string;
};
