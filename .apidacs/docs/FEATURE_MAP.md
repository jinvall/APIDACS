# Feature Architecture Map

Total tracked feature bindings: 109

| Feature | Component | Status | Backend Operation | Error Handling |
|---|---|---|---|---|
| App: onClick | `App` (`src/App.tsx:244`) | `INTEGRATED` | GET /api/overview (server.ts:101) | yes |
| App: onClick | `App` (`src/App.tsx:265`) | `INTEGRATED` | GET /api/overview (server.ts:101) | yes |
| App: onChange | `App` (`src/App.tsx:286`) | `INTEGRATED` | GET /api/overview (server.ts:101) | yes |
| App: onClick | `App` (`src/App.tsx:319`) | `INTEGRATED` | GET /api/overview (server.ts:101) | yes |
| App: onClick | `App` (`src/App.tsx:338`) | `INTEGRATED` | GET /api/overview (server.ts:101) | yes |
| AcceptanceView: runSuite | `AcceptanceView` (`src/components/AcceptanceView.tsx:31`) | `INTEGRATED` | POST /api/selftest (server.ts:847) | yes |
| ArchitectureView: onClick | `ArchitectureView` (`src/components/ArchitectureView.tsx:105`) | `INTEGRATED` | GET /api/variables (server.ts:648) | yes |
| ArchitectureView: onChange | `ArchitectureView` (`src/components/ArchitectureView.tsx:123`) | `INTEGRATED` | GET /api/variables (server.ts:648) | yes |
| ArchitectureView: onChange | `ArchitectureView` (`src/components/ArchitectureView.tsx:307`) | `INTEGRATED` | GET /api/variables (server.ts:648) | yes |
| ArchitectureView: runImpact | `ArchitectureView` (`src/components/ArchitectureView.tsx:314`) | `INTEGRATED` | GET /api/variables (server.ts:648) | yes |
| ChatView: onChange | `ChatView` (`src/components/ChatView.tsx:171`) | `INTEGRATED` | GET /api/chat/meta (server.ts:983) | yes |
| ChatView: onClick | `ChatView` (`src/components/ChatView.tsx:180`) | `INTEGRATED` | GET /api/chat/meta (server.ts:983) | yes |
| ChatView: onChange | `ChatView` (`src/components/ChatView.tsx:200`) | `INTEGRATED` | GET /api/chat/meta (server.ts:983) | yes |
| ChatView: onChange | `ChatView` (`src/components/ChatView.tsx:235`) | `INTEGRATED` | GET /api/chat/meta (server.ts:983) | yes |
| ChatView: onClick | `ChatView` (`src/components/ChatView.tsx:277`) | `INTEGRATED` | GET /api/chat/meta (server.ts:983) | yes |
| ChatView: handleSubmit | `ChatView` (`src/components/ChatView.tsx:344`) | `INTEGRATED` | GET /api/chat/meta (server.ts:983) | yes |
| ChatView: onChange | `ChatView` (`src/components/ChatView.tsx:346`) | `INTEGRATED` | GET /api/chat/meta (server.ts:983) | yes |
| DocsView: regenerate | `DocsView` (`src/components/DocsView.tsx:70`) | `INTEGRATED` | GET /api/docs (server.ts:791) | yes |
| DocsView: onClick | `DocsView` (`src/components/DocsView.tsx:83`) | `INTEGRATED` | GET /api/docs (server.ts:791) | yes |
| ExecutablesView: handleRebuildCli | `ExecutablesView` (`src/components/ExecutablesView.tsx:101`) | `INTEGRATED` | POST /api/package/build (server.ts:860) | yes |
| ExecutablesView: handleBuildInstallers | `ExecutablesView` (`src/components/ExecutablesView.tsx:110`) | `INTEGRATED` | POST /api/package/build (server.ts:860) | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:121`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:132`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:157`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:231`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:246`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:262`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:277`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:342`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:362`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:381`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:400`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:415`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:422`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:447`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:454`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:101`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:118`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:137`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:154`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onChange | `OverviewView` (`src/components/OverviewView.tsx:210`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:222`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:237`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:295`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:302`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:350`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:386`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:421`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onClick | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:146`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onClick | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:155`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onClick | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:164`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onClick | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:173`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onChange | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:216`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onChange | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:232`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onChange | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:245`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onChange | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:259`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onClick | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:322`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:194`) | `INTEGRATED` | POST /api/scan-config (server.ts:330) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:210`) | `INTEGRATED` | POST /api/scan-config (server.ts:330) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:270`) | `INTEGRATED` | POST /api/scan-config (server.ts:330) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:279`) | `INTEGRATED` | POST /api/scan-config (server.ts:330) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:311`) | `INTEGRATED` | POST /api/scan-config (server.ts:330) | yes |
| ScanConfigView: saveCustomPreset | `ScanConfigView` (`src/components/ScanConfigView.tsx:318`) | `INTEGRATED` | POST /api/scan-config (server.ts:330) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:334`) | `INTEGRATED` | POST /api/scan-config (server.ts:330) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:360`) | `INTEGRATED` | POST /api/scan-config (server.ts:330) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:371`) | `INTEGRATED` | POST /api/scan-config (server.ts:330) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:399`) | `INTEGRATED` | POST /api/scan-config (server.ts:330) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:410`) | `INTEGRATED` | POST /api/scan-config (server.ts:330) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:443`) | `INTEGRATED` | POST /api/scan-config (server.ts:330) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:464`) | `INTEGRATED` | POST /api/scan-config (server.ts:330) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:484`) | `INTEGRATED` | POST /api/scan-config (server.ts:330) | yes |
| ScanConfigView: addExclusion | `ScanConfigView` (`src/components/ScanConfigView.tsx:491`) | `INTEGRATED` | POST /api/scan-config (server.ts:330) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:501`) | `INTEGRATED` | POST /api/scan-config (server.ts:330) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:536`) | `INTEGRATED` | POST /api/scan-config (server.ts:330) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:555`) | `INTEGRATED` | POST /api/scan-config (server.ts:330) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:563`) | `INTEGRATED` | POST /api/scan-config (server.ts:330) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:571`) | `INTEGRATED` | POST /api/scan-config (server.ts:330) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:579`) | `INTEGRATED` | POST /api/scan-config (server.ts:330) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:593`) | `INTEGRATED` | POST /api/scan-config (server.ts:330) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:607`) | `INTEGRATED` | POST /api/scan-config (server.ts:330) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:324`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:331`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:376`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:385`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:394`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:417`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:429`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:441`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:456`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: handleFolderInputChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:491`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: handleFolderInputChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:499`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:506`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:514`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:532`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:545`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:552`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:592`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:605`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:619`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:626`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:633`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:653`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:672`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:679`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:696`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:720`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:745`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:752`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:760`) | `INTEGRATED` | GET /api/fs/drives (server.ts:288) | yes |
