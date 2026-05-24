import { Navigate, Route, Routes } from "react-router-dom";
import { AppNav } from "@/components/AppNav";
import { SiteFooter } from "@/components/SiteFooter";
import { AuditPage } from "@/pages/AuditPage";
import { AuthPage } from "@/pages/AuthPage";
import { ComparePage } from "@/pages/ComparePage";
import { ExportPage } from "@/pages/ExportPage";
import { HomePage } from "@/pages/HomePage";
import { MyAuditsPage } from "@/pages/MyAuditsPage";
import { ProposalPage } from "@/pages/ProposalPage";
import { ReportPage } from "@/pages/ReportPage";

export default function App() {
  return (
    <>
      <AppNav />
      <main>
      <Routes>
        <Route path="/login" element={<AuthPage />} />
        <Route path="/audits" element={<MyAuditsPage />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/audit/:jobId" element={<AuditPage />} />
        <Route path="/report/:reportId" element={<ReportPage />} />
        <Route path="/report/:reportId/compare" element={<ComparePage />} />
        <Route path="/proposal/:proposalId" element={<ProposalPage />} />
        <Route path="/export/:exportId" element={<ExportPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </main>
      <SiteFooter />
    </>
  );
}
