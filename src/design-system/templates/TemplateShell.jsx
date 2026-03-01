"use client";

import { useMemo, useState } from "react";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Modal } from "../components/Modal";
import { Navbar } from "../components/Navbar";
import { Sidebar } from "../components/Sidebar";
import { SweetAlert } from "../components/Alert";
import { useTheme } from "../theme/ThemeProvider";
import { AdminTemplate } from "./AdminTemplate";
import { InstructorTemplate } from "./InstructorTemplate";
import { StudentTemplate } from "./StudentTemplate";
import {
  adminColumns,
  adminData,
  instructorColumns,
  instructorData,
  sidebarMap,
  studentColumns,
  studentData,
} from "./templateData";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <Button variant="outline" onClick={toggleTheme}>
      {theme === "light" ? "Switch to dark" : "Switch to light"}
    </Button>
  );
}

export function TemplateShell({ role = "admin" }) {
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [sweetOpen, setSweetOpen] = useState(false);

  const currentSidebar = sidebarMap[role] || sidebarMap.admin;
  const roleLabel = role.charAt(0).toUpperCase() + role.slice(1);

  const template = useMemo(() => {
    if (role === "instructor") {
      return (
        <InstructorTemplate
          tableColumns={instructorColumns}
          tableData={instructorData}
          page={page}
          onPageChange={setPage}
          onOpenModal={() => setModalOpen(true)}
        />
      );
    }

    if (role === "student") {
      return (
        <StudentTemplate
          tableColumns={studentColumns}
          tableData={studentData}
          page={page}
          onPageChange={setPage}
          onOpenAlert={() => setSweetOpen(true)}
        />
      );
    }

    return (
      <AdminTemplate
        tableColumns={adminColumns}
        tableData={adminData}
        page={page}
        onPageChange={setPage}
        onOpenModal={() => setModalOpen(true)}
        onOpenAlert={() => setSweetOpen(true)}
      />
    );
  }, [role, page]);

  return (
    <div className="ds-app-shell">
      <Navbar
        brand={`LMS ${roleLabel} Template`}
        actions={
          <div className="d-flex gap-2">
            <Badge tone="success">v1.1</Badge>
            <ThemeToggle />
          </div>
        }
      />

      <div className="container py-4">
        <div className="row">
          <div className="col-3 col-md-12">
            <Sidebar items={currentSidebar} />
          </div>
          <main className="col-9 col-md-12">{template}</main>
        </div>
      </div>

      <Modal open={modalOpen} title="Action Dialog" onClose={() => setModalOpen(false)}>
        <p className="text-muted mb-4">This reusable modal works across all LMS templates.</p>
        <Button onClick={() => setModalOpen(false)}>Close</Button>
      </Modal>

      <SweetAlert
        open={sweetOpen}
        tone="success"
        title="Action complete"
        text="Reusable SweetAlert-style dialog triggered from the active template."
        onCancel={() => setSweetOpen(false)}
        onConfirm={() => setSweetOpen(false)}
      />
    </div>
  );
}

