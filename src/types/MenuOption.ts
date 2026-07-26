export type MenuOption = {
  key: string;
  label: string;
  action: () => Promise<void>;
};
