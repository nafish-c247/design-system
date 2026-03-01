import { Table } from "../components/Table";

const meta = {
  title: "Components/Table",
  component: Table,
  tags: ["autodocs"],
};

export default meta;

const columns = [
  { key: "course", label: "Course" },
  { key: "mentor", label: "Mentor" },
  { key: "progress", label: "Progress" },
  { key: "status", label: "Status" },
];

const data = [
  { course: "UI Foundations", mentor: "Anika Das", progress: "82%", status: "Live" },
  { course: "React for LMS", mentor: "Rahul Menon", progress: "64%", status: "Live" },
  { course: "Accessibility Patterns", mentor: "Karan Gupta", progress: "57%", status: "In review" },
];

export const Default = {
  args: {
    caption: "LMS courses table",
    columns,
    data,
  },
};

export const EmptyState = {
  args: {
    caption: "No courses available",
    columns,
    data: [],
  },
};

