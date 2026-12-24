# Feature Architecture Map

Total tracked feature bindings: 125

| Feature | Component | Status | Backend Operation | Error Handling |
|---|---|---|---|---|
| App: onClick | `App` (`src/App.tsx:295`) | `INTEGRATED` | GET /api/security/status (server.ts:164) | yes |
| App: onClick | `App` (`src/App.tsx:317`) | `INTEGRATED` | GET /api/security/status (server.ts:164) | yes |
| App: onClick | `App` (`src/App.tsx:341`) | `INTEGRATED` | GET /api/security/status (server.ts:164) | yes |
| App: onChange | `App` (`src/App.tsx:362`) | `INTEGRATED` | GET /api/security/status (server.ts:164) | yes |
| App: onClick | `App` (`src/App.tsx:395`) | `INTEGRATED` | GET /api/security/status (server.ts:164) | yes |
| App: onClick | `App` (`src/App.tsx:414`) | `INTEGRATED` | GET /api/security/status (server.ts:164) | yes |
| AcceptanceView: runSuite | `AcceptanceView` (`src/components/AcceptanceView.tsx:31`) | `INTEGRATED` | POST /api/selftest (server.ts:956) | yes |
| ArchitectureView: onClick | `ArchitectureView` (`src/components/ArchitectureView.tsx:105`) | `INTEGRATED` | GET /api/variables (server.ts:757) | yes |
| ArchitectureView: onChange | `ArchitectureView` (`src/components/ArchitectureView.tsx:123`) | `INTEGRATED` | GET /api/variables (server.ts:757) | yes |
| ArchitectureView: onChange | `ArchitectureView` (`src/components/ArchitectureView.tsx:307`) | `INTEGRATED` | GET /api/variables (server.ts:757) | yes |
| ArchitectureView: runImpact | `ArchitectureView` (`src/components/ArchitectureView.tsx:314`) | `INTEGRATED` | GET /api/variables (server.ts:757) | yes |
| ChatView: onChange | `ChatView` (`src/components/ChatView.tsx:171`) | `INTEGRATED` | GET /api/chat/meta (server.ts:1092) | yes |
| ChatView: onClick | `ChatView` (`src/components/ChatView.tsx:180`) | `INTEGRATED` | GET /api/chat/meta (server.ts:1092) | yes |
| ChatView: onChange | `ChatView` (`src/components/ChatView.tsx:200`) | `INTEGRATED` | GET /api/chat/meta (server.ts:1092) | yes |
| ChatView: onChange | `ChatView` (`src/components/ChatView.tsx:235`) | `INTEGRATED` | GET /api/chat/meta (server.ts:1092) | yes |
| ChatView: onClick | `ChatView` (`src/components/ChatView.tsx:277`) | `INTEGRATED` | GET /api/chat/meta (server.ts:1092) | yes |
| ChatView: handleSubmit | `ChatView` (`src/components/ChatView.tsx:344`) | `INTEGRATED` | GET /api/chat/meta (server.ts:1092) | yes |
| ChatView: onChange | `ChatView` (`src/components/ChatView.tsx:346`) | `INTEGRATED` | GET /api/chat/meta (server.ts:1092) | yes |
| DocsView: regenerate | `DocsView` (`src/components/DocsView.tsx:70`) | `INTEGRATED` | GET /api/docs (server.ts:900) | yes |
| DocsView: onClick | `DocsView` (`src/components/DocsView.tsx:83`) | `INTEGRATED` | GET /api/docs (server.ts:900) | yes |
| ExecutablesView: handleRebuildCli | `ExecutablesView` (`src/components/ExecutablesView.tsx:101`) | `INTEGRATED` | POST /api/package/build (server.ts:969) | yes |
| ExecutablesView: handleBuildInstallers | `ExecutablesView` (`src/components/ExecutablesView.tsx:110`) | `INTEGRATED` | POST /api/package/build (server.ts:969) | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:171`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:182`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:207`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:281`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:297`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:314`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:334`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:405`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:425`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:444`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:464`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:499`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:532`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:540`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:564`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:579`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:586`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:612`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:619`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:103`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:120`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:139`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:156`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onChange | `OverviewView` (`src/components/OverviewView.tsx:212`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:224`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:241`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:299`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:306`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:354`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:390`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:425`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onClick | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:146`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onClick | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:155`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onClick | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:164`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onClick | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:173`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onChange | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:216`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onChange | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:232`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onChange | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:245`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onChange | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:259`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onClick | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:322`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:194`) | `INTEGRATED` | POST /api/scan-config (server.ts:439) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:210`) | `INTEGRATED` | POST /api/scan-config (server.ts:439) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:270`) | `INTEGRATED` | POST /api/scan-config (server.ts:439) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:279`) | `INTEGRATED` | POST /api/scan-config (server.ts:439) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:311`) | `INTEGRATED` | POST /api/scan-config (server.ts:439) | yes |
| ScanConfigView: saveCustomPreset | `ScanConfigView` (`src/components/ScanConfigView.tsx:318`) | `INTEGRATED` | POST /api/scan-config (server.ts:439) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:334`) | `INTEGRATED` | POST /api/scan-config (server.ts:439) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:360`) | `INTEGRATED` | POST /api/scan-config (server.ts:439) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:371`) | `INTEGRATED` | POST /api/scan-config (server.ts:439) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:399`) | `INTEGRATED` | POST /api/scan-config (server.ts:439) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:410`) | `INTEGRATED` | POST /api/scan-config (server.ts:439) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:443`) | `INTEGRATED` | POST /api/scan-config (server.ts:439) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:464`) | `INTEGRATED` | POST /api/scan-config (server.ts:439) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:484`) | `INTEGRATED` | POST /api/scan-config (server.ts:439) | yes |
| ScanConfigView: addExclusion | `ScanConfigView` (`src/components/ScanConfigView.tsx:491`) | `INTEGRATED` | POST /api/scan-config (server.ts:439) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:501`) | `INTEGRATED` | POST /api/scan-config (server.ts:439) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:536`) | `INTEGRATED` | POST /api/scan-config (server.ts:439) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:555`) | `INTEGRATED` | POST /api/scan-config (server.ts:439) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:563`) | `INTEGRATED` | POST /api/scan-config (server.ts:439) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:571`) | `INTEGRATED` | POST /api/scan-config (server.ts:439) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:579`) | `INTEGRATED` | POST /api/scan-config (server.ts:439) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:593`) | `INTEGRATED` | POST /api/scan-config (server.ts:439) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:607`) | `INTEGRATED` | POST /api/scan-config (server.ts:439) | yes |
| SecurityGateModal: onClose | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:123`) | `INTEGRATED` | POST /api/security/claim (server.ts:172) | yes |
| SecurityGateModal: onClick | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:197`) | `INTEGRATED` | POST /api/security/claim (server.ts:172) | yes |
| SecurityGateModal: handleClaim | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:208`) | `INTEGRATED` | POST /api/security/claim (server.ts:172) | yes |
| SecurityGateModal: onChange | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:219`) | `INTEGRATED` | POST /api/security/claim (server.ts:172) | yes |
| SecurityGateModal: onChange | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:226`) | `INTEGRATED` | POST /api/security/claim (server.ts:172) | yes |
| SecurityGateModal: onChange | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:234`) | `INTEGRATED` | POST /api/security/claim (server.ts:172) | yes |
| SecurityGateModal: handleUnlock | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:253`) | `INTEGRATED` | POST /api/security/claim (server.ts:172) | yes |
| SecurityGateModal: onChange | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:264`) | `INTEGRATED` | POST /api/security/claim (server.ts:172) | yes |
| SecurityGateModal: onChange | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:271`) | `INTEGRATED` | POST /api/security/claim (server.ts:172) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:347`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:354`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:399`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:408`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:419`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:426`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:435`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:464`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:476`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:488`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:503`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: handleFolderInputChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:538`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: handleFolderInputChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:546`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:553`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:561`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:579`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:592`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:599`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:639`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:652`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:666`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:673`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:680`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:700`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:719`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:726`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:743`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:767`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:792`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:799`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:807`) | `INTEGRATED` | GET /api/fs/drives (server.ts:397) | yes |
