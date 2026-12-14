export interface PracticeFormData {
  readonly firstName: string;
  readonly lastName: string;
  readonly email: string;
  readonly gender: 'Male' | 'Female' | 'Other';
  readonly mobile: string;
  readonly dateOfBirth: string;
  readonly subjects: readonly string[];
  readonly hobbies: readonly ('Sports' | 'Reading' | 'Music')[];
  readonly picturePath: string;
  readonly currentAddress: string;
  readonly state: 'NCR' | 'Uttar Pradesh' | 'Haryana' | 'Rajasthan';
  readonly city: string;
}
