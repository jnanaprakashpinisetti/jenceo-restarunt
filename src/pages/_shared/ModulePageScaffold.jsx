import React from "react";
import {
  Alert,
  Card,
  PageContainer,
  PageHeader,
} from "../../components/componentRegistry.js";

/**
 * Structural page shell only. Business data, Firebase writes and workflows
 * are intentionally not fabricated by the menu/folder restructuring.
 */
export default function ModulePageScaffold({ title, purpose, children }) {
  return (
    <PageContainer>
      <PageHeader title={title} subtitle={`Restaurant management · ${title}`} />
      <Alert variant="info">
        This page is ready for module implementation. Live data operations,
        validation, approvals and reporting will be connected in the relevant phase.
      </Alert>
      <div className="row g-3">
        <div className="col-12 col-xl-8">
          <Card title="Module overview">
            <p className="mb-0">{purpose}</p>
          </Card>
        </div>
        <div className="col-12 col-xl-4">
          <Card title="Implementation status">
            <div className="d-flex flex-wrap gap-2">
              <span className="badge text-bg-primary">Menu configured</span>
              <span className="badge text-bg-secondary">Page scaffold ready</span>
            </div>
            <p className="text-muted small mt-3 mb-0">
              No sample transactions are written to Firebase.
            </p>
          </Card>
        </div>
      </div>
      <div className="mt-3">{children}</div>
    </PageContainer>
  );
}
