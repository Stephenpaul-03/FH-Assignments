export type Step1Props = {
  s: any;
  scheme: string | null;

  action: string;
  setAction: (v: string) => void;

  entity: string;
  setEntity: (v: string) => void;

  validateStep1: () => string[];

  setStep: (v: number) => void;
};

export type Step2Props = {
  s: any;

  action: string;
  entity: string;
  form: Record<string, any>;
  setForm: (f: Record<string, any>) => void;

  validateStep2: () => string[];
  setStep: (v: number) => void;
};

export type Step3Props = {
  s: any;

  action: string;
  form: Record<string, any>;

  setStep: (v: number) => void;
  handleSubmit: () => void;
};

export type Step2AddProps = {
  s: any;
  entity: string;
  form: Record<string, any>;
  update: (field: string, value: any) => void;
};

export type Step2UpdateProps = {
  s: any;
  entity: string;
  form: Record<string, any>;
  setForm: (f: Record<string, any>) => void;
  update: (field: string, value: any) => void;
  categories: any[];
  subcategories: any[];
  ingredients: any[];
  addons: any[];
  items: any[];
};

export type Step2DeleteProps = {
  s: any;
  entity: string;
  form: Record<string, any>;
  update: (field: string, value: any) => void;
};

export type EntityType =
  | 'category'
  | 'subcategory'
  | 'ingredient'
  | 'addon'
  | 'item';
