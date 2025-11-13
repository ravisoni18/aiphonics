export interface User {
  id: string;
  email: string;
  name: string;
  photo?: string;
}

export type PhonicsCategory = 'sounds' | 'blending' | 'two-letter' | 'three-letter' | 'four-letter';

export interface PhonicsOption {
  id: PhonicsCategory;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export type RootStackParamList = {
  Login: undefined;
  PhonicsOptions: undefined;
  PhonicsActivity: { category: PhonicsCategory };
};
