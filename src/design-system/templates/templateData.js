export const sidebarMap = {
  admin: [
    { href: "#overview", label: "Overview" },
    { href: "#courses", label: "Courses Table" },
    { href: "#alerts", label: "Controls" },
  ],
  instructor: [
    { href: "#courses", label: "Courses Table" },
    { href: "#forms", label: "Assignments" },
    { href: "#alerts", label: "Alerts" },
  ],
  student: [
    { href: "#courses", label: "My Courses" },
    { href: "#alerts", label: "Reminders" },
  ],
};

export const adminColumns = [
  { key: "course", label: "Course" },
  { key: "instructor", label: "Instructor" },
  { key: "enrolled", label: "Enrolled" },
  { key: "progress", label: "Completion" },
  { key: "status", label: "Status" },
];

export const adminData = [
  { course: "UI Foundations", instructor: "Anika Das", enrolled: "146", progress: "82%", status: "Live" },
  { course: "React for LMS", instructor: "Rahul Menon", enrolled: "209", progress: "64%", status: "Live" },
  { course: "Design Tokens Mastery", instructor: "Nisha Iyer", enrolled: "118", progress: "91%", status: "Recorded" },
  { course: "Accessibility Patterns", instructor: "Karan Gupta", enrolled: "95", progress: "57%", status: "Live" },
];

export const instructorColumns = [
  { key: "course", label: "Course" },
  { key: "submissions", label: "Submissions" },
  { key: "reviewed", label: "Reviewed" },
  { key: "nextClass", label: "Next Class" },
  { key: "status", label: "Status" },
];

export const instructorData = [
  { course: "React for LMS", submissions: "56", reviewed: "42", nextClass: "Mon 10:00", status: "On track" },
  { course: "Accessibility Patterns", submissions: "31", reviewed: "29", nextClass: "Tue 14:00", status: "Needs review" },
  { course: "UI Foundations", submissions: "44", reviewed: "44", nextClass: "Wed 11:30", status: "Complete" },
];

export const studentColumns = [
  { key: "course", label: "Course" },
  { key: "mentor", label: "Mentor" },
  { key: "progress", label: "Progress" },
  { key: "nextTask", label: "Next Task" },
  { key: "status", label: "Status" },
];

export const studentData = [
  { course: "UI Foundations", mentor: "Anika Das", progress: "82%", nextTask: "Submit quiz 4", status: "Active" },
  { course: "Design Tokens Mastery", mentor: "Nisha Iyer", progress: "91%", nextTask: "Final project", status: "Almost done" },
  { course: "Accessibility Patterns", mentor: "Karan Gupta", progress: "57%", nextTask: "Watch module 6", status: "In progress" },
];

