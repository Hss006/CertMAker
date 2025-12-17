export interface Student {
  id: string;
  name: string;
  distinction: '1' | '2' | '3' | '';
}

export interface GlobalSettings {
  courseName: string;
  dateOfIssue: string;
  signatory1Name: string;
  signatory1Title: string;
  signatory2Name: string;
  signatory2Title: string;
  logoTop?: string;
  logoBottom?: string;
}

export interface CertificateData extends GlobalSettings {
  studentName: string;
  distinction: string;
}

export enum DistinctionType {
  None = '',
  First = '1',
  Second = '2',
  Third = '3'
}