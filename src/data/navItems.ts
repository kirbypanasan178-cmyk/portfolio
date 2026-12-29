export type NavItem = {
  id: string;
  index: string;
  label: string;
};

export const NAV_ITEMS: NavItem[] = [
  { id: "about", index: "01", label: "ABOUT" },
  { id: "qa", index: "02", label: "QA & TESTING" },
  { id: "projects", index: "03", label: "PROJECTS" },
  { id: "stack", index: "04", label: "STACK" },
];
