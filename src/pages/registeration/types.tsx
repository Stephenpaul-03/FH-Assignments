export type Step1Props = {
  s: any;
  scheme: string | null;

  firstName: string;
  lastName: string;
  setFirstName: (val: string) => void;
  setLastName: (val: string) => void;

  countryCode: string;
  setCountryCode: (val: string) => void;

  mobile: string;
  setMobile: (val: string) => void;

  email: string;
  setEmail: (val: string) => void;

  gender: string;
  setGender: (val: string) => void;

  otherGender: string;
  setOtherGender: (val: string) => void;

  dob: Date | null;
  setDob: (val: Date | null) => void;

  age: number | null;

  showDOBPicker: boolean;
  setShowDOBPicker: (v: boolean) => void;

  calculateAge: (d: Date | null) => void;

  rulesAgreed: boolean;
  setRulesAgreed: (v: boolean) => void;

  rulesModal: boolean;
  setRulesModal: (v: boolean) => void;

  validateStep1: () => string[];

  setStep: (v: number) => void;
};

export type Step2Props = {
  s: any;

  tshirt: string;
  setTshirt: (val: string) => void;

  tshirtSizes: string[];

  events: string[];
  toggleEvent: (val: string) => void;

  eventList: { label: string; value: string }[];

  validateStep2: () => string[];

  setStep: (v: number) => void;
};

export type Step3Props = {
  s: any;

  firstName: string;
  lastName: string;

  email: string;

  countryCode: string;
  mobile: string;

  dob: Date | null;

  age: number | null;

  tshirt: string;

  events: string[];

  setStep: (v: number) => void;

  handleSubmit: () => void;
};
