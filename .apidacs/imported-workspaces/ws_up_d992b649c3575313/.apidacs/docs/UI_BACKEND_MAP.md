# UI Controls to Backend Operations Map

| Control | Event Handler | Controller/Hook | Endpoint | Backend Operation | Status |
|---|---|---|---|---|---|
| `<button onClick>@133` | `onClick` | `setSection` | `/api/overview` | `GET /api/overview (APIDACS/server.ts:143)` | `INTEGRATED` |
| `<button onClick>@176` | `onClick` | `setTheme` | `/api/overview` | `GET /api/overview (APIDACS/server.ts:143)` | `INTEGRATED` |
| `<button onClick>@195` | `handleRunScan` | `handleRunScan` | `/api/overview` | `GET /api/overview (APIDACS/server.ts:143)` | `INTEGRATED` |
| `<button onClick>@31` | `runSuite` | `runSuite` | `/api/selftest` | `POST /api/selftest (APIDACS/server.ts:611)` | `INTEGRATED` |
| `<button onClick>@105` | `onClick` | `setSubTab` | `/api/variables` | `GET /api/variables (APIDACS/server.ts:412)` | `INTEGRATED` |
| `<input onChange>@123` | `onChange` | `setFilter` | `/api/variables` | `GET /api/variables (APIDACS/server.ts:412)` | `INTEGRATED` |
| `<input onChange>@307` | `onChange` | `setImpactTarget` | `/api/variables` | `GET /api/variables (APIDACS/server.ts:412)` | `INTEGRATED` |
| `<button onClick>@314` | `runImpact` | `runImpact` | `/api/variables` | `GET /api/variables (APIDACS/server.ts:412)` | `INTEGRATED` |
| `<input onChange>@163` | `onChange` | `setIncludeContext` | `/api/chat/meta` | `GET /api/chat/meta (APIDACS/server.ts:747)` | `INTEGRATED` |
| `<button onClick>@172` | `onClick` | `setMessages` | `/api/chat/meta` | `GET /api/chat/meta (APIDACS/server.ts:747)` | `INTEGRATED` |
| `<select onChange>@192` | `onChange` | `setSelectedRoleId` | `/api/chat/meta` | `GET /api/chat/meta (APIDACS/server.ts:747)` | `INTEGRATED` |
| `<select onChange>@227` | `onChange` | `setSelectedModel` | `/api/chat/meta` | `GET /api/chat/meta (APIDACS/server.ts:747)` | `INTEGRATED` |
| `<button onClick>@269` | `onClick` | `sendMessage` | `/api/chat/meta` | `GET /api/chat/meta (APIDACS/server.ts:747)` | `INTEGRATED` |
| `<form onSubmit>@336` | `handleSubmit` | `handleSubmit` | `/api/chat/meta` | `GET /api/chat/meta (APIDACS/server.ts:747)` | `INTEGRATED` |
| `<input onChange>@338` | `onChange` | `setInput` | `/api/chat/meta` | `GET /api/chat/meta (APIDACS/server.ts:747)` | `INTEGRATED` |
| `<button onClick>@70` | `regenerate` | `regenerate` | `/api/docs` | `GET /api/docs (APIDACS/server.ts:555)` | `INTEGRATED` |
| `<button onClick>@83` | `onClick` | `loadDoc` | `/api/docs` | `GET /api/docs (APIDACS/server.ts:555)` | `INTEGRATED` |
| `<button onClick>@101` | `handleRebuildCli` | `handleRebuildCli` | `/api/package/build` | `POST /api/package/build (APIDACS/server.ts:624)` | `INTEGRATED` |
| `<button onClick>@110` | `handleBuildInstallers` | `handleBuildInstallers` | `/api/package/build` | `POST /api/package/build (APIDACS/server.ts:624)` | `INTEGRATED` |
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
| `<button onClick>@86` | `onClick` | `onSwitchWorkspace` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@97` | `onClick` | `onSwitchWorkspace` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@115` | `onClick` | `onModeChange` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@176` | `onClick` | `onNavigate` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@212` | `onClick` | `onNavigate` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
