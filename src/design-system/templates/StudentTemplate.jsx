import { Accordion } from "../components/Accordion";
import { Alert } from "../components/Alert";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Pagination } from "../components/Pagination";
import { Table } from "../components/Table";
import { Tabs } from "../components/Tabs";

export function StudentTemplate({ tableColumns, tableData, page, onPageChange, onOpenAlert }) {
  return (
    <>
      <section className="mb-6">
        <div className="ds-hero">
          <h1 className="ds-hero-title">Student Learning Portal</h1>
          <p className="ds-hero-text">Follow enrolled courses, assignments, and milestones with clear UI patterns.</p>
          <div className="mt-4 ds-quick-actions">
            <Badge tone="success">Learning Track Active</Badge>
            <Button variant="outline" onClick={onOpenAlert}>
              Request Certificate
            </Button>
          </div>
        </div>
      </section>

      <section className="mb-6">
        <div className="row">
          <div className="col-4 col-sm-12 mb-4">
            <Card title="Current Streak">
              <p className="text-muted">12 days active</p>
            </Card>
          </div>
          <div className="col-4 col-sm-12 mb-4">
            <Card title="Completed Courses">
              <p className="text-muted">9 courses done</p>
            </Card>
          </div>
          <div className="col-4 col-sm-12 mb-4">
            <Card title="Pending Assignments">
              <p className="text-muted">3 due this week</p>
            </Card>
          </div>
        </div>
      </section>

      <section id="courses" className="mb-6">
        <h2 className="mb-2">My Courses Table</h2>
        <p className="text-muted mb-3">Track your enrolled courses and progress in one place.</p>
        <Table caption="Student learning progress table" columns={tableColumns} data={tableData} />
        <div className="mt-4">
          <Pagination page={page} totalPages={4} onChange={onPageChange} />
        </div>
      </section>

      <section className="mb-6">
        <Tabs
          items={[
            { id: "today", label: "Today", content: "Complete one module and attempt one quiz." },
            { id: "week", label: "This Week", content: "Finish the React chapter and submit UI assignment." },
            { id: "month", label: "This Month", content: "Reach 80% completion in all enrolled courses." },
          ]}
        />
      </section>

      <section id="alerts">
        <div className="d-grid gap-3 mb-4">
          <Alert tone="warning" title="Deadline reminder" description="Two assignments close in 48 hours." dismissible />
        </div>
        <Accordion
          items={[
            { title: "Where is my certificate?", content: "Certificates are issued automatically after final assessment." },
            { title: "Can I switch batches?", content: "Yes, request via support and admin can move your enrollment." },
          ]}
        />
      </section>
    </>
  );
}
