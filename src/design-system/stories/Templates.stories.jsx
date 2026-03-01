import { TemplateShell } from "../templates/TemplateShell";

const meta = {
  title: "Templates/LMS Roles",
  component: TemplateShell,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

export const Admin = {
  args: {
    role: "admin",
  },
};

export const Instructor = {
  args: {
    role: "instructor",
  },
};

export const Student = {
  args: {
    role: "student",
  },
};

