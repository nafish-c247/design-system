import Link from "next/link";
import { Badge, Card } from "../design-system";

const routes = [
  {
    href: "/admin",
    title: "Admin Template",
    description: "Platform-wide controls for course, instructor, and enrollment management.",
  },
  {
    href: "/instructor",
    title: "Instructor Template",
    description: "Assignment workflows, grading views, and course operation screens.",
  },
  {
    href: "/student",
    title: "Student Template",
    description: "Learning progress, upcoming tasks, and personalized study dashboard.",
  },
];

export default function Home() {
  return (
    <div className="ds-app-shell py-4">
      <div className="container">
        <div className="ds-hero mb-6">
          <div className="d-flex align-center gap-2 mb-3">
            <Badge tone="success">LMS Design System</Badge>
            <Badge tone="primary">Route-Based Templates</Badge>
          </div>
          <h1 className="ds-hero-title">Choose a Role Template</h1>
          <p className="ds-hero-text">Each route is reusable across projects and built entirely from your custom components and tokens.</p>
        </div>

        <div className="row">
          {routes.map((route) => (
            <div key={route.href} className="col-4 col-md-12 mb-4">
              <Card
                title={route.title}
                footer={
                  <Link href={route.href} className="ds-button ds-button-primary d-flex justify-center">
                    Open {route.title}
                  </Link>
                }
              >
                <p className="text-muted m-0">{route.description}</p>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
