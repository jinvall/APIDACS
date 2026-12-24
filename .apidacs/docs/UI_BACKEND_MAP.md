# UI Controls to Backend Operations Map

| Control | Event Handler | Controller/Hook | Endpoint | Backend Operation | Status |
|---|---|---|---|---|---|
| `<button onClick>@295` | `onClick` | `handleSelectInteractionMode` | `/api/security/status` | `GET /api/security/status (server.ts:164)` | `INTEGRATED` |
| `<button onClick>@317` | `onClick` | `openSecurityGate` | `/api/security/status` | `GET /api/security/status (server.ts:164)` | `INTEGRATED` |
| `<button onClick>@341` | `onClick` | `setSection` | `/api/security/status` | `GET /api/security/status (server.ts:164)` | `INTEGRATED` |
| `<select onChange>@362` | `onChange` | `handleSwitchWorkspace` | `/api/security/status` | `GET /api/security/status (server.ts:164)` | `INTEGRATED` |
| `<button onClick>@395` | `onClick` | `setTheme` | `/api/security/status` | `GET /api/security/status (server.ts:164)` | `INTEGRATED` |
| `<button onClick>@414` | `onClick` | `handleRunLiveScan` | `/api/security/status` | `GET /api/security/status (server.ts:164)` | `INTEGRATED` |
| `<button onClick>@31` | `runSuite` | `runSuite` | `/api/selftest` | `POST /api/selftest (server.ts:956)` | `INTEGRATED` |
| `<button onClick>@105` | `onClick` | `setSubTab` | `/api/variables` | `GET /api/variables (server.ts:757)` | `INTEGRATED` |
| `<input onChange>@123` | `onChange` | `setFilter` | `/api/variables` | `GET /api/variables (server.ts:757)` | `INTEGRATED` |
| `<input onChange>@307` | `onChange` | `setImpactTarget` | `/api/variables` | `GET /api/variables (server.ts:757)` | `INTEGRATED` |
| `<button onClick>@314` | `runImpact` | `runImpact` | `/api/variables` | `GET /api/variables (server.ts:757)` | `INTEGRATED` |
| `<input onChange>@171` | `onChange` | `setIncludeContext` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:1092)` | `INTEGRATED` |
| `<button onClick>@180` | `onClick` | `setMessages` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:1092)` | `INTEGRATED` |
| `<select onChange>@200` | `onChange` | `setSelectedRoleId` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:1092)` | `INTEGRATED` |
| `<select onChange>@235` | `onChange` | `setSelectedModel` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:1092)` | `INTEGRATED` |
| `<button onClick>@277` | `onClick` | `sendMessage` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:1092)` | `INTEGRATED` |
| `<form onSubmit>@344` | `handleSubmit` | `handleSubmit` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:1092)` | `INTEGRATED` |
| `<input onChange>@346` | `onChange` | `setInput` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:1092)` | `INTEGRATED` |
| `<button onClick>@70` | `regenerate` | `regenerate` | `/api/docs` | `GET /api/docs (server.ts:900)` | `INTEGRATED` |
| `<button onClick>@83` | `onClick` | `loadDoc` | `/api/docs` | `GET /api/docs (server.ts:900)` | `INTEGRATED` |
| `<button onClick>@101` | `handleRebuildCli` | `handleRebuildCli` | `/api/package/build` | `POST /api/package/build (server.ts:969)` | `INTEGRATED` |
| `<button onClick>@110` | `handleBuildInstallers` | `handleBuildInstallers` | `/api/package/build` | `POST /api/package/build (server.ts:969)` | `INTEGRATED` |
| `<input onChange>@171` | `onChange` | `setSearch` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@182` | `onClick` | `setStateFilter` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@207` | `onClick` | `setSelectedId` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@281` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@297` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@314` | `onClick` | `onRequestLevel3Unlock` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@334` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<select onChange>@405` | `onChange` | `setClassificationChoice` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<select onChange>@425` | `onChange` | `setDispositionChoice` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@444` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@464` | `onChange` | `setRationaleInput` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@499` | `onClick` | `onRequestLevel3Unlock` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@532` | `onChange` | `setConfirmChecked` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@540` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@564` | `onClick` | `setPendingConfirmation` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@579` | `onChange` | `setProposedChanges` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@586` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@612` | `onChange` | `setApproverName` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@619` | `onClick` | `onRequestLevel3Unlock` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@103` | `onClick` | `onNavigate` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@120` | `onClick` | `onNavigate` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@139` | `onClick` | `onRunLiveScan` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@156` | `onClick` | `onNavigate` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<select onChange>@212` | `onChange` | `onSwitchWorkspace` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@224` | `onClick` | `onNavigate` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@241` | `onClick` | `onModeChange` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@299` | `onClick` | `onNavigate` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@306` | `onClick` | `onNavigate` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@354` | `onClick` | `onNavigate` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@390` | `onClick` | `onNavigate` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@425` | `onClick` | `onNavigate` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@146` | `onClick` | `loadLogs` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@155` | `onClick` | `exportLogs` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@164` | `onClick` | `exportLogs` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@173` | `onClick` | `onRunLiveScan` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<select onChange>@216` | `onChange` | `setSelectedScanId` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<select onChange>@232` | `onChange` | `setPhaseFilter` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<select onChange>@245` | `onChange` | `setLevelFilter` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@259` | `onChange` | `setSearch` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@322` | `onClick` | `next.delete` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@194` | `onClick` | `next.delete` | `/api/scan-config` | `POST /api/scan-config (server.ts:439)` | `INTEGRATED` |
| `<button onClick>@210` | `onClick` | `togglePathIncluded` | `/api/scan-config` | `POST /api/scan-config (server.ts:439)` | `INTEGRATED` |
| `<button onClick>@270` | `onClick` | `saveConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:439)` | `INTEGRATED` |
| `<button onClick>@279` | `onClick` | `handleSaveAndScan` | `/api/scan-config` | `POST /api/scan-config (server.ts:439)` | `INTEGRATED` |
| `<input onChange>@311` | `onChange` | `setNewPresetName` | `/api/scan-config` | `POST /api/scan-config (server.ts:439)` | `INTEGRATED` |
| `<button onClick>@318` | `saveCustomPreset` | `saveCustomPreset` | `/api/scan-config` | `POST /api/scan-config (server.ts:439)` | `INTEGRATED` |
| `<button onClick>@334` | `onClick` | `applyBuiltInPreset` | `/api/scan-config` | `POST /api/scan-config (server.ts:439)` | `INTEGRATED` |
| `<button onClick>@360` | `onClick` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:439)` | `INTEGRATED` |
| `<button onClick>@371` | `onClick` | `saveConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:439)` | `INTEGRATED` |
| `<button onClick>@399` | `onClick` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:439)` | `INTEGRATED` |
| `<button onClick>@410` | `onClick` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:439)` | `INTEGRATED` |
| `<button onClick>@443` | `onClick` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:439)` | `INTEGRATED` |
| `<button onClick>@464` | `onClick` | `toggleExtension` | `/api/scan-config` | `POST /api/scan-config (server.ts:439)` | `INTEGRATED` |
| `<input onChange>@484` | `onChange` | `setNewExclusion` | `/api/scan-config` | `POST /api/scan-config (server.ts:439)` | `INTEGRATED` |
| `<button onClick>@491` | `addExclusion` | `addExclusion` | `/api/scan-config` | `POST /api/scan-config (server.ts:439)` | `INTEGRATED` |
| `<button onClick>@501` | `onClick` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:439)` | `INTEGRATED` |
| `<input onChange>@536` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:439)` | `INTEGRATED` |
| `<input onChange>@555` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:439)` | `INTEGRATED` |
| `<input onChange>@563` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:439)` | `INTEGRATED` |
| `<input onChange>@571` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:439)` | `INTEGRATED` |
| `<input onChange>@579` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:439)` | `INTEGRATED` |
| `<select onChange>@593` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:439)` | `INTEGRATED` |
| `<input onChange>@607` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:439)` | `INTEGRATED` |
| `<button onClick>@123` | `onClose` | `onClose` | `/api/security/claim` | `POST /api/security/claim (server.ts:172)` | `INTEGRATED` |
| `<button onClick>@197` | `onClick` | `handleLockNow` | `/api/security/claim` | `POST /api/security/claim (server.ts:172)` | `INTEGRATED` |
| `<form onSubmit>@208` | `handleClaim` | `handleClaim` | `/api/security/claim` | `POST /api/security/claim (server.ts:172)` | `INTEGRATED` |
| `<input onChange>@219` | `onChange` | `setOperatorName` | `/api/security/claim` | `POST /api/security/claim (server.ts:172)` | `INTEGRATED` |
| `<input onChange>@226` | `onChange` | `setPasscode` | `/api/security/claim` | `POST /api/security/claim (server.ts:172)` | `INTEGRATED` |
| `<input onChange>@234` | `onChange` | `setConfirmPasscode` | `/api/security/claim` | `POST /api/security/claim (server.ts:172)` | `INTEGRATED` |
| `<form onSubmit>@253` | `handleUnlock` | `handleUnlock` | `/api/security/claim` | `POST /api/security/claim (server.ts:172)` | `INTEGRATED` |
| `<input onChange>@264` | `onChange` | `setOperatorName` | `/api/security/claim` | `POST /api/security/claim (server.ts:172)` | `INTEGRATED` |
| `<input onChange>@271` | `onChange` | `setPasscode` | `/api/security/claim` | `POST /api/security/claim (server.ts:172)` | `INTEGRATED` |
| `<button onClick>@347` | `onClick` | `onNavigate` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<button onClick>@354` | `onClick` | `onNavigate` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<button onClick>@399` | `onClick` | `onNavigate` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<button onClick>@408` | `onClick` | `handleSwitchWorkspace` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<button onClick>@419` | `onClick` | `handleDeleteWorkspace` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<button onClick>@426` | `onClick` | `setPendingDeleteId` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<button onClick>@435` | `onClick` | `onRequestLevel3Unlock` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<button onClick>@464` | `onClick` | `setImportTab` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<button onClick>@476` | `onClick` | `setImportTab` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<button onClick>@488` | `onClick` | `setImportTab` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<input onChange>@503` | `onChange` | `setAutoScanOnImport` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<input onChange>@538` | `handleFolderInputChange` | `handleFolderInputChange` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<input onChange>@546` | `handleFolderInputChange` | `handleFolderInputChange` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<button onClick>@553` | `onClick` | `onClick` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<button onClick>@561` | `onClick` | `onClick` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<input onChange>@579` | `onChange` | `setUploadName` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<button onClick>@592` | `onClick` | `setPendingFiles` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<button onClick>@599` | `onClick` | `handleImportUploadedFiles` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<button onClick>@639` | `onClick` | `loadDirectory` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<button onClick>@652` | `onClick` | `handleImportHostPath` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<input onChange>@666` | `onChange` | `setManualPath` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<button onClick>@673` | `onClick` | `loadDirectory` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<button onClick>@680` | `onClick` | `handleImportHostPath` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<button onClick>@700` | `onClick` | `loadDirectory` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<button onClick>@719` | `onClick` | `handleImportHostPath` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<button onClick>@726` | `onClick` | `handleImportHostPath` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<button onClick>@743` | `onClick` | `loadDirectory` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<button onClick>@767` | `onClick` | `handleImportHostPath` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<input onChange>@792` | `onChange` | `setGitUrl` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<input onChange>@799` | `onChange` | `setGitName` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
| `<button onClick>@807` | `onClick` | `handleImportGitRepo` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:397)` | `INTEGRATED` |
