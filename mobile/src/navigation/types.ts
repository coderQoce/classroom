export type ClassLevel =
  | 'JSS1'
  | 'JSS2'
  | 'JSS3'
  | 'SSS1'
  | 'SSS2'
  | 'SSS3'
  | 'WAEC'
  | 'NECO'
  | 'JAMB';

export type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Learning: undefined;
  Practice: undefined;
  Classroom: undefined;
  Progress: undefined;
};

export type MainStackParamList = {
  Tabs: undefined;
  Settings: undefined;
  Notifications: undefined;
  PasswordSecurity: undefined;
  ChangePassword: undefined;
  Language: undefined;
  AboutUs: undefined;
  HelpCenter: undefined;
  EditProfile: undefined;
  ManageSubjects: undefined;
  SubjectLearning: { subjectId: string; subjectName: string };
  Assignments: undefined;
  TakeTest: undefined;
  Friends: undefined;
  ArchivedChats: undefined;
  ChatThread: { chatId: string; title: string };
  GroupChat: { groupId: string; groupName: string };
};
