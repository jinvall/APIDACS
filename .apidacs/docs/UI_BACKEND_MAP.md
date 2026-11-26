# UI Controls to Backend Operations Map

| Control | Event Handler | Controller/Hook | Endpoint | Backend Operation | Status |
|---|---|---|---|---|---|
| `<button onClick>@244` | `onClick` | `handleSelectInteractionMode` | `/api/overview` | `GET /api/overview (server.ts:101)` | `INTEGRATED` |
| `<button onClick>@265` | `onClick` | `setSection` | `/api/overview` | `GET /api/overview (server.ts:101)` | `INTEGRATED` |
| `<select onChange>@286` | `onChange` | `handleSwitchWorkspace` | `/api/overview` | `GET /api/overview (server.ts:101)` | `INTEGRATED` |
| `<button onClick>@319` | `onClick` | `setTheme` | `/api/overview` | `GET /api/overview (server.ts:101)` | `INTEGRATED` |
| `<button onClick>@338` | `onClick` | `handleRunLiveScan` | `/api/overview` | `GET /api/overview (server.ts:101)` | `INTEGRATED` |
| `<button onClick>@31` | `runSuite` | `runSuite` | `/api/selftest` | `POST /api/selftest (server.ts:847)` | `INTEGRATED` |
| `<button onClick>@105` | `onClick` | `setSubTab` | `/api/variables` | `GET /api/variables (server.ts:648)` | `INTEGRATED` |
| `<input onChange>@123` | `onChange` | `setFilter` | `/api/variables` | `GET /api/variables (server.ts:648)` | `INTEGRATED` |
| `<input onChange>@307` | `onChange` | `setImpactTarget` | `/api/variables` | `GET /api/variables (server.ts:648)` | `INTEGRATED` |
| `<button onClick>@314` | `runImpact` | `runImpact` | `/api/variables` | `GET /api/variables (server.ts:648)` | `INTEGRATED` |
| `<input onChange>@171` | `onChange` | `setIncludeContext` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:983)` | `INTEGRATED` |
| `<button onClick>@180` | `onClick` | `setMessages` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:983)` | `INTEGRATED` |
| `<select onChange>@200` | `onChange` | `setSelectedRoleId` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:983)` | `INTEGRATED` |
| `<select onChange>@235` | `onChange` | `setSelectedModel` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:983)` | `INTEGRATED` |
| `<button onClick>@277` | `onClick` | `sendMessage` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:983)` | `INTEGRATED` |
| `<form onSubmit>@344` | `handleSubmit` | `handleSubmit` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:983)` | `INTEGRATED` |
| `<input onChange>@346` | `onChange` | `setInput` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:983)` | `INTEGRATED` |
| `<button onClick>@70` | `regenerate` | `regenerate` | `/api/docs` | `GET /api/docs (server.ts:791)` | `INTEGRATED` |
| `<button onClick>@83` | `onClick` | `loadDoc` | `/api/docs` | `GET /api/docs (server.ts:791)` | `INTEGRATED` |
| `<button onClick>@101` | `handleRebuildCli` | `handleRebuildCli` | `/api/package/build` | `POST /api/package/build (server.ts:860)` | `INTEGRATED` |
| `<button onClick>@110` | `handleBuildInstallers` | `handleBuildInstallers` | `/api/package/build` | `POST /api/package/build (server.ts:860)` | `INTEGRATED` |
| `<input onChange>@121` | `onChange` | `setSearch` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@132` | `onClick` | `setStateFilter` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@157` | `onClick` | `setSelectedId` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@231` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@246` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@262` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@277` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<select onChange>@342` | `onChange` | `setClassificationChoice` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<select onChange>@362` | `onChange` | `setDispositionChoice` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@381` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@400` | `onChange` | `setRationaleInput` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@415` | `onChange` | `setProposedChanges` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@422` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@447` | `onChange` | `setApproverName` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@454` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@101` | `onClick` | `onNavigate` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@118` | `onClick` | `onNavigate` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@137` | `onClick` | `onRunLiveScan` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@154` | `onClick` | `onNavigate` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<select onChange>@210` | `onChange` | `onSwitchWorkspace` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@222` | `onClick` | `onNavigate` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@237` | `onClick` | `onModeChange` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@295` | `onClick` | `onNavigate` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@302` | `onClick` | `onNavigate` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@350` | `onClick` | `onNavigate` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@386` | `onClick` | `onNavigate` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@421` | `onClick` | `onNavigate` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@146` | `onClick` | `loadLogs` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@155` | `onClick` | `exportLogs` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@164` | `onClick` | `exportLogs` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@173` | `onClick` | `onRunLiveScan` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<select onChange>@216` | `onChange` | `setSelectedScanId` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<select onChange>@232` | `onChange` | `setPhaseFilter` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<select onChange>@245` | `onChange` | `setLevelFilter` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@259` | `onChange` | `setSearch` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@322` | `onClick` | `next.delete` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@194` | `onClick` | `next.delete` | `/api/scan-config` | `POST /api/scan-config (server.ts:330)` | `INTEGRATED` |
| `<button onClick>@210` | `onClick` | `togglePathIncluded` | `/api/scan-config` | `POST /api/scan-config (server.ts:330)` | `INTEGRATED` |
| `<button onClick>@270` | `onClick` | `saveConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:330)` | `INTEGRATED` |
| `<button onClick>@279` | `onClick` | `handleSaveAndScan` | `/api/scan-config` | `POST /api/scan-config (server.ts:330)` | `INTEGRATED` |
| `<input onChange>@311` | `onChange` | `setNewPresetName` | `/api/scan-config` | `POST /api/scan-config (server.ts:330)` | `INTEGRATED` |
| `<button onClick>@318` | `saveCustomPreset` | `saveCustomPreset` | `/api/scan-config` | `POST /api/scan-config (server.ts:330)` | `INTEGRATED` |
| `<button onClick>@334` | `onClick` | `applyBuiltInPreset` | `/api/scan-config` | `POST /api/scan-config (server.ts:330)` | `INTEGRATED` |
| `<button onClick>@360` | `onClick` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:330)` | `INTEGRATED` |
| `<button onClick>@371` | `onClick` | `saveConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:330)` | `INTEGRATED` |
| `<button onClick>@399` | `onClick` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:330)` | `INTEGRATED` |
| `<button onClick>@410` | `onClick` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:330)` | `INTEGRATED` |
| `<button onClick>@443` | `onClick` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:330)` | `INTEGRATED` |
| `<button onClick>@464` | `onClick` | `toggleExtension` | `/api/scan-config` | `POST /api/scan-config (server.ts:330)` | `INTEGRATED` |
| `<input onChange>@484` | `onChange` | `setNewExclusion` | `/api/scan-config` | `POST /api/scan-config (server.ts:330)` | `INTEGRATED` |
| `<button onClick>@491` | `addExclusion` | `addExclusion` | `/api/scan-config` | `POST /api/scan-config (server.ts:330)` | `INTEGRATED` |
| `<button onClick>@501` | `onClick` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:330)` | `INTEGRATED` |
| `<input onChange>@536` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:330)` | `INTEGRATED` |
| `<input onChange>@555` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:330)` | `INTEGRATED` |
| `<input onChange>@563` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:330)` | `INTEGRATED` |
| `<input onChange>@571` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:330)` | `INTEGRATED` |
| `<input onChange>@579` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:330)` | `INTEGRATED` |
| `<select onChange>@593` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:330)` | `INTEGRATED` |
| `<input onChange>@607` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:330)` | `INTEGRATED` |
| `<button onClick>@324` | `onClick` | `onNavigate` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<button onClick>@331` | `onClick` | `onNavigate` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<button onClick>@376` | `onClick` | `onNavigate` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<button onClick>@385` | `onClick` | `handleSwitchWorkspace` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<button onClick>@394` | `onClick` | `handleDeleteWorkspace` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<button onClick>@417` | `onClick` | `setImportTab` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<button onClick>@429` | `onClick` | `setImportTab` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<button onClick>@441` | `onClick` | `setImportTab` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<input onChange>@456` | `onChange` | `setAutoScanOnImport` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<input onChange>@491` | `handleFolderInputChange` | `handleFolderInputChange` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<input onChange>@499` | `handleFolderInputChange` | `handleFolderInputChange` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<button onClick>@506` | `onClick` | `onClick` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<button onClick>@514` | `onClick` | `onClick` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<input onChange>@532` | `onChange` | `setUploadName` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<button onClick>@545` | `onClick` | `setPendingFiles` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<button onClick>@552` | `onClick` | `handleImportUploadedFiles` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<button onClick>@592` | `onClick` | `loadDirectory` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<button onClick>@605` | `onClick` | `handleImportHostPath` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<input onChange>@619` | `onChange` | `setManualPath` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<button onClick>@626` | `onClick` | `loadDirectory` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<button onClick>@633` | `onClick` | `handleImportHostPath` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<button onClick>@653` | `onClick` | `loadDirectory` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<button onClick>@672` | `onClick` | `handleImportHostPath` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<button onClick>@679` | `onClick` | `handleImportHostPath` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<button onClick>@696` | `onClick` | `loadDirectory` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<button onClick>@720` | `onClick` | `handleImportHostPath` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<input onChange>@745` | `onChange` | `setGitUrl` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<input onChange>@752` | `onChange` | `setGitName` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
| `<button onClick>@760` | `onClick` | `handleImportGitRepo` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:288)` | `INTEGRATED` |
