import { Accordion } from "../components/Accordion";
import { Alert } from "../components/Alert";
import { Button } from "../components/Button";
import { Pagination } from "../components/Pagination";
import { Table } from "../components/Table";
import { Tabs } from "../components/Tabs";
import { Tooltip } from "../components/Tooltip";

export function AdminTemplate({ tableColumns, tableData, page, onPageChange, onOpenModal, onOpenAlert }) {
  return (
    <>
      <section id="overview" className="mb-6">
        <div className="ds-hero">
          <h1 className="ds-hero-title">Admin Dashboard</h1>
          <p className="ds-hero-text">Manage courses, instructors, and student performance from one control center.</p>
          <div className="mt-4 ds-quick-actions">
            <Button onClick={onOpenModal}>Create New Course</Button>
            <Button variant="outline" onClick={onOpenAlert}>
              Publish Confirmation
            </Button>
            <Tooltip content="Reusable template for LMS admin panel">
              <Button variant="ghost">Template Info</Button>
            </Tooltip>
          </div>
        </div>
      </section>

      <section className="mb-6">
        <h2 className="mb-3">LMS Metrics</h2>
        <div className="ds-stats-grid">
          <div className="ds-stat-card">
            <p className="ds-stat-label">Active Students</p>
            <p className="ds-stat-value">4,812</p>
          </div>
          <div className="ds-stat-card">
            <p className="ds-stat-label">Live Courses</p>
            <p className="ds-stat-value">28</p>
          </div>
          <div className="ds-stat-card">
            <p className="ds-stat-label">Avg Completion</p>
            <p className="ds-stat-value">73%</p>
          </div>
          <div className="ds-stat-card">
            <p className="ds-stat-label">New Signups</p>
            <p className="ds-stat-value">126</p>
          </div>
        </div>
      </section>

      <section id="courses" className="mb-6">
        <h2 className="mb-2">Course Table</h2>
        <p className="text-muted mb-3">Admin course inventory and enrollment visibility.</p>
        <Table caption="Admin course registry" columns={tableColumns} data={tableData} />
        <div className="mt-4">
          <Pagination page={page} totalPages={7} onChange={onPageChange} />
        </div>
      </section>

      <section className="mb-6">
        <Tabs
          items={[
            { id: "analytics", label: "Analytics", content: "Use token-based charts and cards to track learner outcomes." },
            { id: "governance", label: "Governance", content: "Standardize moderation flows with shared dialog and alert components." },
            { id: "deployment", label: "Deployment", content: "Ship the same template across multiple LMS clients." },
          ]}
        />
      </section>

      <section id="alerts">
        <h2 className="mb-3">Alerts & Controls</h2>
        <div className="d-grid gap-3 mb-4">
          <Alert tone="success" title="Course published" description="The selected course is now visible to enrolled users." />
          <Alert tone="warning" title="Review pending" description="Two modules require approval before release." dismissible />
        </div>
        <Accordion
          items={[
            { title: "Why this template?", content: "Designed for platform owners who need complete LMS visibility." },
            { title: "Can I customize widgets?", content: "Yes, swap cards and table columns while keeping base tokens." },
          ]}
        />
      </section>
    </>
  );
}

