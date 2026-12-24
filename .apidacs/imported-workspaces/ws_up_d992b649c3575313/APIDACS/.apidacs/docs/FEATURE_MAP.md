# Feature Architecture Map

Total tracked feature bindings: 39

| Feature | Component | Status | Backend Operation | Error Handling |
|---|---|---|---|---|
| App: onClick | `App` (`src/App.tsx:133`) | `INTEGRATED` | GET /api/overview (server.ts:143) | yes |
| App: onClick | `App` (`src/App.tsx:176`) | `INTEGRATED` | GET /api/overview (server.ts:143) | yes |
| App: handleRunScan | `App` (`src/App.tsx:195`) | `INTEGRATED` | GET /api/overview (server.ts:143) | yes |
| AcceptanceView: runSuite | `AcceptanceView` (`src/components/AcceptanceView.tsx:31`) | `INTEGRATED` | POST /api/selftest (server.ts:611) | yes |
| ArchitectureView: onClick | `ArchitectureView` (`src/components/ArchitectureView.tsx:105`) | `INTEGRATED` | GET /api/variables (server.ts:412) | yes |
| ArchitectureView: onChange | `ArchitectureView` (`src/components/ArchitectureView.tsx:123`) | `INTEGRATED` | GET /api/variables (server.ts:412) | yes |
| ArchitectureView: onChange | `ArchitectureView` (`src/components/ArchitectureView.tsx:307`) | `INTEGRATED` | GET /api/variables (server.ts:412) | yes |
| ArchitectureView: runImpact | `ArchitectureView` (`src/components/ArchitectureView.tsx:314`) | `INTEGRATED` | GET /api/variables (server.ts:412) | yes |
| ChatView: onChange | `ChatView` (`src/components/ChatView.tsx:163`) | `INTEGRATED` | GET /api/chat/meta (server.ts:747) | yes |
| ChatView: onClick | `ChatView` (`src/components/ChatView.tsx:172`) | `INTEGRATED` | GET /api/chat/meta (server.ts:747) | yes |
| ChatView: onChange | `ChatView` (`src/components/ChatView.tsx:192`) | `INTEGRATED` | GET /api/chat/meta (server.ts:747) | yes |
| ChatView: onChange | `ChatView` (`src/components/ChatView.tsx:227`) | `INTEGRATED` | GET /api/chat/meta (server.ts:747) | yes |
| ChatView: onClick | `ChatView` (`src/components/ChatView.tsx:269`) | `INTEGRATED` | GET /api/chat/meta (server.ts:747) | yes |
| ChatView: handleSubmit | `ChatView` (`src/components/ChatView.tsx:336`) | `INTEGRATED` | GET /api/chat/meta (server.ts:747) | yes |
| ChatView: onChange | `ChatView` (`src/components/ChatView.tsx:338`) | `INTEGRATED` | GET /api/chat/meta (server.ts:747) | yes |
| DocsView: regenerate | `DocsView` (`src/components/DocsView.tsx:70`) | `INTEGRATED` | GET /api/docs (server.ts:555) | yes |
| DocsView: onClick | `DocsView` (`src/components/DocsView.tsx:83`) | `INTEGRATED` | GET /api/docs (server.ts:555) | yes |
| ExecutablesView: handleRebuildCli | `ExecutablesView` (`src/components/ExecutablesView.tsx:101`) | `INTEGRATED` | POST /api/package/build (server.ts:624) | yes |
| ExecutablesView: handleBuildInstallers | `ExecutablesView` (`src/components/ExecutablesView.tsx:110`) | `INTEGRATED` | POST /api/package/build (server.ts:624) | yes |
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
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:86`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:97`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:115`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:176`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:212`) | `PARTIALLY_IMPLEMENTED` | none | yes |
