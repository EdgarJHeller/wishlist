export type Item = { id: string; text: string; bought: boolean };
export type List = {
  title: string;
  theme: "birthday" | "christmas";
  editKey: string;
  items: Item[];
};