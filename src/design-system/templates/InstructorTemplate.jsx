import { Accordion } from "../components/Accordion";
import { Alert } from "../components/Alert";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Input, TextArea } from "../components/FormControls";
import { Pagination } from "../components/Pagination";
import { SelectDropdown } from "../components/SelectDropdown";
import { Table } from "../components/Table";

export function InstructorTemplate({ tableColumns, tableData, page, onPageChange, onOpenModal }) {
  return (
    <>
      <section className="mb-6">
        <div className="ds-hero">
          <h1 className="ds-hero-title">Instructor Workspace</h1>
          <p className="ds-hero-text">Plan lessons, review submissions, and update course content with reusable components.</p>
          <div className="mt-4 ds-quick-actions">
            <Button onClick={onOpenModal}>Create Assignment</Button>
            <Button variant="outline">Bulk Grade</Button>
            <Button variant="ghost">Export Scores</Button>
          </div>
        </div>
      </section>

      <section id="courses" className="mb-6">
        <h2 className="mb-2">Instructor Course Table</h2>
        <p className="text-muted mb-3">Track course health, learner progress, and publication state.</p>
        <Table caption="Instructor courses and learner status" columns={tableColumns} data={tableData} />
        <div className="mt-4">
          <Pagination page={page} totalPages={5} onChange={onPageChange} />
        </div>
      </section>

      <section id="forms" className="mb-6">
        <Card title="Create Assignment">
          <div className="row">
            <div className="col-6 col-sm-12 mb-4">
              <Input label="Assignment Title" placeholder="Responsive Layout Challenge" />
            </div>
            <div className="col-6 col-sm-12 mb-4">
              <SelectDropdown
                label="Difficulty"
                options={[
                  { label: "Beginner", value: "beginner" },
                  { label: "Intermediate", value: "intermediate" },
                  { label: "Advanced", value: "advanced" },
                ]}
              />
            </div>
            <div className="col-12">
              <TextArea label="Instructions" placeholder="Add rubric, deadline, and submission requirements..." />
            </div>
          </div>
        </Card>
      </section>

      <section id="alerts">
        <div className="d-grid gap-3 mb-4">
          <Alert tone="success" title="Assignments synced" description="Latest grading criteria pushed to all sections." />
        </div>
        <Accordion
          items={[
            { title: "How to customize?", content: "Swap card bodies and table columns for each course domain." },
            { title: "Can this support quizzes?", content: "Yes. Reuse modal, form controls, and table for quiz builders." },
          ]}
        />
      </section>
    </>
  );
}
