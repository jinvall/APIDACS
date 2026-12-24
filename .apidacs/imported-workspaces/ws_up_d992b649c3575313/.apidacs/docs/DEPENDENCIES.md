# Module, File, and Element Dependencies

Total edges: 1776

| Type | Source | Target | Location | Confidence |
|---|---|---|---|---|
| `DATA_FLOW` | `__dirname (APIDACS/scripts/build-cli.mjs)` | `path.resolve` | `APIDACS/scripts/build-cli.mjs:6` | `CONFIRMED` |
| `DATA_FLOW` | `rootDir (APIDACS/scripts/build-cli.mjs)` | `path.join` | `APIDACS/scripts/build-cli.mjs:7` | `CONFIRMED` |
| `DATA_FLOW` | `outDir (APIDACS/scripts/build-cli.mjs)` | `fs.mkdirSync` | `APIDACS/scripts/build-cli.mjs:8` | `CONFIRMED` |
| `DATA_FLOW` | `outDir (APIDACS/scripts/build-cli.mjs)` | `path.join` | `APIDACS/scripts/build-cli.mjs:8` | `CONFIRMED` |
| `DATA_FLOW` | `outfile (APIDACS/scripts/build-cli.mjs)` | `fs.chmodSync` | `APIDACS/scripts/build-cli.mjs:11` | `CONFIRMED` |
| `DATA_FLOW` | `__dirname (APIDACS/scripts/build-installers.mjs)` | `path.resolve` | `APIDACS/scripts/build-installers.mjs:7` | `CONFIRMED` |
| `DATA_FLOW` | `rootDir (APIDACS/scripts/build-installers.mjs)` | `path.join` | `APIDACS/scripts/build-installers.mjs:8` | `CONFIRMED` |
| `DATA_FLOW` | `outDir (APIDACS/scripts/build-installers.mjs)` | `fs.mkdirSync` | `APIDACS/scripts/build-installers.mjs:9` | `CONFIRMED` |
| `DATA_FLOW` | `outDir (APIDACS/scripts/build-installers.mjs)` | `path.join` | `APIDACS/scripts/build-installers.mjs:9` | `CONFIRMED` |
| `DATA_FLOW` | `cliBundle (APIDACS/scripts/build-installers.mjs)` | `fs.existsSync` | `APIDACS/scripts/build-installers.mjs:12` | `CONFIRMED` |
| `DATA_FLOW` | `optionalIcon (APIDACS/scripts/build-installers.mjs)` | `path.join` | `APIDACS/scripts/build-installers.mjs:78` | `CONFIRMED` |
| `DATA_FLOW` | `optionalIcon (APIDACS/scripts/build-installers.mjs)` | `includePaths.push` | `APIDACS/scripts/build-installers.mjs:78` | `CONFIRMED` |
| `DATA_FLOW` | `rel (APIDACS/scripts/build-installers.mjs)` | `path.join` | `APIDACS/scripts/build-installers.mjs:84` | `CONFIRMED` |
| `DATA_FLOW` | `full (APIDACS/scripts/build-installers.mjs)` | `fs.existsSync` | `APIDACS/scripts/build-installers.mjs:85` | `CONFIRMED` |
| `DATA_FLOW` | `full (APIDACS/scripts/build-installers.mjs)` | `fs.readFileSync` | `APIDACS/scripts/build-installers.mjs:85` | `CONFIRMED` |
| `DATA_FLOW` | `zipOut (APIDACS/scripts/build-installers.mjs)` | `fs.writeFileSync` | `APIDACS/scripts/build-installers.mjs:123` | `CONFIRMED` |
| `DATA_FLOW` | `buf (APIDACS/scripts/build-installers.mjs)` | `fs.writeFileSync` | `APIDACS/scripts/build-installers.mjs:124` | `CONFIRMED` |
| `DATA_FLOW` | `__dirname (APIDACS/scripts/build-release.mjs)` | `path.resolve` | `APIDACS/scripts/build-release.mjs:8` | `CONFIRMED` |
| `DATA_FLOW` | `rootDir (APIDACS/scripts/build-release.mjs)` | `path.join` | `APIDACS/scripts/build-release.mjs:9` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (APIDACS/scripts/build-release.mjs)` | `fs.rmSync` | `APIDACS/scripts/build-release.mjs:10` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (APIDACS/scripts/build-release.mjs)` | `fs.mkdirSync` | `APIDACS/scripts/build-release.mjs:10` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (APIDACS/scripts/build-release.mjs)` | `path.join` | `APIDACS/scripts/build-release.mjs:10` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (APIDACS/scripts/build-release.mjs)` | `fs.readdirSync` | `APIDACS/scripts/build-release.mjs:10` | `CONFIRMED` |
| `DATA_FLOW` | `cliBundle (APIDACS/scripts/build-release.mjs)` | `fs.existsSync` | `APIDACS/scripts/build-release.mjs:11` | `CONFIRMED` |
| `DATA_FLOW` | `cfgPath (APIDACS/scripts/build-release.mjs)` | `fs.existsSync` | `APIDACS/scripts/build-release.mjs:14` | `CONFIRMED` |
| `DATA_FLOW` | `cfgPath (APIDACS/scripts/build-release.mjs)` | `fs.readFileSync` | `APIDACS/scripts/build-release.mjs:14` | `CONFIRMED` |
| `DATA_FLOW` | `tmp (APIDACS/scripts/build-release.mjs)` | `fs.writeFileSync` | `APIDACS/scripts/build-release.mjs:38` | `CONFIRMED` |
| `DATA_FLOW` | `tmp (APIDACS/scripts/build-release.mjs)` | `fs.renameSync` | `APIDACS/scripts/build-release.mjs:38` | `CONFIRMED` |
| `DATA_FLOW` | `releaseReadme (APIDACS/scripts/build-release.mjs)` | `fs.writeFileSync` | `APIDACS/scripts/build-release.mjs:81` | `CONFIRMED` |
| `DATA_FLOW` | `buf (APIDACS/scripts/build-release.mjs)` | `writeAtomic` | `APIDACS/scripts/build-release.mjs:122` | `CONFIRMED` |
| `DATA_FLOW` | `installerDir (APIDACS/scripts/build-release.mjs)` | `fs.existsSync` | `APIDACS/scripts/build-release.mjs:127` | `CONFIRMED` |
| `DATA_FLOW` | `installerDir (APIDACS/scripts/build-release.mjs)` | `fs.readdirSync` | `APIDACS/scripts/build-release.mjs:127` | `CONFIRMED` |
| `DATA_FLOW` | `installerDir (APIDACS/scripts/build-release.mjs)` | `path.join` | `APIDACS/scripts/build-release.mjs:127` | `CONFIRMED` |
| `DATA_FLOW` | `entry (APIDACS/scripts/build-release.mjs)` | `path.join` | `APIDACS/scripts/build-release.mjs:129` | `CONFIRMED` |
| `DATA_FLOW` | `targetName (APIDACS/scripts/build-release.mjs)` | `path.join` | `APIDACS/scripts/build-release.mjs:131` | `CONFIRMED` |
| `DATA_FLOW` | `linuxFiles (APIDACS/scripts/build-release.mjs)` | `addOptionalIcons` | `APIDACS/scripts/build-release.mjs:140` | `CONFIRMED` |
| `DATA_FLOW` | `stageParent (APIDACS/scripts/build-release.mjs)` | `path.join` | `APIDACS/scripts/build-release.mjs:156` | `CONFIRMED` |
| `DATA_FLOW` | `stageParent (APIDACS/scripts/build-release.mjs)` | `fs.rmSync` | `APIDACS/scripts/build-release.mjs:156` | `CONFIRMED` |
| `DATA_FLOW` | `pkgRoot (APIDACS/scripts/build-release.mjs)` | `fs.mkdirSync` | `APIDACS/scripts/build-release.mjs:157` | `CONFIRMED` |
| `DATA_FLOW` | `pkgRoot (APIDACS/scripts/build-release.mjs)` | `path.join` | `APIDACS/scripts/build-release.mjs:157` | `CONFIRMED` |
| `DATA_FLOW` | `rel (APIDACS/scripts/build-release.mjs)` | `path.join` | `APIDACS/scripts/build-release.mjs:160` | `CONFIRMED` |
| `DATA_FLOW` | `rel (APIDACS/scripts/build-release.mjs)` | `list.push` | `APIDACS/scripts/build-release.mjs:160` | `CONFIRMED` |
| `DATA_FLOW` | `src (APIDACS/scripts/build-release.mjs)` | `fs.existsSync` | `APIDACS/scripts/build-release.mjs:161` | `CONFIRMED` |
| `DATA_FLOW` | `src (APIDACS/scripts/build-release.mjs)` | `fs.copyFileSync` | `APIDACS/scripts/build-release.mjs:161` | `CONFIRMED` |
| `DATA_FLOW` | `dest (APIDACS/scripts/build-release.mjs)` | `path.dirname` | `APIDACS/scripts/build-release.mjs:163` | `CONFIRMED` |
| `DATA_FLOW` | `dest (APIDACS/scripts/build-release.mjs)` | `fs.copyFileSync` | `APIDACS/scripts/build-release.mjs:163` | `CONFIRMED` |
| `DATA_FLOW` | `dest (APIDACS/scripts/build-release.mjs)` | `fs.chmodSync` | `APIDACS/scripts/build-release.mjs:163` | `CONFIRMED` |
| `DATA_FLOW` | `tarOut (APIDACS/scripts/build-release.mjs)` | `fs.renameSync` | `APIDACS/scripts/build-release.mjs:171` | `CONFIRMED` |
| `DATA_FLOW` | `tarTmp (APIDACS/scripts/build-release.mjs)` | `fs.renameSync` | `APIDACS/scripts/build-release.mjs:172` | `CONFIRMED` |
| `DATA_FLOW` | `winFiles (APIDACS/scripts/build-release.mjs)` | `addOptionalIcons` | `APIDACS/scripts/build-release.mjs:184` | `CONFIRMED` |
| `DATA_FLOW` | `winFiles (APIDACS/scripts/build-release.mjs)` | `buildZipArchive` | `APIDACS/scripts/build-release.mjs:184` | `CONFIRMED` |
| `DATA_FLOW` | `macFiles (APIDACS/scripts/build-release.mjs)` | `addOptionalIcons` | `APIDACS/scripts/build-release.mjs:208` | `CONFIRMED` |
| `DATA_FLOW` | `macFiles (APIDACS/scripts/build-release.mjs)` | `buildZipArchive` | `APIDACS/scripts/build-release.mjs:208` | `CONFIRMED` |
| `DATA_FLOW` | `macBin (APIDACS/scripts/build-release.mjs)` | `path.join` | `APIDACS/scripts/build-release.mjs:215` | `CONFIRMED` |
| `DATA_FLOW` | `macBin (APIDACS/scripts/build-release.mjs)` | `macFiles.push` | `APIDACS/scripts/build-release.mjs:215` | `CONFIRMED` |
| `DATA_FLOW` | `universalFiles (APIDACS/scripts/build-release.mjs)` | `buildZipArchive` | `APIDACS/scripts/build-release.mjs:229` | `CONFIRMED` |
| `DATA_FLOW` | `full (APIDACS/scripts/build-release.mjs)` | `fs.existsSync` | `APIDACS/scripts/build-release.mjs:246` | `CONFIRMED` |
| `DATA_FLOW` | `full (APIDACS/scripts/build-release.mjs)` | `fs.readFileSync` | `APIDACS/scripts/build-release.mjs:246` | `CONFIRMED` |
| `DATA_FLOW` | `full (APIDACS/scripts/build-release.mjs)` | `sha256File` | `APIDACS/scripts/build-release.mjs:246` | `CONFIRMED` |
| `DATA_FLOW` | `full (APIDACS/scripts/build-release.mjs)` | `fs.statSync` | `APIDACS/scripts/build-release.mjs:246` | `CONFIRMED` |
| `DATA_FLOW` | `fname (APIDACS/scripts/build-release.mjs)` | `path.join` | `APIDACS/scripts/build-release.mjs:281` | `CONFIRMED` |
| `DATA_FLOW` | `__dirname (APIDACS/scripts/build-sea.mjs)` | `path.resolve` | `APIDACS/scripts/build-sea.mjs:6` | `CONFIRMED` |
| `DATA_FLOW` | `rootDir (APIDACS/scripts/build-sea.mjs)` | `path.join` | `APIDACS/scripts/build-sea.mjs:7` | `CONFIRMED` |
| `DATA_FLOW` | `distCli (APIDACS/scripts/build-sea.mjs)` | `fs.existsSync` | `APIDACS/scripts/build-sea.mjs:8` | `CONFIRMED` |
| `DATA_FLOW` | `distExecDir (APIDACS/scripts/build-sea.mjs)` | `fs.mkdirSync` | `APIDACS/scripts/build-sea.mjs:9` | `CONFIRMED` |
| `DATA_FLOW` | `distExecDir (APIDACS/scripts/build-sea.mjs)` | `path.join` | `APIDACS/scripts/build-sea.mjs:9` | `CONFIRMED` |
| `DATA_FLOW` | `targetName (APIDACS/scripts/build-sea.mjs)` | `path.join` | `APIDACS/scripts/build-sea.mjs:32` | `CONFIRMED` |
| `DATA_FLOW` | `targetBin (APIDACS/scripts/build-sea.mjs)` | `fs.copyFileSync` | `APIDACS/scripts/build-sea.mjs:39` | `CONFIRMED` |
| `DATA_FLOW` | `targetBin (APIDACS/scripts/build-sea.mjs)` | `fs.chmodSync` | `APIDACS/scripts/build-sea.mjs:39` | `CONFIRMED` |
| `DATA_FLOW` | `localPostject (APIDACS/scripts/build-sea.mjs)` | `fs.existsSync` | `APIDACS/scripts/build-sea.mjs:58` | `CONFIRMED` |
| `DATA_FLOW` | `injectCmd (APIDACS/scripts/build-sea.mjs)` | `spawnSync` | `APIDACS/scripts/build-sea.mjs:65` | `CONFIRMED` |
| `DATA_FLOW` | `injectArgs (APIDACS/scripts/build-sea.mjs)` | `spawnSync` | `APIDACS/scripts/build-sea.mjs:66` | `CONFIRMED` |
| `DATA_FLOW` | `PORT (APIDACS/server.ts)` | `app.listen` | `APIDACS/server.ts:40` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (APIDACS/server.ts)` | `path.join` | `APIDACS/server.ts:41` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (APIDACS/server.ts)` | `getCrossPlatformArtifactsInfo` | `APIDACS/server.ts:41` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (APIDACS/server.ts)` | `loadReleaseConfig` | `APIDACS/server.ts:41` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (APIDACS/server.ts)` | `buildCliBundleSync` | `APIDACS/server.ts:41` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (APIDACS/server.ts)` | `createDistributionZipBuffer` | `APIDACS/server.ts:41` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (APIDACS/server.ts)` | `buildInstallersSync` | `APIDACS/server.ts:41` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (APIDACS/server.ts)` | `buildReleasePackagesSync` | `APIDACS/server.ts:41` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (APIDACS/server.ts)` | `saveReleaseConfig` | `APIDACS/server.ts:41` | `CONFIRMED` |
| `DATA_FLOW` | `DEMO_WORKSPACE_ROOT (APIDACS/server.ts)` | `fs.existsSync` | `APIDACS/server.ts:42` | `CONFIRMED` |
| `DATA_FLOW` | `DEMO_WORKSPACE_ROOT (APIDACS/server.ts)` | `path.join` | `APIDACS/server.ts:42` | `CONFIRMED` |
| `DATA_FLOW` | `root (APIDACS/server.ts)` | `fn` | `APIDACS/server.ts:117` | `CONFIRMED` |
| `DATA_FLOW` | `root (APIDACS/server.ts)` | `reg.ensureProject` | `APIDACS/server.ts:117` | `CONFIRMED` |
| `DATA_FLOW` | `root (APIDACS/server.ts)` | `engine.runFullScanAndLifecycle` | `APIDACS/server.ts:117` | `CONFIRMED` |
| `DATA_FLOW` | `root (APIDACS/server.ts)` | `generateAllMarkdownDocs` | `APIDACS/server.ts:117` | `CONFIRMED` |
| `DATA_FLOW` | `root (APIDACS/server.ts)` | `engine.evaluateCompliance` | `APIDACS/server.ts:117` | `CONFIRMED` |
| `DATA_FLOW` | `root (APIDACS/server.ts)` | `getGitStatus` | `APIDACS/server.ts:117` | `CONFIRMED` |
| `DATA_FLOW` | `root (APIDACS/server.ts)` | `engine.verifyFinding` | `APIDACS/server.ts:117` | `CONFIRMED` |
| `DATA_FLOW` | `root (APIDACS/server.ts)` | `getDocsDir` | `APIDACS/server.ts:117` | `CONFIRMED` |
| `DATA_FLOW` | `root (APIDACS/server.ts)` | `validateDocumentationConsistency` | `APIDACS/server.ts:117` | `CONFIRMED` |
| `DATA_FLOW` | `reg (APIDACS/server.ts)` | `fn` | `APIDACS/server.ts:118` | `CONFIRMED` |
| `DATA_FLOW` | `reg (APIDACS/server.ts)` | `generateAllMarkdownDocs` | `APIDACS/server.ts:118` | `CONFIRMED` |
| `DATA_FLOW` | `reg (APIDACS/server.ts)` | `validateDocumentationConsistency` | `APIDACS/server.ts:118` | `CONFIRMED` |
| `DATA_FLOW` | `engine (APIDACS/server.ts)` | `fn` | `APIDACS/server.ts:119` | `CONFIRMED` |
| `DATA_FLOW` | `payload (APIDACS/server.ts)` | `res.json` | `APIDACS/server.ts:145` | `CONFIRMED` |
| `DATA_FLOW` | `mode (APIDACS/server.ts)` | `includes` | `APIDACS/server.ts:231` | `CONFIRMED` |
| `DATA_FLOW` | `mode (APIDACS/server.ts)` | `reg.setEnforcementMode` | `APIDACS/server.ts:231` | `CONFIRMED` |
| `DATA_FLOW` | `detail (APIDACS/server.ts)` | `res.json` | `APIDACS/server.ts:263` | `CONFIRMED` |
| `DATA_FLOW` | `classification (APIDACS/server.ts)` | `includes` | `APIDACS/server.ts:336` | `CONFIRMED` |
| `DATA_FLOW` | `classification (APIDACS/server.ts)` | `engine.setDisposition` | `APIDACS/server.ts:336` | `CONFIRMED` |
| `DATA_FLOW` | `disposition (APIDACS/server.ts)` | `includes` | `APIDACS/server.ts:337` | `CONFIRMED` |
| `DATA_FLOW` | `disposition (APIDACS/server.ts)` | `engine.setDisposition` | `APIDACS/server.ts:337` | `CONFIRMED` |
| `DATA_FLOW` | `confidence (APIDACS/server.ts)` | `engine.setDisposition` | `APIDACS/server.ts:338` | `CONFIRMED` |
| `DATA_FLOW` | `proposedChanges (APIDACS/server.ts)` | `engine.createRemediationPlan` | `APIDACS/server.ts:355` | `CONFIRMED` |
| `DATA_FLOW` | `approver (APIDACS/server.ts)` | `engine.approveRemediationPlan` | `APIDACS/server.ts:368` | `CONFIRMED` |
| `DATA_FLOW` | `approver (APIDACS/server.ts)` | `String` | `APIDACS/server.ts:368` | `CONFIRMED` |
| `DATA_FLOW` | `rationale (APIDACS/server.ts)` | `engine.setDisposition` | `APIDACS/server.ts:392` | `CONFIRMED` |
| `DATA_FLOW` | `rationale (APIDACS/server.ts)` | `engine.closeFinding` | `APIDACS/server.ts:392` | `CONFIRMED` |
| `DATA_FLOW` | `reason (APIDACS/server.ts)` | `engine.reopenFinding` | `APIDACS/server.ts:404` | `CONFIRMED` |
| `DATA_FLOW` | `reason (APIDACS/server.ts)` | `String` | `APIDACS/server.ts:404` | `CONFIRMED` |
| `DATA_FLOW` | `graph (APIDACS/server.ts)` | `res.json` | `APIDACS/server.ts:469` | `CONFIRMED` |
| `DATA_FLOW` | `id (APIDACS/server.ts)` | `all` | `APIDACS/server.ts:522` | `CONFIRMED` |
| `DATA_FLOW` | `now (APIDACS/server.ts)` | `stableId` | `APIDACS/server.ts:524` | `CONFIRMED` |
| `DATA_FLOW` | `now (APIDACS/server.ts)` | `run` | `APIDACS/server.ts:524` | `CONFIRMED` |
| `DATA_FLOW` | `exId (APIDACS/server.ts)` | `run` | `APIDACS/server.ts:525` | `CONFIRMED` |
| `DATA_FLOW` | `result (APIDACS/server.ts)` | `res.json` | `APIDACS/server.ts:557` | `CONFIRMED` |
| `DATA_FLOW` | `p (APIDACS/server.ts)` | `fs.existsSync` | `APIDACS/server.ts:561` | `CONFIRMED` |
| `DATA_FLOW` | `p (APIDACS/server.ts)` | `fs.statSync` | `APIDACS/server.ts:561` | `CONFIRMED` |
| `DATA_FLOW` | `name (APIDACS/server.ts)` | `path.join` | `APIDACS/server.ts:578` | `CONFIRMED` |
| `DATA_FLOW` | `name (APIDACS/server.ts)` | `MANDATORY_DOC_FILES.includes` | `APIDACS/server.ts:578` | `CONFIRMED` |
| `DATA_FLOW` | `name (APIDACS/server.ts)` | `resolveContainedPath` | `APIDACS/server.ts:578` | `CONFIRMED` |
| `DATA_FLOW` | `docsDir (APIDACS/server.ts)` | `path.join` | `APIDACS/server.ts:585` | `CONFIRMED` |
| `DATA_FLOW` | `docsDir (APIDACS/server.ts)` | `resolveContainedPath` | `APIDACS/server.ts:585` | `CONFIRMED` |
| `DATA_FLOW` | `docs (APIDACS/server.ts)` | `Object.keys` | `APIDACS/server.ts:601` | `CONFIRMED` |
| `DATA_FLOW` | `suite (APIDACS/server.ts)` | `res.json` | `APIDACS/server.ts:613` | `CONFIRMED` |
| `DATA_FLOW` | `buffer (APIDACS/server.ts)` | `res.send` | `APIDACS/server.ts:635` | `CONFIRMED` |
| `DATA_FLOW` | `installerDir (APIDACS/server.ts)` | `resolveContainedPath` | `APIDACS/server.ts:674` | `CONFIRMED` |
| `DATA_FLOW` | `out (APIDACS/server.ts)` | `res.json` | `APIDACS/server.ts:682` | `CONFIRMED` |
| `DATA_FLOW` | `filename (APIDACS/server.ts)` | `resolveContainedPath` | `APIDACS/server.ts:691` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (APIDACS/server.ts)` | `resolveContainedPath` | `APIDACS/server.ts:696` | `CONFIRMED` |
| `DATA_FLOW` | `target (APIDACS/server.ts)` | `engine.analyzeChangeImpact` | `APIDACS/server.ts:698` | `CONFIRMED` |
| `DATA_FLOW` | `target (APIDACS/server.ts)` | `fs.existsSync` | `APIDACS/server.ts:698` | `CONFIRMED` |
| `DATA_FLOW` | `target (APIDACS/server.ts)` | `fs.readFileSync` | `APIDACS/server.ts:698` | `CONFIRMED` |
| `DATA_FLOW` | `target (APIDACS/server.ts)` | `res.sendFile` | `APIDACS/server.ts:698` | `CONFIRMED` |
| `DATA_FLOW` | `target (APIDACS/server.ts)` | `fs.statSync` | `APIDACS/server.ts:698` | `CONFIRMED` |
| `DATA_FLOW` | `distDir (APIDACS/server.ts)` | `path.join` | `APIDACS/server.ts:833` | `CONFIRMED` |
| `DATA_FLOW` | `splashPath (APIDACS/server.ts)` | `res.sendFile` | `APIDACS/server.ts:834` | `CONFIRMED` |
| `DATA_FLOW` | `indexPath (APIDACS/server.ts)` | `res.sendFile` | `APIDACS/server.ts:835` | `CONFIRMED` |
| `DATA_FLOW` | `loadData (APIDACS/src/App.tsx)` | `loadData` | `APIDACS/src/App.tsx:64` | `CONFIRMED` |
| `DATA_FLOW` | `ov (APIDACS/src/App.tsx)` | `setOverview` | `APIDACS/src/App.tsx:69` | `CONFIRMED` |
| `DATA_FLOW` | `item (APIDACS/src/apidacs/analyzer.ts)` | `walkAst` | `APIDACS/src/apidacs/analyzer.ts:88` | `CONFIRMED` |
| `DATA_FLOW` | `astNode (APIDACS/src/apidacs/analyzer.ts)` | `visitor` | `APIDACS/src/apidacs/analyzer.ts:93` | `CONFIRMED` |
| `DATA_FLOW` | `astNode (APIDACS/src/apidacs/analyzer.ts)` | `Object.keys` | `APIDACS/src/apidacs/analyzer.ts:93` | `CONFIRMED` |
| `DATA_FLOW` | `astNode (APIDACS/src/apidacs/analyzer.ts)` | `walkAst` | `APIDACS/src/apidacs/analyzer.ts:93` | `CONFIRMED` |
| `DATA_FLOW` | `giPath (APIDACS/src/apidacs/analyzer.ts)` | `fs.existsSync` | `APIDACS/src/apidacs/analyzer.ts:154` | `CONFIRMED` |
| `DATA_FLOW` | `giPath (APIDACS/src/apidacs/analyzer.ts)` | `fs.readFileSync` | `APIDACS/src/apidacs/analyzer.ts:154` | `CONFIRMED` |
| `DATA_FLOW` | `part (APIDACS/src/apidacs/analyzer.ts)` | `DEFAULT_IGNORE_DIRS.has` | `APIDACS/src/apidacs/analyzer.ts:169` | `CONFIRMED` |
| `DATA_FLOW` | `clean (APIDACS/src/apidacs/analyzer.ts)` | `parts.includes` | `APIDACS/src/apidacs/analyzer.ts:173` | `CONFIRMED` |
| `DATA_FLOW` | `gitIgnore (APIDACS/src/apidacs/analyzer.ts)` | `isIgnoredByPattern` | `APIDACS/src/apidacs/analyzer.ts:187` | `CONFIRMED` |
| `DATA_FLOW` | `fullPath (APIDACS/src/apidacs/analyzer.ts)` | `toCanonicalRelativePath` | `APIDACS/src/apidacs/analyzer.ts:199` | `CONFIRMED` |
| `DATA_FLOW` | `fullPath (APIDACS/src/apidacs/analyzer.ts)` | `recurse` | `APIDACS/src/apidacs/analyzer.ts:199` | `CONFIRMED` |
| `DATA_FLOW` | `fullPath (APIDACS/src/apidacs/analyzer.ts)` | `collected.push` | `APIDACS/src/apidacs/analyzer.ts:199` | `CONFIRMED` |
| `DATA_FLOW` | `fromDir (APIDACS/src/apidacs/analyzer.ts)` | `path.posix.join` | `APIDACS/src/apidacs/analyzer.ts:224` | `CONFIRMED` |
| `DATA_FLOW` | `cand (APIDACS/src/apidacs/analyzer.ts)` | `allRelPaths.has` | `APIDACS/src/apidacs/analyzer.ts:240` | `CONFIRMED` |
| `DATA_FLOW` | `next (APIDACS/src/apidacs/analyzer.ts)` | `visited.has` | `APIDACS/src/apidacs/analyzer.ts:260` | `CONFIRMED` |
| `DATA_FLOW` | `next (APIDACS/src/apidacs/analyzer.ts)` | `dfs` | `APIDACS/src/apidacs/analyzer.ts:260` | `CONFIRMED` |
| `DATA_FLOW` | `next (APIDACS/src/apidacs/analyzer.ts)` | `stack.has` | `APIDACS/src/apidacs/analyzer.ts:260` | `CONFIRMED` |
| `DATA_FLOW` | `next (APIDACS/src/apidacs/analyzer.ts)` | `pathList.indexOf` | `APIDACS/src/apidacs/analyzer.ts:260` | `CONFIRMED` |
| `DATA_FLOW` | `idx (APIDACS/src/apidacs/analyzer.ts)` | `pathList.slice` | `APIDACS/src/apidacs/analyzer.ts:264` | `CONFIRMED` |
| `DATA_FLOW` | `sig (APIDACS/src/apidacs/analyzer.ts)` | `seenSignatures.has` | `APIDACS/src/apidacs/analyzer.ts:267` | `CONFIRMED` |
| `DATA_FLOW` | `sig (APIDACS/src/apidacs/analyzer.ts)` | `seenSignatures.add` | `APIDACS/src/apidacs/analyzer.ts:267` | `CONFIRMED` |
| `DATA_FLOW` | `node (APIDACS/src/apidacs/analyzer.ts)` | `Array.isArray` | `APIDACS/src/apidacs/analyzer.ts:281` | `CONFIRMED` |
| `DATA_FLOW` | `node (APIDACS/src/apidacs/analyzer.ts)` | `visited.add` | `APIDACS/src/apidacs/analyzer.ts:281` | `CONFIRMED` |
| `DATA_FLOW` | `node (APIDACS/src/apidacs/analyzer.ts)` | `stack.add` | `APIDACS/src/apidacs/analyzer.ts:281` | `CONFIRMED` |
| `DATA_FLOW` | `node (APIDACS/src/apidacs/analyzer.ts)` | `pathList.push` | `APIDACS/src/apidacs/analyzer.ts:281` | `CONFIRMED` |
| `DATA_FLOW` | `node (APIDACS/src/apidacs/analyzer.ts)` | `adjacency.get` | `APIDACS/src/apidacs/analyzer.ts:281` | `CONFIRMED` |
| `DATA_FLOW` | `node (APIDACS/src/apidacs/analyzer.ts)` | `stack.delete` | `APIDACS/src/apidacs/analyzer.ts:281` | `CONFIRMED` |
| `DATA_FLOW` | `node (APIDACS/src/apidacs/analyzer.ts)` | `visited.has` | `APIDACS/src/apidacs/analyzer.ts:281` | `CONFIRMED` |
| `DATA_FLOW` | `node (APIDACS/src/apidacs/analyzer.ts)` | `dfs` | `APIDACS/src/apidacs/analyzer.ts:281` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (APIDACS/src/apidacs/analyzer.ts)` | `loadGitIgnorePatterns` | `APIDACS/src/apidacs/analyzer.ts:292` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (APIDACS/src/apidacs/analyzer.ts)` | `toCanonicalRelativePath` | `APIDACS/src/apidacs/analyzer.ts:292` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (APIDACS/src/apidacs/analyzer.ts)` | `recurse` | `APIDACS/src/apidacs/analyzer.ts:292` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (APIDACS/src/apidacs/analyzer.ts)` | `discoverSourceFiles` | `APIDACS/src/apidacs/analyzer.ts:292` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (APIDACS/src/apidacs/analyzer.ts)` | `resolveImportTarget` | `APIDACS/src/apidacs/analyzer.ts:292` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (APIDACS/src/apidacs/analyzer.ts)` | `path.join` | `APIDACS/src/apidacs/analyzer.ts:292` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (APIDACS/src/apidacs/analyzer.ts)` | `safeSpawn` | `APIDACS/src/apidacs/analyzer.ts:292` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (APIDACS/src/apidacs/analyzer.ts)` | `path.resolve` | `APIDACS/src/apidacs/analyzer.ts:292` | `CONFIRMED` |
| `DATA_FLOW` | `now (APIDACS/src/apidacs/analyzer.ts)` | `analyzePythonFile` | `APIDACS/src/apidacs/analyzer.ts:293` | `CONFIRMED` |
| `DATA_FLOW` | `files (APIDACS/src/apidacs/analyzer.ts)` | `dedupe` | `APIDACS/src/apidacs/analyzer.ts:296` | `CONFIRMED` |
| `DATA_FLOW` | `variables (APIDACS/src/apidacs/analyzer.ts)` | `analyzePythonFile` | `APIDACS/src/apidacs/analyzer.ts:297` | `CONFIRMED` |
| `DATA_FLOW` | `variables (APIDACS/src/apidacs/analyzer.ts)` | `dedupe` | `APIDACS/src/apidacs/analyzer.ts:297` | `CONFIRMED` |
| `DATA_FLOW` | `functions (APIDACS/src/apidacs/analyzer.ts)` | `analyzePythonFile` | `APIDACS/src/apidacs/analyzer.ts:298` | `CONFIRMED` |
| `DATA_FLOW` | `functions (APIDACS/src/apidacs/analyzer.ts)` | `dedupe` | `APIDACS/src/apidacs/analyzer.ts:298` | `CONFIRMED` |
| `DATA_FLOW` | `types (APIDACS/src/apidacs/analyzer.ts)` | `analyzePythonFile` | `APIDACS/src/apidacs/analyzer.ts:299` | `CONFIRMED` |
| `DATA_FLOW` | `types (APIDACS/src/apidacs/analyzer.ts)` | `dedupe` | `APIDACS/src/apidacs/analyzer.ts:299` | `CONFIRMED` |
| `DATA_FLOW` | `features (APIDACS/src/apidacs/analyzer.ts)` | `dedupe` | `APIDACS/src/apidacs/analyzer.ts:300` | `CONFIRMED` |
| `DATA_FLOW` | `edges (APIDACS/src/apidacs/analyzer.ts)` | `dedupe` | `APIDACS/src/apidacs/analyzer.ts:301` | `CONFIRMED` |
| `DATA_FLOW` | `tests (APIDACS/src/apidacs/analyzer.ts)` | `analyzePythonFile` | `APIDACS/src/apidacs/analyzer.ts:302` | `CONFIRMED` |
| `DATA_FLOW` | `tests (APIDACS/src/apidacs/analyzer.ts)` | `dedupe` | `APIDACS/src/apidacs/analyzer.ts:302` | `CONFIRMED` |
| `DATA_FLOW` | `diagnostics (APIDACS/src/apidacs/analyzer.ts)` | `analyzePythonFile` | `APIDACS/src/apidacs/analyzer.ts:303` | `CONFIRMED` |
| `DATA_FLOW` | `allRelPaths (APIDACS/src/apidacs/analyzer.ts)` | `resolveImportTarget` | `APIDACS/src/apidacs/analyzer.ts:306` | `CONFIRMED` |
| `DATA_FLOW` | `absFile (APIDACS/src/apidacs/analyzer.ts)` | `toCanonicalRelativePath` | `APIDACS/src/apidacs/analyzer.ts:308` | `CONFIRMED` |
| `DATA_FLOW` | `absFile (APIDACS/src/apidacs/analyzer.ts)` | `fs.readFileSync` | `APIDACS/src/apidacs/analyzer.ts:308` | `CONFIRMED` |
| `DATA_FLOW` | `relPath (APIDACS/src/apidacs/analyzer.ts)` | `allRelPaths.add` | `APIDACS/src/apidacs/analyzer.ts:309` | `CONFIRMED` |
| `DATA_FLOW` | `relPath (APIDACS/src/apidacs/analyzer.ts)` | `fileContentMap.set` | `APIDACS/src/apidacs/analyzer.ts:309` | `CONFIRMED` |
| `DATA_FLOW` | `relPath (APIDACS/src/apidacs/analyzer.ts)` | `path.extname` | `APIDACS/src/apidacs/analyzer.ts:309` | `CONFIRMED` |
| `DATA_FLOW` | `relPath (APIDACS/src/apidacs/analyzer.ts)` | `test` | `APIDACS/src/apidacs/analyzer.ts:309` | `CONFIRMED` |
| `DATA_FLOW` | `relPath (APIDACS/src/apidacs/analyzer.ts)` | `stableId` | `APIDACS/src/apidacs/analyzer.ts:309` | `CONFIRMED` |
| `DATA_FLOW` | `relPath (APIDACS/src/apidacs/analyzer.ts)` | `detectLanguage` | `APIDACS/src/apidacs/analyzer.ts:309` | `CONFIRMED` |
| `DATA_FLOW` | `ext (APIDACS/src/apidacs/analyzer.ts)` | `CODE_EXTENSIONS.has` | `APIDACS/src/apidacs/analyzer.ts:315` | `CONFIRMED` |
| `DATA_FLOW` | `fileAdjacency (APIDACS/src/apidacs/analyzer.ts)` | `findCycles` | `APIDACS/src/apidacs/analyzer.ts:345` | `CONFIRMED` |
| `DATA_FLOW` | `fileRec (APIDACS/src/apidacs/analyzer.ts)` | `analyzePythonFile` | `APIDACS/src/apidacs/analyzer.ts:348` | `CONFIRMED` |
| `DATA_FLOW` | `content (APIDACS/src/apidacs/analyzer.ts)` | `fileContentMap.set` | `APIDACS/src/apidacs/analyzer.ts:349` | `CONFIRMED` |
| `DATA_FLOW` | `content (APIDACS/src/apidacs/analyzer.ts)` | `hashNormalizedContent` | `APIDACS/src/apidacs/analyzer.ts:349` | `CONFIRMED` |
| `DATA_FLOW` | `content (APIDACS/src/apidacs/analyzer.ts)` | `Buffer.byteLength` | `APIDACS/src/apidacs/analyzer.ts:349` | `CONFIRMED` |
| `DATA_FLOW` | `content (APIDACS/src/apidacs/analyzer.ts)` | `analyzePythonFile` | `APIDACS/src/apidacs/analyzer.ts:349` | `CONFIRMED` |
| `DATA_FLOW` | `content (APIDACS/src/apidacs/analyzer.ts)` | `parse` | `APIDACS/src/apidacs/analyzer.ts:349` | `CONFIRMED` |
| `DATA_FLOW` | `token (APIDACS/src/apidacs/analyzer.ts)` | `stableId` | `APIDACS/src/apidacs/analyzer.ts:358` | `CONFIRMED` |
| `DATA_FLOW` | `ast (APIDACS/src/apidacs/analyzer.ts)` | `walkAst` | `APIDACS/src/apidacs/analyzer.ts:387` | `CONFIRMED` |
| `DATA_FLOW` | `fileExports (APIDACS/src/apidacs/analyzer.ts)` | `exportedSymbolsByFile.set` | `APIDACS/src/apidacs/analyzer.ts:414` | `CONFIRMED` |
| `DATA_FLOW` | `spec (APIDACS/src/apidacs/analyzer.ts)` | `resolveImportTarget` | `APIDACS/src/apidacs/analyzer.ts:440` | `CONFIRMED` |
| `DATA_FLOW` | `spec (APIDACS/src/apidacs/analyzer.ts)` | `stableId` | `APIDACS/src/apidacs/analyzer.ts:440` | `CONFIRMED` |
| `DATA_FLOW` | `targetFile (APIDACS/src/apidacs/analyzer.ts)` | `stableId` | `APIDACS/src/apidacs/analyzer.ts:442` | `CONFIRMED` |
| `DATA_FLOW` | `targetFile (APIDACS/src/apidacs/analyzer.ts)` | `importedSymbolsByTargetFile.has` | `APIDACS/src/apidacs/analyzer.ts:442` | `CONFIRMED` |
| `DATA_FLOW` | `targetFile (APIDACS/src/apidacs/analyzer.ts)` | `importedSymbolsByTargetFile.set` | `APIDACS/src/apidacs/analyzer.ts:442` | `CONFIRMED` |
| `DATA_FLOW` | `targetFile (APIDACS/src/apidacs/analyzer.ts)` | `importedSymbolsByTargetFile.get` | `APIDACS/src/apidacs/analyzer.ts:442` | `CONFIRMED` |
| `DATA_FLOW` | `targetLabel (APIDACS/src/apidacs/analyzer.ts)` | `stableId` | `APIDACS/src/apidacs/analyzer.ts:444` | `CONFIRMED` |
| `DATA_FLOW` | `idNode (APIDACS/src/apidacs/analyzer.ts)` | `extractTypeAnnotation` | `APIDACS/src/apidacs/analyzer.ts:522` | `CONFIRMED` |
| `DATA_FLOW` | `initNode (APIDACS/src/apidacs/analyzer.ts)` | `summarizeAstExpr` | `APIDACS/src/apidacs/analyzer.ts:529` | `CONFIRMED` |
| `DATA_FLOW` | `rec (APIDACS/src/apidacs/analyzer.ts)` | `localVars.set` | `APIDACS/src/apidacs/analyzer.ts:537` | `CONFIRMED` |
| `DATA_FLOW` | `fnNode (APIDACS/src/apidacs/analyzer.ts)` | `extractReturnType` | `APIDACS/src/apidacs/analyzer.ts:576` | `CONFIRMED` |
| `DATA_FLOW` | `pName (APIDACS/src/apidacs/analyzer.ts)` | `bodyIdentifiers.has` | `APIDACS/src/apidacs/analyzer.ts:610` | `CONFIRMED` |
| `DATA_FLOW` | `fnRec (APIDACS/src/apidacs/analyzer.ts)` | `localFunctions.set` | `APIDACS/src/apidacs/analyzer.ts:634` | `CONFIRMED` |
| `DATA_FLOW` | `fnRec (APIDACS/src/apidacs/analyzer.ts)` | `functions.push` | `APIDACS/src/apidacs/analyzer.ts:634` | `CONFIRMED` |
| `DATA_FLOW` | `callee (APIDACS/src/apidacs/analyzer.ts)` | `stableId` | `APIDACS/src/apidacs/analyzer.ts:658` | `CONFIRMED` |
| `DATA_FLOW` | `p (APIDACS/src/apidacs/analyzer.ts)` | `extractTypeAnnotation` | `APIDACS/src/apidacs/analyzer.ts:677` | `CONFIRMED` |
| `DATA_FLOW` | `typeName (APIDACS/src/apidacs/analyzer.ts)` | `stableId` | `APIDACS/src/apidacs/analyzer.ts:706` | `CONFIRMED` |
| `DATA_FLOW` | `typeName (APIDACS/src/apidacs/analyzer.ts)` | `fileExports.has` | `APIDACS/src/apidacs/analyzer.ts:706` | `CONFIRMED` |
| `DATA_FLOW` | `tag (APIDACS/src/apidacs/analyzer.ts)` | `test` | `APIDACS/src/apidacs/analyzer.ts:782` | `CONFIRMED` |
| `DATA_FLOW` | `attrName (APIDACS/src/apidacs/analyzer.ts)` | `test` | `APIDACS/src/apidacs/analyzer.ts:787` | `CONFIRMED` |
| `DATA_FLOW` | `cName (APIDACS/src/apidacs/analyzer.ts)` | `callees.push` | `APIDACS/src/apidacs/analyzer.ts:828` | `CONFIRMED` |
| `DATA_FLOW` | `cName (APIDACS/src/apidacs/analyzer.ts)` | `allCallNamesGlobal.has` | `APIDACS/src/apidacs/analyzer.ts:828` | `CONFIRMED` |
| `DATA_FLOW` | `cName (APIDACS/src/apidacs/analyzer.ts)` | `allCallNamesGlobal.set` | `APIDACS/src/apidacs/analyzer.ts:828` | `CONFIRMED` |
| `DATA_FLOW` | `cName (APIDACS/src/apidacs/analyzer.ts)` | `allCallNamesGlobal.get` | `APIDACS/src/apidacs/analyzer.ts:828` | `CONFIRMED` |
| `DATA_FLOW` | `cName (APIDACS/src/apidacs/analyzer.ts)` | `test` | `APIDACS/src/apidacs/analyzer.ts:828` | `CONFIRMED` |
| `DATA_FLOW` | `cName (APIDACS/src/apidacs/analyzer.ts)` | `localFunctions.get` | `APIDACS/src/apidacs/analyzer.ts:828` | `CONFIRMED` |
| `DATA_FLOW` | `testTitle (APIDACS/src/apidacs/analyzer.ts)` | `stableId` | `APIDACS/src/apidacs/analyzer.ts:831` | `CONFIRMED` |
| `DATA_FLOW` | `body (APIDACS/src/apidacs/analyzer.ts)` | `walkAst` | `APIDACS/src/apidacs/analyzer.ts:838` | `CONFIRMED` |
| `DATA_FLOW` | `cn (APIDACS/src/apidacs/analyzer.ts)` | `calls.push` | `APIDACS/src/apidacs/analyzer.ts:846` | `CONFIRMED` |
| `DATA_FLOW` | `cn (APIDACS/src/apidacs/analyzer.ts)` | `test` | `APIDACS/src/apidacs/analyzer.ts:846` | `CONFIRMED` |
| `DATA_FLOW` | `cn (APIDACS/src/apidacs/analyzer.ts)` | `covered.push` | `APIDACS/src/apidacs/analyzer.ts:846` | `CONFIRMED` |
| `DATA_FLOW` | `sym (APIDACS/src/apidacs/analyzer.ts)` | `testCoveredSymbolsGlobal.has` | `APIDACS/src/apidacs/analyzer.ts:867` | `CONFIRMED` |
| `DATA_FLOW` | `sym (APIDACS/src/apidacs/analyzer.ts)` | `testCoveredSymbolsGlobal.set` | `APIDACS/src/apidacs/analyzer.ts:867` | `CONFIRMED` |
| `DATA_FLOW` | `sym (APIDACS/src/apidacs/analyzer.ts)` | `testCoveredSymbolsGlobal.get` | `APIDACS/src/apidacs/analyzer.ts:867` | `CONFIRMED` |
| `DATA_FLOW` | `locStr (APIDACS/src/apidacs/analyzer.ts)` | `v.logOnlyReads.push` | `APIDACS/src/apidacs/analyzer.ts:923` | `CONFIRMED` |
| `DATA_FLOW` | `locStr (APIDACS/src/apidacs/analyzer.ts)` | `v.readLocations.push` | `APIDACS/src/apidacs/analyzer.ts:923` | `CONFIRMED` |
| `DATA_FLOW` | `calleeName (APIDACS/src/apidacs/analyzer.ts)` | `isLoggingCall` | `APIDACS/src/apidacs/analyzer.ts:925` | `CONFIRMED` |
| `DATA_FLOW` | `callTarget (APIDACS/src/apidacs/analyzer.ts)` | `stableId` | `APIDACS/src/apidacs/analyzer.ts:1036` | `CONFIRMED` |
| `DATA_FLOW` | `ep (APIDACS/src/apidacs/analyzer.ts)` | `backendEndpoints.has` | `APIDACS/src/apidacs/analyzer.ts:1152` | `CONFIRMED` |
| `DATA_FLOW` | `cycle (APIDACS/src/apidacs/analyzer.ts)` | `cycles.push` | `APIDACS/src/apidacs/analyzer.ts:1174` | `CONFIRMED` |
| `DATA_FLOW` | `tscBin (APIDACS/src/apidacs/analyzer.ts)` | `fs.existsSync` | `APIDACS/src/apidacs/analyzer.ts:1196` | `CONFIRMED` |
| `DATA_FLOW` | `cmd (APIDACS/src/apidacs/analyzer.ts)` | `safeSpawn` | `APIDACS/src/apidacs/analyzer.ts:1197` | `CONFIRMED` |
| `DATA_FLOW` | `args (APIDACS/src/apidacs/analyzer.ts)` | `safeSpawn` | `APIDACS/src/apidacs/analyzer.ts:1198` | `CONFIRMED` |
| `DATA_FLOW` | `lineText (APIDACS/src/apidacs/analyzer.ts)` | `test` | `APIDACS/src/apidacs/analyzer.ts:1203` | `CONFIRMED` |
| `DATA_FLOW` | `m (APIDACS/src/apidacs/analyzer.ts)` | `extractTypeAnnotation` | `APIDACS/src/apidacs/analyzer.ts:1204` | `CONFIRMED` |
| `DATA_FLOW` | `rel (APIDACS/src/apidacs/analyzer.ts)` | `isIgnoredByPattern` | `APIDACS/src/apidacs/analyzer.ts:1206` | `CONFIRMED` |
| `DATA_FLOW` | `rel (APIDACS/src/apidacs/analyzer.ts)` | `stableId` | `APIDACS/src/apidacs/analyzer.ts:1206` | `CONFIRMED` |
| `DATA_FLOW` | `line (APIDACS/src/apidacs/analyzer.ts)` | `String` | `APIDACS/src/apidacs/analyzer.ts:1309` | `CONFIRMED` |
| `DATA_FLOW` | `fnName (APIDACS/src/apidacs/analyzer.ts)` | `test` | `APIDACS/src/apidacs/analyzer.ts:1312` | `CONFIRMED` |
| `DATA_FLOW` | `fnName (APIDACS/src/apidacs/analyzer.ts)` | `stableId` | `APIDACS/src/apidacs/analyzer.ts:1312` | `CONFIRMED` |
| `DATA_FLOW` | `fnName (APIDACS/src/apidacs/analyzer.ts)` | `fileExports.has` | `APIDACS/src/apidacs/analyzer.ts:1312` | `CONFIRMED` |
| `DATA_FLOW` | `fnName (APIDACS/src/apidacs/analyzer.ts)` | `localFunctions.set` | `APIDACS/src/apidacs/analyzer.ts:1312` | `CONFIRMED` |
| `DATA_FLOW` | `varName (APIDACS/src/apidacs/analyzer.ts)` | `fileExports.has` | `APIDACS/src/apidacs/analyzer.ts:1375` | `CONFIRMED` |
| `DATA_FLOW` | `varName (APIDACS/src/apidacs/analyzer.ts)` | `stableId` | `APIDACS/src/apidacs/analyzer.ts:1375` | `CONFIRMED` |
| `DATA_FLOW` | `varName (APIDACS/src/apidacs/analyzer.ts)` | `inferIntendedConsumer` | `APIDACS/src/apidacs/analyzer.ts:1375` | `CONFIRMED` |
| `DATA_FLOW` | `varName (APIDACS/src/apidacs/analyzer.ts)` | `localVars.set` | `APIDACS/src/apidacs/analyzer.ts:1375` | `CONFIRMED` |
| `DATA_FLOW` | `varName (APIDACS/src/apidacs/analyzer.ts)` | `test` | `APIDACS/src/apidacs/analyzer.ts:1375` | `CONFIRMED` |
| `DATA_FLOW` | `varName (APIDACS/src/apidacs/analyzer.ts)` | `content.split` | `APIDACS/src/apidacs/analyzer.ts:1375` | `CONFIRMED` |
| `DATA_FLOW` | `v (APIDACS/src/apidacs/analyzer.ts)` | `variables.push` | `APIDACS/src/apidacs/analyzer.ts:1378` | `CONFIRMED` |
| `DATA_FLOW` | `arg (APIDACS/src/apidacs/cli.ts)` | `positional.push` | `APIDACS/src/apidacs/cli.ts:37` | `CONFIRMED` |
| `DATA_FLOW` | `eqIdx (APIDACS/src/apidacs/cli.ts)` | `arg.slice` | `APIDACS/src/apidacs/cli.ts:39` | `CONFIRMED` |
| `DATA_FLOW` | `asJson (APIDACS/src/apidacs/cli.ts)` | `printJsonOrText` | `APIDACS/src/apidacs/cli.ts:125` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (APIDACS/src/apidacs/cli.ts)` | `installGitHooks` | `APIDACS/src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (APIDACS/src/apidacs/cli.ts)` | `startStandaloneServe` | `APIDACS/src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (APIDACS/src/apidacs/cli.ts)` | `registry.ensureProject` | `APIDACS/src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (APIDACS/src/apidacs/cli.ts)` | `engine.runFullScanAndLifecycle` | `APIDACS/src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (APIDACS/src/apidacs/cli.ts)` | `generateAllMarkdownDocs` | `APIDACS/src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (APIDACS/src/apidacs/cli.ts)` | `engine.evaluateCompliance` | `APIDACS/src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (APIDACS/src/apidacs/cli.ts)` | `engine.verifyFinding` | `APIDACS/src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (APIDACS/src/apidacs/cli.ts)` | `getGitStatus` | `APIDACS/src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (APIDACS/src/apidacs/cli.ts)` | `validateDocumentationConsistency` | `APIDACS/src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (APIDACS/src/apidacs/cli.ts)` | `reg.ensureProject` | `APIDACS/src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (APIDACS/src/apidacs/cli.ts)` | `all` | `APIDACS/src/apidacs/cli.ts:135` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (APIDACS/src/apidacs/cli.ts)` | `engine.setDisposition` | `APIDACS/src/apidacs/cli.ts:135` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (APIDACS/src/apidacs/cli.ts)` | `engine.closeFinding` | `APIDACS/src/apidacs/cli.ts:135` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (APIDACS/src/apidacs/cli.ts)` | `engine.reopenFinding` | `APIDACS/src/apidacs/cli.ts:135` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (APIDACS/src/apidacs/cli.ts)` | `engine.investigateFinding` | `APIDACS/src/apidacs/cli.ts:135` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (APIDACS/src/apidacs/cli.ts)` | `engine.createRemediationPlan` | `APIDACS/src/apidacs/cli.ts:135` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (APIDACS/src/apidacs/cli.ts)` | `engine.approveRemediationPlan` | `APIDACS/src/apidacs/cli.ts:135` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (APIDACS/src/apidacs/cli.ts)` | `get` | `APIDACS/src/apidacs/cli.ts:135` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (APIDACS/src/apidacs/cli.ts)` | `engine.verifyFinding` | `APIDACS/src/apidacs/cli.ts:135` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (APIDACS/src/apidacs/cli.ts)` | `includes` | `APIDACS/src/apidacs/cli.ts:135` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (APIDACS/src/apidacs/cli.ts)` | `engine.analyzeChangeImpact` | `APIDACS/src/apidacs/cli.ts:135` | `CONFIRMED` |
| `DATA_FLOW` | `port (APIDACS/src/apidacs/cli.ts)` | `startStandaloneServe` | `APIDACS/src/apidacs/cli.ts:172` | `CONFIRMED` |
| `DATA_FLOW` | `port (APIDACS/src/apidacs/cli.ts)` | `server.listen` | `APIDACS/src/apidacs/cli.ts:172` | `CONFIRMED` |
| `DATA_FLOW` | `registry (APIDACS/src/apidacs/cli.ts)` | `generateAllMarkdownDocs` | `APIDACS/src/apidacs/cli.ts:176` | `CONFIRMED` |
| `DATA_FLOW` | `registry (APIDACS/src/apidacs/cli.ts)` | `validateDocumentationConsistency` | `APIDACS/src/apidacs/cli.ts:176` | `CONFIRMED` |
| `DATA_FLOW` | `byState (APIDACS/src/apidacs/cli.ts)` | `Object.entries` | `APIDACS/src/apidacs/cli.ts:259` | `CONFIRMED` |
| `DATA_FLOW` | `summary (APIDACS/src/apidacs/cli.ts)` | `printJsonOrText` | `APIDACS/src/apidacs/cli.ts:261` | `CONFIRMED` |
| `DATA_FLOW` | `hist (APIDACS/src/apidacs/cli.ts)` | `printJsonOrText` | `APIDACS/src/apidacs/cli.ts:302` | `CONFIRMED` |
| `DATA_FLOW` | `cls (APIDACS/src/apidacs/cli.ts)` | `engine.setDisposition` | `APIDACS/src/apidacs/cli.ts:311` | `CONFIRMED` |
| `DATA_FLOW` | `disp (APIDACS/src/apidacs/cli.ts)` | `engine.setDisposition` | `APIDACS/src/apidacs/cli.ts:312` | `CONFIRMED` |
| `DATA_FLOW` | `conf (APIDACS/src/apidacs/cli.ts)` | `engine.setDisposition` | `APIDACS/src/apidacs/cli.ts:313` | `CONFIRMED` |
| `DATA_FLOW` | `rat (APIDACS/src/apidacs/cli.ts)` | `engine.setDisposition` | `APIDACS/src/apidacs/cli.ts:314` | `CONFIRMED` |
| `DATA_FLOW` | `f (APIDACS/src/apidacs/cli.ts)` | `engine.analyzeChangeImpact` | `APIDACS/src/apidacs/cli.ts:320` | `CONFIRMED` |
| `DATA_FLOW` | `reason (APIDACS/src/apidacs/cli.ts)` | `engine.reopenFinding` | `APIDACS/src/apidacs/cli.ts:336` | `CONFIRMED` |
| `DATA_FLOW` | `ev (APIDACS/src/apidacs/cli.ts)` | `printJsonOrText` | `APIDACS/src/apidacs/cli.ts:372` | `CONFIRMED` |
| `DATA_FLOW` | `ev (APIDACS/src/apidacs/cli.ts)` | `JSON.stringify` | `APIDACS/src/apidacs/cli.ts:372` | `CONFIRMED` |
| `DATA_FLOW` | `plans (APIDACS/src/apidacs/cli.ts)` | `printJsonOrText` | `APIDACS/src/apidacs/cli.ts:397` | `CONFIRMED` |
| `DATA_FLOW` | `plans (APIDACS/src/apidacs/cli.ts)` | `JSON.stringify` | `APIDACS/src/apidacs/cli.ts:397` | `CONFIRMED` |
| `DATA_FLOW` | `plan (APIDACS/src/apidacs/cli.ts)` | `printJsonOrText` | `APIDACS/src/apidacs/cli.ts:406` | `CONFIRMED` |
| `DATA_FLOW` | `plan (APIDACS/src/apidacs/cli.ts)` | `JSON.stringify` | `APIDACS/src/apidacs/cli.ts:406` | `CONFIRMED` |
| `DATA_FLOW` | `res (APIDACS/src/apidacs/cli.ts)` | `printJsonOrText` | `APIDACS/src/apidacs/cli.ts:414` | `CONFIRMED` |
| `DATA_FLOW` | `rows (APIDACS/src/apidacs/cli.ts)` | `printJsonOrText` | `APIDACS/src/apidacs/cli.ts:448` | `CONFIRMED` |
| `DATA_FLOW` | `cycles (APIDACS/src/apidacs/cli.ts)` | `printJsonOrText` | `APIDACS/src/apidacs/cli.ts:458` | `CONFIRMED` |
| `DATA_FLOW` | `cycles (APIDACS/src/apidacs/cli.ts)` | `JSON.stringify` | `APIDACS/src/apidacs/cli.ts:458` | `CONFIRMED` |
| `DATA_FLOW` | `filtered (APIDACS/src/apidacs/cli.ts)` | `printJsonOrText` | `APIDACS/src/apidacs/cli.ts:466` | `CONFIRMED` |
| `DATA_FLOW` | `imp (APIDACS/src/apidacs/cli.ts)` | `printJsonOrText` | `APIDACS/src/apidacs/cli.ts:477` | `CONFIRMED` |
| `DATA_FLOW` | `imp (APIDACS/src/apidacs/cli.ts)` | `JSON.stringify` | `APIDACS/src/apidacs/cli.ts:477` | `CONFIRMED` |
| `DATA_FLOW` | `impacts (APIDACS/src/apidacs/cli.ts)` | `printJsonOrText` | `APIDACS/src/apidacs/cli.ts:482` | `CONFIRMED` |
| `DATA_FLOW` | `impacts (APIDACS/src/apidacs/cli.ts)` | `JSON.stringify` | `APIDACS/src/apidacs/cli.ts:482` | `CONFIRMED` |
| `DATA_FLOW` | `tests (APIDACS/src/apidacs/cli.ts)` | `printJsonOrText` | `APIDACS/src/apidacs/cli.ts:490` | `CONFIRMED` |
| `DATA_FLOW` | `tests (APIDACS/src/apidacs/cli.ts)` | `JSON.stringify` | `APIDACS/src/apidacs/cli.ts:490` | `CONFIRMED` |
| `DATA_FLOW` | `list (APIDACS/src/apidacs/cli.ts)` | `printJsonOrText` | `APIDACS/src/apidacs/cli.ts:496` | `CONFIRMED` |
| `DATA_FLOW` | `val (APIDACS/src/apidacs/cli.ts)` | `printJsonOrText` | `APIDACS/src/apidacs/cli.ts:514` | `CONFIRMED` |
| `DATA_FLOW` | `docs (APIDACS/src/apidacs/cli.ts)` | `Object.keys` | `APIDACS/src/apidacs/cli.ts:522` | `CONFIRMED` |
| `DATA_FLOW` | `comp (APIDACS/src/apidacs/cli.ts)` | `printJsonOrText` | `APIDACS/src/apidacs/cli.ts:549` | `CONFIRMED` |
| `DATA_FLOW` | `comp (APIDACS/src/apidacs/cli.ts)` | `JSON.stringify` | `APIDACS/src/apidacs/cli.ts:549` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (APIDACS/src/apidacs/docs.ts)` | `fs.existsSync` | `APIDACS/src/apidacs/docs.ts:312` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (APIDACS/src/apidacs/docs.ts)` | `fs.readFileSync` | `APIDACS/src/apidacs/docs.ts:312` | `CONFIRMED` |
| `DATA_FLOW` | `actual (APIDACS/src/apidacs/docs.ts)` | `hashNormalizedContent` | `APIDACS/src/apidacs/docs.ts:317` | `CONFIRMED` |
| `DATA_FLOW` | `docsDir (APIDACS/src/apidacs/docs.ts)` | `ensureDir` | `APIDACS/src/apidacs/docs.ts:335` | `CONFIRMED` |
| `DATA_FLOW` | `docsDir (APIDACS/src/apidacs/docs.ts)` | `path.join` | `APIDACS/src/apidacs/docs.ts:335` | `CONFIRMED` |
| `DATA_FLOW` | `name (APIDACS/src/apidacs/docs.ts)` | `path.join` | `APIDACS/src/apidacs/docs.ts:337` | `CONFIRMED` |
| `DATA_FLOW` | `name (APIDACS/src/apidacs/docs.ts)` | `missingFiles.push` | `APIDACS/src/apidacs/docs.ts:337` | `CONFIRMED` |
| `DATA_FLOW` | `name (APIDACS/src/apidacs/docs.ts)` | `driftedFiles.push` | `APIDACS/src/apidacs/docs.ts:337` | `CONFIRMED` |
| `DATA_FLOW` | `name (APIDACS/src/apidacs/docs.ts)` | `backup.set` | `APIDACS/src/apidacs/docs.ts:337` | `CONFIRMED` |
| `DATA_FLOW` | `p (APIDACS/src/apidacs/docs.ts)` | `fs.existsSync` | `APIDACS/src/apidacs/docs.ts:344` | `CONFIRMED` |
| `DATA_FLOW` | `p (APIDACS/src/apidacs/docs.ts)` | `fs.readFileSync` | `APIDACS/src/apidacs/docs.ts:344` | `CONFIRMED` |
| `DATA_FLOW` | `p (APIDACS/src/apidacs/docs.ts)` | `fs.unlinkSync` | `APIDACS/src/apidacs/docs.ts:344` | `CONFIRMED` |
| `DATA_FLOW` | `p (APIDACS/src/apidacs/docs.ts)` | `fs.writeFileSync` | `APIDACS/src/apidacs/docs.ts:344` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (APIDACS/src/apidacs/git.ts)` | `safeSpawn` | `APIDACS/src/apidacs/git.ts:48` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (APIDACS/src/apidacs/git.ts)` | `path.join` | `APIDACS/src/apidacs/git.ts:48` | `CONFIRMED` |
| `DATA_FLOW` | `gitDir (APIDACS/src/apidacs/git.ts)` | `fs.existsSync` | `APIDACS/src/apidacs/git.ts:49` | `CONFIRMED` |
| `DATA_FLOW` | `gitDir (APIDACS/src/apidacs/git.ts)` | `path.join` | `APIDACS/src/apidacs/git.ts:49` | `CONFIRMED` |
| `DATA_FLOW` | `hooksDir (APIDACS/src/apidacs/git.ts)` | `ensureDir` | `APIDACS/src/apidacs/git.ts:53` | `CONFIRMED` |
| `DATA_FLOW` | `hooksDir (APIDACS/src/apidacs/git.ts)` | `path.join` | `APIDACS/src/apidacs/git.ts:53` | `CONFIRMED` |
| `DATA_FLOW` | `preCommitPath (APIDACS/src/apidacs/git.ts)` | `fs.writeFileSync` | `APIDACS/src/apidacs/git.ts:56` | `CONFIRMED` |
| `DATA_FLOW` | `prePushPath (APIDACS/src/apidacs/git.ts)` | `fs.writeFileSync` | `APIDACS/src/apidacs/git.ts:57` | `CONFIRMED` |
| `DATA_FLOW` | `preCommitContent (APIDACS/src/apidacs/git.ts)` | `fs.writeFileSync` | `APIDACS/src/apidacs/git.ts:67` | `CONFIRMED` |
| `DATA_FLOW` | `prePushContent (APIDACS/src/apidacs/git.ts)` | `fs.writeFileSync` | `APIDACS/src/apidacs/git.ts:79` | `CONFIRMED` |
| `DATA_FLOW` | `scanMode (APIDACS/src/apidacs/lifecycle.ts)` | `stableId` | `APIDACS/src/apidacs/lifecycle.ts:53` | `CONFIRMED` |
| `DATA_FLOW` | `scanMode (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:53` | `CONFIRMED` |
| `DATA_FLOW` | `actor (APIDACS/src/apidacs/lifecycle.ts)` | `registry.transitionFindingState` | `APIDACS/src/apidacs/lifecycle.ts:54` | `CONFIRMED` |
| `DATA_FLOW` | `actor (APIDACS/src/apidacs/lifecycle.ts)` | `evaluateEvidenceFreshness` | `APIDACS/src/apidacs/lifecycle.ts:54` | `CONFIRMED` |
| `DATA_FLOW` | `actor (APIDACS/src/apidacs/lifecycle.ts)` | `registry.recordAuditEvent` | `APIDACS/src/apidacs/lifecycle.ts:54` | `CONFIRMED` |
| `DATA_FLOW` | `actor (APIDACS/src/apidacs/lifecycle.ts)` | `investigateFinding` | `APIDACS/src/apidacs/lifecycle.ts:54` | `CONFIRMED` |
| `DATA_FLOW` | `actor (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:54` | `CONFIRMED` |
| `DATA_FLOW` | `scanId (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:56` | `CONFIRMED` |
| `DATA_FLOW` | `scanId (APIDACS/src/apidacs/lifecycle.ts)` | `insertObservation` | `APIDACS/src/apidacs/lifecycle.ts:56` | `CONFIRMED` |
| `DATA_FLOW` | `scanId (APIDACS/src/apidacs/lifecycle.ts)` | `registry.recordAuditEvent` | `APIDACS/src/apidacs/lifecycle.ts:56` | `CONFIRMED` |
| `DATA_FLOW` | `scanId (APIDACS/src/apidacs/lifecycle.ts)` | `stableId` | `APIDACS/src/apidacs/lifecycle.ts:56` | `CONFIRMED` |
| `DATA_FLOW` | `analysis (APIDACS/src/apidacs/lifecycle.ts)` | `evaluateEvidenceFreshness` | `APIDACS/src/apidacs/lifecycle.ts:58` | `CONFIRMED` |
| `DATA_FLOW` | `diag (APIDACS/src/apidacs/lifecycle.ts)` | `reconcileDiagnostic` | `APIDACS/src/apidacs/lifecycle.ts:111` | `CONFIRMED` |
| `DATA_FLOW` | `diag (APIDACS/src/apidacs/lifecycle.ts)` | `insertObservation` | `APIDACS/src/apidacs/lifecycle.ts:111` | `CONFIRMED` |
| `DATA_FLOW` | `findingId (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:114` | `CONFIRMED` |
| `DATA_FLOW` | `findingId (APIDACS/src/apidacs/lifecycle.ts)` | `stableId` | `APIDACS/src/apidacs/lifecycle.ts:114` | `CONFIRMED` |
| `DATA_FLOW` | `findingId (APIDACS/src/apidacs/lifecycle.ts)` | `insertObservation` | `APIDACS/src/apidacs/lifecycle.ts:114` | `CONFIRMED` |
| `DATA_FLOW` | `findingId (APIDACS/src/apidacs/lifecycle.ts)` | `registry.transitionFindingState` | `APIDACS/src/apidacs/lifecycle.ts:114` | `CONFIRMED` |
| `DATA_FLOW` | `findingId (APIDACS/src/apidacs/lifecycle.ts)` | `observedFindingIds.add` | `APIDACS/src/apidacs/lifecycle.ts:114` | `CONFIRMED` |
| `DATA_FLOW` | `findingId (APIDACS/src/apidacs/lifecycle.ts)` | `queuedForInvestigation.push` | `APIDACS/src/apidacs/lifecycle.ts:114` | `CONFIRMED` |
| `DATA_FLOW` | `findingId (APIDACS/src/apidacs/lifecycle.ts)` | `get` | `APIDACS/src/apidacs/lifecycle.ts:114` | `CONFIRMED` |
| `DATA_FLOW` | `obsId (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:299` | `CONFIRMED` |
| `DATA_FLOW` | `fid (APIDACS/src/apidacs/lifecycle.ts)` | `investigateFinding` | `APIDACS/src/apidacs/lifecycle.ts:352` | `CONFIRMED` |
| `DATA_FLOW` | `fid (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:352` | `CONFIRMED` |
| `DATA_FLOW` | `fid (APIDACS/src/apidacs/lifecycle.ts)` | `get` | `APIDACS/src/apidacs/lifecycle.ts:352` | `CONFIRMED` |
| `DATA_FLOW` | `fid (APIDACS/src/apidacs/lifecycle.ts)` | `registry.transitionFindingState` | `APIDACS/src/apidacs/lifecycle.ts:352` | `CONFIRMED` |
| `DATA_FLOW` | `projectId (APIDACS/src/apidacs/lifecycle.ts)` | `get` | `APIDACS/src/apidacs/lifecycle.ts:400` | `CONFIRMED` |
| `DATA_FLOW` | `projectId (APIDACS/src/apidacs/lifecycle.ts)` | `all` | `APIDACS/src/apidacs/lifecycle.ts:400` | `CONFIRMED` |
| `DATA_FLOW` | `cycleNumber (APIDACS/src/apidacs/lifecycle.ts)` | `String` | `APIDACS/src/apidacs/lifecycle.ts:411` | `CONFIRMED` |
| `DATA_FLOW` | `cycleNumber (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:411` | `CONFIRMED` |
| `DATA_FLOW` | `invId (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:412` | `CONFIRMED` |
| `DATA_FLOW` | `invId (APIDACS/src/apidacs/lifecycle.ts)` | `stableId` | `APIDACS/src/apidacs/lifecycle.ts:412` | `CONFIRMED` |
| `DATA_FLOW` | `directRefs (APIDACS/src/apidacs/lifecycle.ts)` | `JSON.stringify` | `APIDACS/src/apidacs/lifecycle.ts:437` | `CONFIRMED` |
| `DATA_FLOW` | `indirectRefs (APIDACS/src/apidacs/lifecycle.ts)` | `JSON.stringify` | `APIDACS/src/apidacs/lifecycle.ts:438` | `CONFIRMED` |
| `DATA_FLOW` | `confidence (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:462` | `CONFIRMED` |
| `DATA_FLOW` | `impactCategory (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:463` | `CONFIRMED` |
| `DATA_FLOW` | `rationale (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:465` | `CONFIRMED` |
| `DATA_FLOW` | `rationale (APIDACS/src/apidacs/lifecycle.ts)` | `registry.transitionFindingState` | `APIDACS/src/apidacs/lifecycle.ts:465` | `CONFIRMED` |
| `DATA_FLOW` | `actualBehavior (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:466` | `CONFIRMED` |
| `DATA_FLOW` | `dataLifecycleSummary (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:529` | `CONFIRMED` |
| `DATA_FLOW` | `evId1 (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:562` | `CONFIRMED` |
| `DATA_FLOW` | `planId (APIDACS/src/apidacs/lifecycle.ts)` | `get` | `APIDACS/src/apidacs/lifecycle.ts:727` | `CONFIRMED` |
| `DATA_FLOW` | `planId (APIDACS/src/apidacs/lifecycle.ts)` | `stableId` | `APIDACS/src/apidacs/lifecycle.ts:727` | `CONFIRMED` |
| `DATA_FLOW` | `planId (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:727` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (APIDACS/src/apidacs/lifecycle.ts)` | `get` | `APIDACS/src/apidacs/lifecycle.ts:728` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (APIDACS/src/apidacs/lifecycle.ts)` | `all` | `APIDACS/src/apidacs/lifecycle.ts:728` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:728` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (APIDACS/src/apidacs/lifecycle.ts)` | `stableId` | `APIDACS/src/apidacs/lifecycle.ts:728` | `CONFIRMED` |
| `DATA_FLOW` | `symbol (APIDACS/src/apidacs/lifecycle.ts)` | `get` | `APIDACS/src/apidacs/lifecycle.ts:729` | `CONFIRMED` |
| `DATA_FLOW` | `symbol (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:729` | `CONFIRMED` |
| `DATA_FLOW` | `approvalId (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:814` | `CONFIRMED` |
| `DATA_FLOW` | `reopenedCount (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:912` | `CONFIRMED` |
| `DATA_FLOW` | `runId (APIDACS/src/apidacs/lifecycle.ts)` | `stableId` | `APIDACS/src/apidacs/lifecycle.ts:917` | `CONFIRMED` |
| `DATA_FLOW` | `runId (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:917` | `CONFIRMED` |
| `DATA_FLOW` | `regId (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:918` | `CONFIRMED` |
| `DATA_FLOW` | `disposition (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:1007` | `CONFIRMED` |
| `DATA_FLOW` | `disposition (APIDACS/src/apidacs/lifecycle.ts)` | `includes` | `APIDACS/src/apidacs/lifecycle.ts:1007` | `CONFIRMED` |
| `DATA_FLOW` | `classification (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:1008` | `CONFIRMED` |
| `DATA_FLOW` | `closureId (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:1085` | `CONFIRMED` |
| `DATA_FLOW` | `finalRationale (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:1086` | `CONFIRMED` |
| `DATA_FLOW` | `finalRationale (APIDACS/src/apidacs/lifecycle.ts)` | `registry.transitionFindingState` | `APIDACS/src/apidacs/lifecycle.ts:1086` | `CONFIRMED` |
| `DATA_FLOW` | `immutableHash (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:1087` | `CONFIRMED` |
| `DATA_FLOW` | `now (APIDACS/src/apidacs/lifecycle.ts)` | `stableId` | `APIDACS/src/apidacs/lifecycle.ts:1219` | `CONFIRMED` |
| `DATA_FLOW` | `now (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:1219` | `CONFIRMED` |
| `DATA_FLOW` | `now (APIDACS/src/apidacs/lifecycle.ts)` | `insertObservation` | `APIDACS/src/apidacs/lifecycle.ts:1219` | `CONFIRMED` |
| `DATA_FLOW` | `newRegressions (APIDACS/src/apidacs/lifecycle.ts)` | `run` | `APIDACS/src/apidacs/lifecycle.ts:1235` | `CONFIRMED` |
| `DATA_FLOW` | `sumsPath (APIDACS/src/apidacs/packager.ts)` | `fs.existsSync` | `APIDACS/src/apidacs/packager.ts:62` | `CONFIRMED` |
| `DATA_FLOW` | `sumsPath (APIDACS/src/apidacs/packager.ts)` | `fs.readFileSync` | `APIDACS/src/apidacs/packager.ts:62` | `CONFIRMED` |
| `DATA_FLOW` | `cliBundlePath (APIDACS/src/apidacs/packager.ts)` | `fs.existsSync` | `APIDACS/src/apidacs/packager.ts:78` | `CONFIRMED` |
| `DATA_FLOW` | `cliBundlePath (APIDACS/src/apidacs/packager.ts)` | `fs.statSync` | `APIDACS/src/apidacs/packager.ts:78` | `CONFIRMED` |
| `DATA_FLOW` | `seaName (APIDACS/src/apidacs/packager.ts)` | `path.join` | `APIDACS/src/apidacs/packager.ts:82` | `CONFIRMED` |
| `DATA_FLOW` | `nativeSeaBinaryPath (APIDACS/src/apidacs/packager.ts)` | `fs.existsSync` | `APIDACS/src/apidacs/packager.ts:88` | `CONFIRMED` |
| `DATA_FLOW` | `nativeSeaBinaryPath (APIDACS/src/apidacs/packager.ts)` | `fs.statSync` | `APIDACS/src/apidacs/packager.ts:88` | `CONFIRMED` |
| `DATA_FLOW` | `universalZipPath (APIDACS/src/apidacs/packager.ts)` | `fs.existsSync` | `APIDACS/src/apidacs/packager.ts:92` | `CONFIRMED` |
| `DATA_FLOW` | `universalZipPath (APIDACS/src/apidacs/packager.ts)` | `fs.statSync` | `APIDACS/src/apidacs/packager.ts:92` | `CONFIRMED` |
| `DATA_FLOW` | `installerDir (APIDACS/src/apidacs/packager.ts)` | `fs.existsSync` | `APIDACS/src/apidacs/packager.ts:96` | `CONFIRMED` |
| `DATA_FLOW` | `installerDir (APIDACS/src/apidacs/packager.ts)` | `fs.readdirSync` | `APIDACS/src/apidacs/packager.ts:96` | `CONFIRMED` |
| `DATA_FLOW` | `installerDir (APIDACS/src/apidacs/packager.ts)` | `path.join` | `APIDACS/src/apidacs/packager.ts:96` | `CONFIRMED` |
| `DATA_FLOW` | `debPackageName (APIDACS/src/apidacs/packager.ts)` | `Boolean` | `APIDACS/src/apidacs/packager.ts:97` | `CONFIRMED` |
| `DATA_FLOW` | `iconsDir (APIDACS/src/apidacs/packager.ts)` | `path.join` | `APIDACS/src/apidacs/packager.ts:111` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (APIDACS/src/apidacs/packager.ts)` | `path.join` | `APIDACS/src/apidacs/packager.ts:118` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (APIDACS/src/apidacs/packager.ts)` | `fs.existsSync` | `APIDACS/src/apidacs/packager.ts:118` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (APIDACS/src/apidacs/packager.ts)` | `readSha256Sums` | `APIDACS/src/apidacs/packager.ts:118` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (APIDACS/src/apidacs/packager.ts)` | `fs.readdirSync` | `APIDACS/src/apidacs/packager.ts:118` | `CONFIRMED` |
| `DATA_FLOW` | `filename (APIDACS/src/apidacs/packager.ts)` | `path.join` | `APIDACS/src/apidacs/packager.ts:123` | `CONFIRMED` |
| `DATA_FLOW` | `filename (APIDACS/src/apidacs/packager.ts)` | `detectArtifactPlatform` | `APIDACS/src/apidacs/packager.ts:123` | `CONFIRMED` |
| `DATA_FLOW` | `outDir (APIDACS/src/apidacs/packager.ts)` | `ensureDir` | `APIDACS/src/apidacs/packager.ts:195` | `CONFIRMED` |
| `DATA_FLOW` | `outDir (APIDACS/src/apidacs/packager.ts)` | `path.join` | `APIDACS/src/apidacs/packager.ts:195` | `CONFIRMED` |
| `DATA_FLOW` | `outFile (APIDACS/src/apidacs/packager.ts)` | `fs.existsSync` | `APIDACS/src/apidacs/packager.ts:197` | `CONFIRMED` |
| `DATA_FLOW` | `outFile (APIDACS/src/apidacs/packager.ts)` | `fs.statSync` | `APIDACS/src/apidacs/packager.ts:197` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (APIDACS/src/apidacs/packager.ts)` | `loadReleaseConfig` | `APIDACS/src/apidacs/packager.ts:234` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (APIDACS/src/apidacs/packager.ts)` | `path.join` | `APIDACS/src/apidacs/packager.ts:234` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (APIDACS/src/apidacs/packager.ts)` | `safeSpawn` | `APIDACS/src/apidacs/packager.ts:234` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (APIDACS/src/apidacs/packager.ts)` | `buildCliBundleSync` | `APIDACS/src/apidacs/packager.ts:234` | `CONFIRMED` |
| `DATA_FLOW` | `cliPath (APIDACS/src/apidacs/packager.ts)` | `fs.existsSync` | `APIDACS/src/apidacs/packager.ts:235` | `CONFIRMED` |
| `DATA_FLOW` | `cliPath (APIDACS/src/apidacs/packager.ts)` | `fs.readFileSync` | `APIDACS/src/apidacs/packager.ts:235` | `CONFIRMED` |
| `DATA_FLOW` | `rel (APIDACS/src/apidacs/packager.ts)` | `path.join` | `APIDACS/src/apidacs/packager.ts:275` | `CONFIRMED` |
| `DATA_FLOW` | `rel (APIDACS/src/apidacs/packager.ts)` | `zip.file` | `APIDACS/src/apidacs/packager.ts:275` | `CONFIRMED` |
| `DATA_FLOW` | `full (APIDACS/src/apidacs/packager.ts)` | `fs.statSync` | `APIDACS/src/apidacs/packager.ts:276` | `CONFIRMED` |
| `DATA_FLOW` | `full (APIDACS/src/apidacs/packager.ts)` | `fs.readFileSync` | `APIDACS/src/apidacs/packager.ts:276` | `CONFIRMED` |
| `DATA_FLOW` | `full (APIDACS/src/apidacs/packager.ts)` | `fs.existsSync` | `APIDACS/src/apidacs/packager.ts:276` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (APIDACS/src/apidacs/platform.ts)` | `path.relative` | `APIDACS/src/apidacs/platform.ts:37` | `CONFIRMED` |
| `DATA_FLOW` | `absTarget (APIDACS/src/apidacs/platform.ts)` | `path.relative` | `APIDACS/src/apidacs/platform.ts:38` | `CONFIRMED` |
| `DATA_FLOW` | `absBase (APIDACS/src/apidacs/platform.ts)` | `path.resolve` | `APIDACS/src/apidacs/platform.ts:47` | `CONFIRMED` |
| `DATA_FLOW` | `normalized (APIDACS/src/apidacs/platform.ts)` | `update` | `APIDACS/src/apidacs/platform.ts:60` | `CONFIRMED` |
| `DATA_FLOW` | `SCHEMA_VERSION (APIDACS/src/apidacs/registry.ts)` | `get` | `APIDACS/src/apidacs/registry.ts:23` | `CONFIRMED` |
| `DATA_FLOW` | `SCHEMA_VERSION (APIDACS/src/apidacs/registry.ts)` | `run` | `APIDACS/src/apidacs/registry.ts:23` | `CONFIRMED` |
| `DATA_FLOW` | `resolvedRoot (APIDACS/src/apidacs/registry.ts)` | `path.join` | `APIDACS/src/apidacs/registry.ts:30` | `CONFIRMED` |
| `DATA_FLOW` | `apidacsDir (APIDACS/src/apidacs/registry.ts)` | `ensureDir` | `APIDACS/src/apidacs/registry.ts:31` | `CONFIRMED` |
| `DATA_FLOW` | `apidacsDir (APIDACS/src/apidacs/registry.ts)` | `path.join` | `APIDACS/src/apidacs/registry.ts:31` | `CONFIRMED` |
| `DATA_FLOW` | `dir (APIDACS/src/apidacs/registry.ts)` | `path.join` | `APIDACS/src/apidacs/registry.ts:62` | `CONFIRMED` |
| `DATA_FLOW` | `backupDir (APIDACS/src/apidacs/registry.ts)` | `ensureDir` | `APIDACS/src/apidacs/registry.ts:63` | `CONFIRMED` |
| `DATA_FLOW` | `backupDir (APIDACS/src/apidacs/registry.ts)` | `path.join` | `APIDACS/src/apidacs/registry.ts:63` | `CONFIRMED` |
| `DATA_FLOW` | `target (APIDACS/src/apidacs/registry.ts)` | `fs.copyFileSync` | `APIDACS/src/apidacs/registry.ts:66` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (APIDACS/src/apidacs/registry.ts)` | `path.basename` | `APIDACS/src/apidacs/registry.ts:549` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (APIDACS/src/apidacs/registry.ts)` | `run` | `APIDACS/src/apidacs/registry.ts:549` | `CONFIRMED` |
| `DATA_FLOW` | `projName (APIDACS/src/apidacs/registry.ts)` | `run` | `APIDACS/src/apidacs/registry.ts:563` | `CONFIRMED` |
| `DATA_FLOW` | `id (APIDACS/src/apidacs/registry.ts)` | `get` | `APIDACS/src/apidacs/registry.ts:594` | `CONFIRMED` |
| `DATA_FLOW` | `id (APIDACS/src/apidacs/registry.ts)` | `run` | `APIDACS/src/apidacs/registry.ts:594` | `CONFIRMED` |
| `DATA_FLOW` | `current (APIDACS/src/apidacs/registry.ts)` | `stableId` | `APIDACS/src/apidacs/registry.ts:616` | `CONFIRMED` |
| `DATA_FLOW` | `current (APIDACS/src/apidacs/registry.ts)` | `run` | `APIDACS/src/apidacs/registry.ts:616` | `CONFIRMED` |
| `DATA_FLOW` | `now (APIDACS/src/apidacs/registry.ts)` | `run` | `APIDACS/src/apidacs/registry.ts:622` | `CONFIRMED` |
| `DATA_FLOW` | `now (APIDACS/src/apidacs/registry.ts)` | `stableId` | `APIDACS/src/apidacs/registry.ts:622` | `CONFIRMED` |
| `DATA_FLOW` | `histId (APIDACS/src/apidacs/registry.ts)` | `run` | `APIDACS/src/apidacs/registry.ts:626` | `CONFIRMED` |
| `DATA_FLOW` | `fn (APIDACS/src/apidacs/registry.ts)` | `fn` | `APIDACS/src/apidacs/registry.ts:731` | `CONFIRMED` |
| `DATA_FLOW` | `DEFAULT_RELEASE_CONFIG (APIDACS/src/apidacs/release-config.ts)` | `validateAndNormalizeReleaseConfig` | `APIDACS/src/apidacs/release-config.ts:30` | `CONFIRMED` |
| `DATA_FLOW` | `versionRaw (APIDACS/src/apidacs/release-config.ts)` | `test` | `APIDACS/src/apidacs/release-config.ts:56` | `CONFIRMED` |
| `DATA_FLOW` | `maintainerEmail (APIDACS/src/apidacs/release-config.ts)` | `test` | `APIDACS/src/apidacs/release-config.ts:62` | `CONFIRMED` |
| `DATA_FLOW` | `bundleId (APIDACS/src/apidacs/release-config.ts)` | `test` | `APIDACS/src/apidacs/release-config.ts:67` | `CONFIRMED` |
| `DATA_FLOW` | `repository (APIDACS/src/apidacs/release-config.ts)` | `test` | `APIDACS/src/apidacs/release-config.ts:72` | `CONFIRMED` |
| `DATA_FLOW` | `parsed (APIDACS/src/apidacs/release-config.ts)` | `validateAndNormalizeReleaseConfig` | `APIDACS/src/apidacs/release-config.ts:108` | `CONFIRMED` |
| `DATA_FLOW` | `current (APIDACS/src/apidacs/release-config.ts)` | `validateAndNormalizeReleaseConfig` | `APIDACS/src/apidacs/release-config.ts:119` | `CONFIRMED` |
| `DATA_FLOW` | `normalized (APIDACS/src/apidacs/release-config.ts)` | `JSON.stringify` | `APIDACS/src/apidacs/release-config.ts:120` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (APIDACS/src/apidacs/release-config.ts)` | `fs.existsSync` | `APIDACS/src/apidacs/release-config.ts:121` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (APIDACS/src/apidacs/release-config.ts)` | `fs.readFileSync` | `APIDACS/src/apidacs/release-config.ts:121` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (APIDACS/src/apidacs/release-config.ts)` | `path.dirname` | `APIDACS/src/apidacs/release-config.ts:121` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (APIDACS/src/apidacs/release-config.ts)` | `fs.writeFileSync` | `APIDACS/src/apidacs/release-config.ts:121` | `CONFIRMED` |
| `DATA_FLOW` | `dir (APIDACS/src/apidacs/selftest.ts)` | `path.join` | `APIDACS/src/apidacs/selftest.ts:29` | `CONFIRMED` |
| `DATA_FLOW` | `dir (APIDACS/src/apidacs/selftest.ts)` | `fn` | `APIDACS/src/apidacs/selftest.ts:29` | `CONFIRMED` |
| `DATA_FLOW` | `dir (APIDACS/src/apidacs/selftest.ts)` | `fs.rmSync` | `APIDACS/src/apidacs/selftest.ts:29` | `CONFIRMED` |
| `DATA_FLOW` | `dir (APIDACS/src/apidacs/selftest.ts)` | `engine.runFullScanAndLifecycle` | `APIDACS/src/apidacs/selftest.ts:29` | `CONFIRMED` |
| `DATA_FLOW` | `dir (APIDACS/src/apidacs/selftest.ts)` | `reg.ensureProject` | `APIDACS/src/apidacs/selftest.ts:29` | `CONFIRMED` |
| `DATA_FLOW` | `dir (APIDACS/src/apidacs/selftest.ts)` | `engine.verifyFinding` | `APIDACS/src/apidacs/selftest.ts:29` | `CONFIRMED` |
| `DATA_FLOW` | `dir (APIDACS/src/apidacs/selftest.ts)` | `generateAllMarkdownDocs` | `APIDACS/src/apidacs/selftest.ts:29` | `CONFIRMED` |
| `DATA_FLOW` | `dir (APIDACS/src/apidacs/selftest.ts)` | `validateDocumentationConsistency` | `APIDACS/src/apidacs/selftest.ts:29` | `CONFIRMED` |
| `DATA_FLOW` | `dir (APIDACS/src/apidacs/selftest.ts)` | `getDocsDir` | `APIDACS/src/apidacs/selftest.ts:29` | `CONFIRMED` |
| `DATA_FLOW` | `dir (APIDACS/src/apidacs/selftest.ts)` | `engine.evaluateCompliance` | `APIDACS/src/apidacs/selftest.ts:29` | `CONFIRMED` |
| `DATA_FLOW` | `target (APIDACS/src/apidacs/selftest.ts)` | `path.dirname` | `APIDACS/src/apidacs/selftest.ts:32` | `CONFIRMED` |
| `DATA_FLOW` | `target (APIDACS/src/apidacs/selftest.ts)` | `fs.writeFileSync` | `APIDACS/src/apidacs/selftest.ts:32` | `CONFIRMED` |
| `DATA_FLOW` | `fid (APIDACS/src/apidacs/selftest.ts)` | `engine.closeFinding` | `APIDACS/src/apidacs/selftest.ts:388` | `CONFIRMED` |
| `DATA_FLOW` | `fid (APIDACS/src/apidacs/selftest.ts)` | `engine.createRemediationPlan` | `APIDACS/src/apidacs/selftest.ts:388` | `CONFIRMED` |
| `DATA_FLOW` | `fid (APIDACS/src/apidacs/selftest.ts)` | `engine.verifyFinding` | `APIDACS/src/apidacs/selftest.ts:388` | `CONFIRMED` |
| `DATA_FLOW` | `reg (APIDACS/src/apidacs/selftest.ts)` | `generateAllMarkdownDocs` | `APIDACS/src/apidacs/selftest.ts:482` | `CONFIRMED` |
| `DATA_FLOW` | `reg (APIDACS/src/apidacs/selftest.ts)` | `validateDocumentationConsistency` | `APIDACS/src/apidacs/selftest.ts:482` | `CONFIRMED` |
| `DATA_FLOW` | `data (APIDACS/src/components/AcceptanceView.tsx)` | `setSuite` | `APIDACS/src/components/AcceptanceView.tsx:13` | `CONFIRMED` |
| `DATA_FLOW` | `q (APIDACS/src/components/ArchitectureView.tsx)` | `includes` | `APIDACS/src/components/ArchitectureView.tsx:90` | `CONFIRMED` |
| `DATA_FLOW` | `payloadStr (APIDACS/src/components/ChatView.tsx)` | `JSON.parse` | `APIDACS/src/components/ChatView.tsx:120` | `CONFIRMED` |
| `DATA_FLOW` | `msg (APIDACS/src/components/ChatView.tsx)` | `setErrorMsg` | `APIDACS/src/components/ChatView.tsx:134` | `CONFIRMED` |
| `DATA_FLOW` | `nextRole (APIDACS/src/components/ChatView.tsx)` | `setSelectedRoleId` | `APIDACS/src/components/ChatView.tsx:196` | `CONFIRMED` |
| `DATA_FLOW` | `q (APIDACS/src/components/FindingsView.tsx)` | `includes` | `APIDACS/src/components/FindingsView.tsx:41` | `CONFIRMED` |
| `DATA_FLOW` | `data (APIDACS/src/components/FindingsView.tsx)` | `setDetail` | `APIDACS/src/components/FindingsView.tsx:95` | `CONFIRMED` |
| `DATA_FLOW` | `distDir (APIDACS/vite.config.ts)` | `path.resolve` | `APIDACS/vite.config.ts:22` | `CONFIRMED` |
| `DATA_FLOW` | `distDir (APIDACS/vite.config.ts)` | `fs.existsSync` | `APIDACS/vite.config.ts:22` | `CONFIRMED` |
| `DATA_FLOW` | `srcAssets (APIDACS/vite.config.ts)` | `fs.existsSync` | `APIDACS/vite.config.ts:23` | `CONFIRMED` |
| `DATA_FLOW` | `srcAssets (APIDACS/vite.config.ts)` | `fs.cpSync` | `APIDACS/vite.config.ts:23` | `CONFIRMED` |
| `DATA_FLOW` | `distAssets (APIDACS/vite.config.ts)` | `fs.cpSync` | `APIDACS/vite.config.ts:24` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/scripts/build-cli.mjs` | `esbuild` | `APIDACS/scripts/build-cli.mjs:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/scripts/build-cli.mjs` | `node:fs` | `APIDACS/scripts/build-cli.mjs:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/scripts/build-cli.mjs` | `node:path` | `APIDACS/scripts/build-cli.mjs:3` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/scripts/build-cli.mjs` | `node:url` | `APIDACS/scripts/build-cli.mjs:4` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/scripts/build-installers.mjs` | `node:fs` | `APIDACS/scripts/build-installers.mjs:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/scripts/build-installers.mjs` | `node:path` | `APIDACS/scripts/build-installers.mjs:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/scripts/build-installers.mjs` | `node:child_process` | `APIDACS/scripts/build-installers.mjs:3` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/scripts/build-installers.mjs` | `node:url` | `APIDACS/scripts/build-installers.mjs:4` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/scripts/build-installers.mjs` | `jszip` | `APIDACS/scripts/build-installers.mjs:5` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/scripts/build-release.mjs` | `node:crypto` | `APIDACS/scripts/build-release.mjs:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/scripts/build-release.mjs` | `node:fs` | `APIDACS/scripts/build-release.mjs:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/scripts/build-release.mjs` | `node:path` | `APIDACS/scripts/build-release.mjs:3` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/scripts/build-release.mjs` | `node:child_process` | `APIDACS/scripts/build-release.mjs:4` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/scripts/build-release.mjs` | `node:url` | `APIDACS/scripts/build-release.mjs:5` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/scripts/build-release.mjs` | `jszip` | `APIDACS/scripts/build-release.mjs:6` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/scripts/build-sea.mjs` | `node:fs` | `APIDACS/scripts/build-sea.mjs:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/scripts/build-sea.mjs` | `node:path` | `APIDACS/scripts/build-sea.mjs:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/scripts/build-sea.mjs` | `node:child_process` | `APIDACS/scripts/build-sea.mjs:3` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/scripts/build-sea.mjs` | `node:url` | `APIDACS/scripts/build-sea.mjs:4` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/server.ts` | `express` | `APIDACS/server.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/server.ts` | `node:fs` | `APIDACS/server.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/server.ts` | `node:path` | `APIDACS/server.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/server.ts` | `vite` | `APIDACS/server.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/server.ts` | `APIDACS/src/apidacs/docs.ts` | `APIDACS/server.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/server.ts` | `APIDACS/src/apidacs/gemini-chat.ts` | `APIDACS/server.ts:12` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/server.ts` | `APIDACS/src/apidacs/git.ts` | `APIDACS/server.ts:20` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/server.ts` | `APIDACS/src/apidacs/lifecycle.ts` | `APIDACS/server.ts:21` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/server.ts` | `APIDACS/src/apidacs/packager.ts` | `APIDACS/server.ts:22` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/server.ts` | `APIDACS/src/apidacs/platform.ts` | `APIDACS/server.ts:29` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/server.ts` | `APIDACS/src/apidacs/release-config.ts` | `APIDACS/server.ts:30` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/server.ts` | `APIDACS/src/apidacs/registry.ts` | `APIDACS/server.ts:31` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/server.ts` | `APIDACS/src/apidacs/selftest.ts` | `APIDACS/server.ts:32` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/server.ts` | `APIDACS/src/apidacs/types.ts` | `APIDACS/server.ts:33` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/App.tsx` | `lucide-react` | `APIDACS/src/App.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/App.tsx` | `react` | `APIDACS/src/App.tsx:13` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/App.tsx` | `APIDACS/src/components/AcceptanceView.tsx` | `APIDACS/src/App.tsx:14` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/App.tsx` | `APIDACS/src/components/ArchitectureView.tsx` | `APIDACS/src/App.tsx:15` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/App.tsx` | `APIDACS/src/components/DocsView.tsx` | `APIDACS/src/App.tsx:16` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/App.tsx` | `APIDACS/src/components/ExecutablesView.tsx` | `APIDACS/src/App.tsx:17` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/App.tsx` | `APIDACS/src/components/FindingsView.tsx` | `APIDACS/src/App.tsx:18` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/App.tsx` | `APIDACS/src/components/OverviewView.tsx` | `APIDACS/src/App.tsx:19` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/App.tsx` | `APIDACS/src/types/apidacs.ts` | `APIDACS/src/App.tsx:20` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/analyzer.ts` | `node:fs` | `APIDACS/src/apidacs/analyzer.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/analyzer.ts` | `node:path` | `APIDACS/src/apidacs/analyzer.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/analyzer.ts` | `@babel/parser` | `APIDACS/src/apidacs/analyzer.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/analyzer.ts` | `APIDACS/src/apidacs/platform.ts` | `APIDACS/src/apidacs/analyzer.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/analyzer.ts` | `APIDACS/src/apidacs/types.ts` | `APIDACS/src/apidacs/analyzer.ts:10` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/cli-entry.ts` | `APIDACS/src/apidacs/cli.ts` | `APIDACS/src/apidacs/cli-entry.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/cli.ts` | `node:fs` | `APIDACS/src/apidacs/cli.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/cli.ts` | `node:http` | `APIDACS/src/apidacs/cli.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/cli.ts` | `node:path` | `APIDACS/src/apidacs/cli.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/cli.ts` | `APIDACS/src/apidacs/docs.ts` | `APIDACS/src/apidacs/cli.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/cli.ts` | `APIDACS/src/apidacs/git.ts` | `APIDACS/src/apidacs/cli.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/cli.ts` | `APIDACS/src/apidacs/lifecycle.ts` | `APIDACS/src/apidacs/cli.ts:6` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/cli.ts` | `APIDACS/src/apidacs/platform.ts` | `APIDACS/src/apidacs/cli.ts:7` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/cli.ts` | `APIDACS/src/apidacs/registry.ts` | `APIDACS/src/apidacs/cli.ts:8` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/cli.ts` | `APIDACS/src/apidacs/selftest.ts` | `APIDACS/src/apidacs/cli.ts:9` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/cli.ts` | `APIDACS/src/apidacs/types.ts` | `APIDACS/src/apidacs/cli.ts:10` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/docs.ts` | `node:fs` | `APIDACS/src/apidacs/docs.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/docs.ts` | `node:path` | `APIDACS/src/apidacs/docs.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/docs.ts` | `APIDACS/src/apidacs/platform.ts` | `APIDACS/src/apidacs/docs.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/docs.ts` | `APIDACS/src/apidacs/registry.ts` | `APIDACS/src/apidacs/docs.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/gemini-chat.ts` | `@google/genai` | `APIDACS/src/apidacs/gemini-chat.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/git.ts` | `node:fs` | `APIDACS/src/apidacs/git.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/git.ts` | `node:path` | `APIDACS/src/apidacs/git.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/git.ts` | `APIDACS/src/apidacs/platform.ts` | `APIDACS/src/apidacs/git.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/lifecycle.ts` | `node:crypto` | `APIDACS/src/apidacs/lifecycle.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/lifecycle.ts` | `APIDACS/src/apidacs/analyzer.ts` | `APIDACS/src/apidacs/lifecycle.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/lifecycle.ts` | `APIDACS/src/apidacs/git.ts` | `APIDACS/src/apidacs/lifecycle.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/lifecycle.ts` | `APIDACS/src/apidacs/platform.ts` | `APIDACS/src/apidacs/lifecycle.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/lifecycle.ts` | `APIDACS/src/apidacs/registry.ts` | `APIDACS/src/apidacs/lifecycle.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/lifecycle.ts` | `APIDACS/src/apidacs/types.ts` | `APIDACS/src/apidacs/lifecycle.ts:6` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/packager.ts` | `node:crypto` | `APIDACS/src/apidacs/packager.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/packager.ts` | `node:fs` | `APIDACS/src/apidacs/packager.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/packager.ts` | `node:path` | `APIDACS/src/apidacs/packager.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/packager.ts` | `jszip` | `APIDACS/src/apidacs/packager.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/packager.ts` | `APIDACS/src/apidacs/git.ts` | `APIDACS/src/apidacs/packager.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/packager.ts` | `APIDACS/src/apidacs/platform.ts` | `APIDACS/src/apidacs/packager.ts:6` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/packager.ts` | `APIDACS/src/apidacs/release-config.ts` | `APIDACS/src/apidacs/packager.ts:7` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/platform.ts` | `node:crypto` | `APIDACS/src/apidacs/platform.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/platform.ts` | `node:fs` | `APIDACS/src/apidacs/platform.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/platform.ts` | `node:os` | `APIDACS/src/apidacs/platform.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/platform.ts` | `node:path` | `APIDACS/src/apidacs/platform.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/platform.ts` | `node:child_process` | `APIDACS/src/apidacs/platform.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/registry.ts` | `node:fs` | `APIDACS/src/apidacs/registry.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/registry.ts` | `node:path` | `APIDACS/src/apidacs/registry.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/registry.ts` | `node:sqlite` | `APIDACS/src/apidacs/registry.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/registry.ts` | `APIDACS/src/apidacs/platform.ts` | `APIDACS/src/apidacs/registry.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/registry.ts` | `APIDACS/src/apidacs/types.ts` | `APIDACS/src/apidacs/registry.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/release-config.ts` | `node:fs` | `APIDACS/src/apidacs/release-config.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/release-config.ts` | `node:path` | `APIDACS/src/apidacs/release-config.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/release-config.ts` | `APIDACS/src/apidacs/platform.ts` | `APIDACS/src/apidacs/release-config.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/selftest.ts` | `node:fs` | `APIDACS/src/apidacs/selftest.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/selftest.ts` | `node:os` | `APIDACS/src/apidacs/selftest.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/selftest.ts` | `node:path` | `APIDACS/src/apidacs/selftest.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/selftest.ts` | `APIDACS/src/apidacs/docs.ts` | `APIDACS/src/apidacs/selftest.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/selftest.ts` | `APIDACS/src/apidacs/lifecycle.ts` | `APIDACS/src/apidacs/selftest.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/selftest.ts` | `APIDACS/src/apidacs/registry.ts` | `APIDACS/src/apidacs/selftest.ts:6` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/apidacs/selftest.ts` | `APIDACS/src/apidacs/types.ts` | `APIDACS/src/apidacs/selftest.ts:7` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/components/AcceptanceView.tsx` | `lucide-react` | `APIDACS/src/components/AcceptanceView.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/components/AcceptanceView.tsx` | `react` | `APIDACS/src/components/AcceptanceView.tsx:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/components/AcceptanceView.tsx` | `APIDACS/src/types/apidacs.ts` | `APIDACS/src/components/AcceptanceView.tsx:3` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/components/ArchitectureView.tsx` | `lucide-react` | `APIDACS/src/components/ArchitectureView.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/components/ArchitectureView.tsx` | `react` | `APIDACS/src/components/ArchitectureView.tsx:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/components/ChatView.tsx` | `lucide-react` | `APIDACS/src/components/ChatView.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/components/ChatView.tsx` | `react` | `APIDACS/src/components/ChatView.tsx:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/components/ChatView.tsx` | `APIDACS/src/types/apidacs.ts` | `APIDACS/src/components/ChatView.tsx:3` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/components/DocsView.tsx` | `lucide-react` | `APIDACS/src/components/DocsView.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/components/DocsView.tsx` | `react` | `APIDACS/src/components/DocsView.tsx:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/components/ExecutablesView.tsx` | `lucide-react` | `APIDACS/src/components/ExecutablesView.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/components/ExecutablesView.tsx` | `react` | `APIDACS/src/components/ExecutablesView.tsx:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/components/ExecutablesView.tsx` | `APIDACS/src/types/apidacs.ts` | `APIDACS/src/components/ExecutablesView.tsx:3` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/components/FindingsView.tsx` | `lucide-react` | `APIDACS/src/components/FindingsView.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/components/FindingsView.tsx` | `react` | `APIDACS/src/components/FindingsView.tsx:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/components/FindingsView.tsx` | `APIDACS/src/types/apidacs.ts` | `APIDACS/src/components/FindingsView.tsx:3` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/components/OverviewView.tsx` | `lucide-react` | `APIDACS/src/components/OverviewView.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/components/OverviewView.tsx` | `APIDACS/src/types/apidacs.ts` | `APIDACS/src/components/OverviewView.tsx:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/main.tsx` | `react-dom/client` | `APIDACS/src/main.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/main.tsx` | `APIDACS/src/App.tsx` | `APIDACS/src/main.tsx:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/src/main.tsx` | `APIDACS/src/index.css` | `APIDACS/src/main.tsx:3` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/vite.config.ts` | `@tailwindcss/vite` | `APIDACS/vite.config.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/vite.config.ts` | `@vitejs/plugin-react` | `APIDACS/vite.config.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/vite.config.ts` | `fs` | `APIDACS/vite.config.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/vite.config.ts` | `path` | `APIDACS/vite.config.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `APIDACS/vite.config.ts` | `vite` | `APIDACS/vite.config.ts:5` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadConfig()` | `path.join()` | `APIDACS/scripts/build-release.mjs:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadConfig()` | `fs.existsSync()` | `APIDACS/scripts/build-release.mjs:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadConfig()` | `JSON.parse()` | `APIDACS/scripts/build-release.mjs:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadConfig()` | `fs.readFileSync()` | `APIDACS/scripts/build-release.mjs:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `sha256File()` | `crypto.createHash()` | `APIDACS/scripts/build-release.mjs:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `sha256File()` | `hash.update()` | `APIDACS/scripts/build-release.mjs:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `sha256File()` | `fs.readFileSync()` | `APIDACS/scripts/build-release.mjs:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `sha256File()` | `hash.digest()` | `APIDACS/scripts/build-release.mjs:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `writeAtomic()` | `fs.writeFileSync()` | `APIDACS/scripts/build-release.mjs:37` | `CONFIRMED` |
| `FUNCTION_CALL` | `writeAtomic()` | `fs.renameSync()` | `APIDACS/scripts/build-release.mjs:37` | `CONFIRMED` |
| `FUNCTION_CALL` | `addOptionalIcons()` | `fs.existsSync()` | `APIDACS/scripts/build-release.mjs:99` | `CONFIRMED` |
| `FUNCTION_CALL` | `addOptionalIcons()` | `path.join()` | `APIDACS/scripts/build-release.mjs:99` | `CONFIRMED` |
| `FUNCTION_CALL` | `addOptionalIcons()` | `list.push()` | `APIDACS/scripts/build-release.mjs:99` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildZipArchive()` | `path.join()` | `APIDACS/scripts/build-release.mjs:107` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildZipArchive()` | `fs.existsSync()` | `APIDACS/scripts/build-release.mjs:107` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildZipArchive()` | `rel.endsWith()` | `APIDACS/scripts/build-release.mjs:107` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildZipArchive()` | `rel.startsWith()` | `APIDACS/scripts/build-release.mjs:107` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildZipArchive()` | `zip.file()` | `APIDACS/scripts/build-release.mjs:107` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildZipArchive()` | `fs.readFileSync()` | `APIDACS/scripts/build-release.mjs:107` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildZipArchive()` | `zip.generateAsync()` | `APIDACS/scripts/build-release.mjs:107` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildZipArchive()` | `writeAtomic()` | `APIDACS/scripts/build-release.mjs:107` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureDemoWorkspace()` | `fs.existsSync()` | `APIDACS/server.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureDemoWorkspace()` | `ensureDir()` | `APIDACS/server.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureDemoWorkspace()` | `path.join()` | `APIDACS/server.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureDemoWorkspace()` | `fs.writeFileSync()` | `APIDACS/server.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `getActiveRoot()` | `ensureDemoWorkspace()` | `APIDACS/server.ts:112` | `CONFIRMED` |
| `FUNCTION_CALL` | `withRegistry()` | `getActiveRoot()` | `APIDACS/server.ts:116` | `CONFIRMED` |
| `FUNCTION_CALL` | `withRegistry()` | `fn()` | `APIDACS/server.ts:116` | `CONFIRMED` |
| `FUNCTION_CALL` | `withRegistry()` | `reg.close()` | `APIDACS/server.ts:116` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `withRegistry()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `reg.ensureProject()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `get()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `reg.db.prepare()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.runFullScanAndLifecycle()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `generateAllMarkdownDocs()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `express()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `app.use()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `express.json()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `app.get()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.evaluateCompliance()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.getFindingSummaries()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `all()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `getGitStatus()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `getCrossPlatformArtifactsInfo()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `res.json()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `json()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `res.status()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `app.post()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `Boolean()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `includes()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `Object.values()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `loadReleaseConfig()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `reg.setEnforcementMode()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `find()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.investigateFinding()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `String()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.setDisposition()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.createRemediationPlan()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `req.body.approver.trim()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.approveRemediationPlan()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.verifyFinding()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.closeFinding()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `req.body.reason.trim()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.reopenFinding()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `rows.map()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `safeJsonParse()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `trim()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.analyzeChangeImpact()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `toISOString()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `stableId()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `run()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `getDocsDir()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `validateDocumentationConsistency()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `MANDATORY_DOC_FILES.map()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `path.join()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `fs.existsSync()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `fs.statSync()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `MANDATORY_DOC_FILES.includes()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `resolveContainedPath()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `fs.readFileSync()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `Object.keys()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `runSelfTestSuite()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `buildCliBundleSync()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `createDistributionZipBuffer()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `res.setHeader()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `res.send()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `buildInstallersSync()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `res.sendFile()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `buildReleasePackagesSync()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `filename.includes()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `filename.startsWith()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `isFile()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `filename.endsWith()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `saveReleaseConfig()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `GEMINI_ROLE_PRESETS.map()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `req.body.message.trim()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `resolveChatModel()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `Array.isArray()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `join()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `map()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `findings.slice()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `streamGeminiChat()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `res.write()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `JSON.stringify()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `res.end()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `formatGeminiError()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `createViteServer()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `app.listen()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `console.log()` | `APIDACS/server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `useState()` | `APIDACS/src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `localStorage.getItem()` | `APIDACS/src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `useEffect()` | `APIDACS/src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `root.classList.add()` | `APIDACS/src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `root.classList.remove()` | `APIDACS/src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `localStorage.setItem()` | `APIDACS/src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `useCallback()` | `APIDACS/src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setError()` | `APIDACS/src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `Promise.all()` | `APIDACS/src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `fetch()` | `APIDACS/src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `ovRes.json()` | `APIDACS/src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `fndRes.json()` | `APIDACS/src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setOverview()` | `APIDACS/src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setFindings()` | `APIDACS/src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setLoading()` | `APIDACS/src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `loadData()` | `APIDACS/src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setScanning()` | `APIDACS/src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `JSON.stringify()` | `APIDACS/src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `NAV_ITEMS.find()` | `APIDACS/src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `NAV_ITEMS.map()` | `APIDACS/src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setSection()` | `APIDACS/src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setTheme()` | `APIDACS/src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunScan()` | `setScanning()` | `APIDACS/src/App.tsx:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunScan()` | `fetch()` | `APIDACS/src/App.tsx:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunScan()` | `JSON.stringify()` | `APIDACS/src/App.tsx:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunScan()` | `loadData()` | `APIDACS/src/App.tsx:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleModeChange()` | `fetch()` | `APIDACS/src/App.tsx:98` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleModeChange()` | `JSON.stringify()` | `APIDACS/src/App.tsx:98` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleModeChange()` | `loadData()` | `APIDACS/src/App.tsx:98` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSwitchWorkspace()` | `fetch()` | `APIDACS/src/App.tsx:107` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSwitchWorkspace()` | `JSON.stringify()` | `APIDACS/src/App.tsx:107` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSwitchWorkspace()` | `loadData()` | `APIDACS/src/App.tsx:107` | `CONFIRMED` |
| `FUNCTION_CALL` | `walkAst()` | `Array.isArray()` | `APIDACS/src/apidacs/analyzer.ts:85` | `CONFIRMED` |
| `FUNCTION_CALL` | `walkAst()` | `walkAst()` | `APIDACS/src/apidacs/analyzer.ts:85` | `CONFIRMED` |
| `FUNCTION_CALL` | `walkAst()` | `visitor()` | `APIDACS/src/apidacs/analyzer.ts:85` | `CONFIRMED` |
| `FUNCTION_CALL` | `walkAst()` | `Object.keys()` | `APIDACS/src/apidacs/analyzer.ts:85` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCalleeName()` | `getCalleeName()` | `APIDACS/src/apidacs/analyzer.ts:105` | `CONFIRMED` |
| `FUNCTION_CALL` | `isLoggingCall()` | `test()` | `APIDACS/src/apidacs/analyzer.ts:122` | `CONFIRMED` |
| `FUNCTION_CALL` | `detectLanguage()` | `toLowerCase()` | `APIDACS/src/apidacs/analyzer.ts:129` | `CONFIRMED` |
| `FUNCTION_CALL` | `detectLanguage()` | `path.extname()` | `APIDACS/src/apidacs/analyzer.ts:129` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadGitIgnorePatterns()` | `path.join()` | `APIDACS/src/apidacs/analyzer.ts:153` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadGitIgnorePatterns()` | `fs.existsSync()` | `APIDACS/src/apidacs/analyzer.ts:153` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadGitIgnorePatterns()` | `filter()` | `APIDACS/src/apidacs/analyzer.ts:153` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadGitIgnorePatterns()` | `map()` | `APIDACS/src/apidacs/analyzer.ts:153` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadGitIgnorePatterns()` | `split()` | `APIDACS/src/apidacs/analyzer.ts:153` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadGitIgnorePatterns()` | `fs.readFileSync()` | `APIDACS/src/apidacs/analyzer.ts:153` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadGitIgnorePatterns()` | `l.trim()` | `APIDACS/src/apidacs/analyzer.ts:153` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadGitIgnorePatterns()` | `l.startsWith()` | `APIDACS/src/apidacs/analyzer.ts:153` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `relPath.split()` | `APIDACS/src/apidacs/analyzer.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `DEFAULT_IGNORE_DIRS.has()` | `APIDACS/src/apidacs/analyzer.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `replace()` | `APIDACS/src/apidacs/analyzer.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `pat.replace()` | `APIDACS/src/apidacs/analyzer.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `relPath.startsWith()` | `APIDACS/src/apidacs/analyzer.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `parts.includes()` | `APIDACS/src/apidacs/analyzer.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `clean.startsWith()` | `APIDACS/src/apidacs/analyzer.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `relPath.endsWith()` | `APIDACS/src/apidacs/analyzer.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `clean.slice()` | `APIDACS/src/apidacs/analyzer.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `path.resolve()` | `APIDACS/src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `loadGitIgnorePatterns()` | `APIDACS/src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `fs.readdirSync()` | `APIDACS/src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `entries.sort()` | `APIDACS/src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `a.name.localeCompare()` | `APIDACS/src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `path.join()` | `APIDACS/src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `toCanonicalRelativePath()` | `APIDACS/src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `isIgnoredByPattern()` | `APIDACS/src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `entry.isDirectory()` | `APIDACS/src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `recurse()` | `APIDACS/src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `entry.isFile()` | `APIDACS/src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `toLowerCase()` | `APIDACS/src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `path.extname()` | `APIDACS/src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `CODE_EXTENSIONS.has()` | `APIDACS/src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `collected.push()` | `APIDACS/src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `fs.readdirSync()` | `APIDACS/src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `entries.sort()` | `APIDACS/src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `a.name.localeCompare()` | `APIDACS/src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `path.join()` | `APIDACS/src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `toCanonicalRelativePath()` | `APIDACS/src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `isIgnoredByPattern()` | `APIDACS/src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `entry.isDirectory()` | `APIDACS/src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `recurse()` | `APIDACS/src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `entry.isFile()` | `APIDACS/src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `toLowerCase()` | `APIDACS/src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `path.extname()` | `APIDACS/src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `CODE_EXTENSIONS.has()` | `APIDACS/src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `collected.push()` | `APIDACS/src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveImportTarget()` | `specifier.startsWith()` | `APIDACS/src/apidacs/analyzer.ts:217` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveImportTarget()` | `path.posix.dirname()` | `APIDACS/src/apidacs/analyzer.ts:217` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveImportTarget()` | `path.posix.normalize()` | `APIDACS/src/apidacs/analyzer.ts:217` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveImportTarget()` | `path.posix.join()` | `APIDACS/src/apidacs/analyzer.ts:217` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveImportTarget()` | `joined.replace()` | `APIDACS/src/apidacs/analyzer.ts:217` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveImportTarget()` | `allRelPaths.has()` | `APIDACS/src/apidacs/analyzer.ts:217` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `visited.add()` | `APIDACS/src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `stack.add()` | `APIDACS/src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `pathList.push()` | `APIDACS/src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `adjacency.get()` | `APIDACS/src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `visited.has()` | `APIDACS/src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `dfs()` | `APIDACS/src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `stack.has()` | `APIDACS/src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `pathList.indexOf()` | `APIDACS/src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `pathList.slice()` | `APIDACS/src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `join()` | `APIDACS/src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `sort()` | `APIDACS/src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `cycle.slice()` | `APIDACS/src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `seenSignatures.has()` | `APIDACS/src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `seenSignatures.add()` | `APIDACS/src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `cycles.push()` | `APIDACS/src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `pathList.pop()` | `APIDACS/src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `stack.delete()` | `APIDACS/src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `adjacency.keys()` | `APIDACS/src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `visited.add()` | `APIDACS/src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `stack.add()` | `APIDACS/src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `pathList.push()` | `APIDACS/src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `adjacency.get()` | `APIDACS/src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `visited.has()` | `APIDACS/src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `dfs()` | `APIDACS/src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `stack.has()` | `APIDACS/src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `pathList.indexOf()` | `APIDACS/src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `pathList.slice()` | `APIDACS/src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `join()` | `APIDACS/src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `sort()` | `APIDACS/src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `cycle.slice()` | `APIDACS/src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `seenSignatures.has()` | `APIDACS/src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `seenSignatures.add()` | `APIDACS/src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `cycles.push()` | `APIDACS/src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `pathList.pop()` | `APIDACS/src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `stack.delete()` | `APIDACS/src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `path.resolve()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `toISOString()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `discoverSourceFiles()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `toCanonicalRelativePath()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `allRelPaths.add()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fs.readFileSync()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileContentMap.set()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `hashNormalizedContent()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `content.split()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `toLowerCase()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `path.extname()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `test()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `relPath.includes()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `relPath.endsWith()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `relPath.startsWith()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `content.includes()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `files.push()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `stableId()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `detectLanguage()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `Buffer.byteLength()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileContentMap.get()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `lines.forEach()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `lineText.match()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `diagnostics.push()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `lineText.trim()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `analyzePythonFile()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `parse()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `exportedSymbolsByFile.set()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileAdjacency.has()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileAdjacency.set()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `walkAst()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `resolveImportTarget()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileAdjacency.get()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `importedSymbolsByTargetFile.has()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `importedSymbolsByTargetFile.set()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `importedSymbolsByTargetFile.get()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `edges.push()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `String()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileExports.add()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `summarizeAstExpr()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `extractTypeAnnotation()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileExports.has()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `inferIntendedConsumer()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `localVars.set()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `bodyIdentifiers.add()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `getCalleeName()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `callees.push()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `allCallNamesGlobal.has()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `allCallNamesGlobal.set()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `allCallNamesGlobal.get()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `filter()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `paramNodes.map()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `bodyIdentifiers.has()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `params.some()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileRec.path.endsWith()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `extractReturnType()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `Array.from()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `localFunctions.set()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `functions.push()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `params.filter()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `members.push()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `Boolean()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `types.push()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `toUpperCase()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `cName.split()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `backendEndpoints.set()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fetchEndpointsInFile.push()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `pop()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `localFunctions.get()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `calls.push()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `endpoints.push()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `uiBindingsInFile.push()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `path.basename()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `covered.push()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `tests.push()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileRec.path.includes()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `testCoveredSymbolsGlobal.has()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `testCoveredSymbolsGlobal.set()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `testCoveredSymbolsGlobal.get()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `cName.startsWith()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `localVars.get()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `v.assignLocations.push()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `isLoggingCall()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `v.logOnlyReads.push()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `v.passedToCalls.push()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `v.destinations.push()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `v.readLocations.push()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `v.transformations.push()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `localVars.values()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `v.logOnlyReads.join()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `v.assignLocations.join()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `variables.push()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `endpoints.find()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `backendEndpoints.has()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `features.push()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileImports.has()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fn.filePath.includes()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `backendEndpoints.get()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `findCycles()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `cycle.join()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `join()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `sort()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fs.existsSync()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `path.join()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `safeSpawn()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `trim()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `slice()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `output.split()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `Number()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `m.slice()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `values()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `items.map()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `dedupe()` | `APIDACS/src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `summarizeAstExpr()` | `JSON.stringify()` | `APIDACS/src/apidacs/analyzer.ts:1244` | `CONFIRMED` |
| `FUNCTION_CALL` | `summarizeAstExpr()` | `String()` | `APIDACS/src/apidacs/analyzer.ts:1244` | `CONFIRMED` |
| `FUNCTION_CALL` | `summarizeAstExpr()` | `getCalleeName()` | `APIDACS/src/apidacs/analyzer.ts:1244` | `CONFIRMED` |
| `FUNCTION_CALL` | `extractTypeAnnotation()` | `inner.type.replace()` | `APIDACS/src/apidacs/analyzer.ts:1266` | `CONFIRMED` |
| `FUNCTION_CALL` | `extractReturnType()` | `extractTypeAnnotation()` | `APIDACS/src/apidacs/analyzer.ts:1280` | `CONFIRMED` |
| `FUNCTION_CALL` | `inferIntendedConsumer()` | `test()` | `APIDACS/src/apidacs/analyzer.ts:1286` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `content.split()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `lines.forEach()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `lineText.match()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `filter()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `map()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `defMatch.split()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `trim()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `split()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `p.trim()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `functions.push()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `stableId()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `fnName.startsWith()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `rawParams.map()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `tests.push()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `String()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `content.includes()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `content.match()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `types.push()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `clsMatch.startsWith()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `startsWith()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `lineText.trim()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `varName.startsWith()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `slice()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `assignMatch.trim()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `variables.push()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `diagnostics.push()` | `APIDACS/src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `parseArgs()` | `arg.startsWith()` | `APIDACS/src/apidacs/cli.ts:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `parseArgs()` | `arg.indexOf()` | `APIDACS/src/apidacs/cli.ts:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `parseArgs()` | `arg.slice()` | `APIDACS/src/apidacs/cli.ts:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `parseArgs()` | `next.startsWith()` | `APIDACS/src/apidacs/cli.ts:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `parseArgs()` | `positional.push()` | `APIDACS/src/apidacs/cli.ts:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `printJsonOrText()` | `console.log()` | `APIDACS/src/apidacs/cli.ts:64` | `CONFIRMED` |
| `FUNCTION_CALL` | `printJsonOrText()` | `JSON.stringify()` | `APIDACS/src/apidacs/cli.ts:64` | `CONFIRMED` |
| `FUNCTION_CALL` | `printJsonOrText()` | `formatter()` | `APIDACS/src/apidacs/cli.ts:64` | `CONFIRMED` |
| `FUNCTION_CALL` | `printHelp()` | `console.log()` | `APIDACS/src/apidacs/cli.ts:72` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `parseArgs()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `Boolean()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `path.resolve()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `process.cwd()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `printHelp()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `getPlatformContext()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `printJsonOrText()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `runSelfTestSuite()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `res.results.map()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `lines.join()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `installGitHooks()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `res.installed.join()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `Number()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `startStandaloneServe()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `registry.ensureProject()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.runFullScanAndLifecycle()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `generateAllMarkdownDocs()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.evaluateCompliance()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `join()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `comp.blockingReasons.map()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `comp.reviewRequiredReasons.map()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `registry.validateConsistency()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `val.issues.join()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `registry.backup()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.getFindingSummaries()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `map()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `Object.entries()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `list.map()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `f.lifecycleState.padEnd()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `f.severity.padEnd()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `list.find()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `console.error()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `all()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `registry.db.prepare()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `hist.map()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.setDisposition()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `console.log()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.analyzeChangeImpact()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `JSON.stringify()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.closeFinding()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.reopenFinding()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.investigateFinding()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `list.filter()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `filtered.map()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.createRemediationPlan()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.approveRemediationPlan()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `get()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.verifyFinding()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `rows.filter()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `safeJsonParse()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `rows.map()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `edges.filter()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `includes()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `String()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `getGitStatus()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `git.changedFiles.map()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `Object.values()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `registry.setEnforcementMode()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `validateDocumentationConsistency()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `val.driftedFiles.join()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `val.missingFiles.join()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `Object.keys()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `positional.join()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `registry.close()` | `APIDACS/src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `http.createServer()` | `APIDACS/src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `reg.ensureProject()` | `APIDACS/src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `res.writeHead()` | `APIDACS/src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `res.end()` | `APIDACS/src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `JSON.stringify()` | `APIDACS/src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `getPlatformContext()` | `APIDACS/src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `engine.evaluateCompliance()` | `APIDACS/src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `engine.getFindingSummaries()` | `APIDACS/src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `reg.close()` | `APIDACS/src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `server.listen()` | `APIDACS/src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `console.log()` | `APIDACS/src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `resolve()` | `APIDACS/src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `process.on()` | `APIDACS/src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `server.close()` | `APIDACS/src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `getDocsDir()` | `path.join()` | `APIDACS/src/apidacs/docs.ts:25` | `CONFIRMED` |
| `FUNCTION_CALL` | `getDocsDir()` | `path.resolve()` | `APIDACS/src/apidacs/docs.ts:25` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `registry.ensureProject()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `getDocsDir()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `ensureDir()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `get()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `registry.db.prepare()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `String()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `all()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `findings.filter()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `join()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `edges.map()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `vars.map()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `safeJsonParse()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `types.map()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `Number()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `fns.map()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `calls.join()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `dests.slice()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `features.map()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `findings.map()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `plans.map()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `replace()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `tests.map()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `exceptions.map()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `history.map()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `fs.writeFileSync()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `path.join()` | `APIDACS/src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateDocumentationConsistency()` | `getDocsDir()` | `APIDACS/src/apidacs/docs.ts:302` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateDocumentationConsistency()` | `buildExpectedDocsWithoutWriting()` | `APIDACS/src/apidacs/docs.ts:302` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateDocumentationConsistency()` | `path.join()` | `APIDACS/src/apidacs/docs.ts:302` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateDocumentationConsistency()` | `fs.existsSync()` | `APIDACS/src/apidacs/docs.ts:302` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateDocumentationConsistency()` | `missingFiles.push()` | `APIDACS/src/apidacs/docs.ts:302` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateDocumentationConsistency()` | `fs.readFileSync()` | `APIDACS/src/apidacs/docs.ts:302` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateDocumentationConsistency()` | `hashNormalizedContent()` | `APIDACS/src/apidacs/docs.ts:302` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateDocumentationConsistency()` | `driftedFiles.push()` | `APIDACS/src/apidacs/docs.ts:302` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `getDocsDir()` | `APIDACS/src/apidacs/docs.ts:330` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `path.join()` | `APIDACS/src/apidacs/docs.ts:330` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `backup.set()` | `APIDACS/src/apidacs/docs.ts:330` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `fs.existsSync()` | `APIDACS/src/apidacs/docs.ts:330` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `fs.readFileSync()` | `APIDACS/src/apidacs/docs.ts:330` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `generateAllMarkdownDocs()` | `APIDACS/src/apidacs/docs.ts:330` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `backup.entries()` | `APIDACS/src/apidacs/docs.ts:330` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `fs.unlinkSync()` | `APIDACS/src/apidacs/docs.ts:330` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `fs.writeFileSync()` | `APIDACS/src/apidacs/docs.ts:330` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveChatModel()` | `ALLOWED_MODELS.has()` | `APIDACS/src/apidacs/gemini-chat.ts:117` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveSystemInstruction()` | `ROLE_MAP.get()` | `APIDACS/src/apidacs/gemini-chat.ts:124` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveSystemInstruction()` | `workspaceContext.trim()` | `APIDACS/src/apidacs/gemini-chat.ts:124` | `CONFIRMED` |
| `FUNCTION_CALL` | `formatGeminiError()` | `String()` | `APIDACS/src/apidacs/gemini-chat.ts:133` | `CONFIRMED` |
| `FUNCTION_CALL` | `formatGeminiError()` | `raw.includes()` | `APIDACS/src/apidacs/gemini-chat.ts:133` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `createServerGeminiClient()` | `APIDACS/src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `resolveSystemInstruction()` | `APIDACS/src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `map()` | `APIDACS/src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `slice()` | `APIDACS/src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `params.history.filter()` | `APIDACS/src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `turn.text.trim()` | `APIDACS/src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `turn.text.slice()` | `APIDACS/src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `ai.chats.create()` | `APIDACS/src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `chat.sendMessageStream()` | `APIDACS/src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `params.message.slice()` | `APIDACS/src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `getGitStatus()` | `path.resolve()` | `APIDACS/src/apidacs/git.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `getGitStatus()` | `safeSpawn()` | `APIDACS/src/apidacs/git.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `getGitStatus()` | `map()` | `APIDACS/src/apidacs/git.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `getGitStatus()` | `filter()` | `APIDACS/src/apidacs/git.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `getGitStatus()` | `statusRes.stdout.split()` | `APIDACS/src/apidacs/git.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `getGitStatus()` | `trim()` | `APIDACS/src/apidacs/git.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `getGitStatus()` | `line.slice()` | `APIDACS/src/apidacs/git.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `getGitStatus()` | `p.replace()` | `APIDACS/src/apidacs/git.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `installGitHooks()` | `path.resolve()` | `APIDACS/src/apidacs/git.ts:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `installGitHooks()` | `path.join()` | `APIDACS/src/apidacs/git.ts:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `installGitHooks()` | `fs.existsSync()` | `APIDACS/src/apidacs/git.ts:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `installGitHooks()` | `ensureDir()` | `APIDACS/src/apidacs/git.ts:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `installGitHooks()` | `fs.writeFileSync()` | `APIDACS/src/apidacs/git.ts:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `registry.ensureProject()` | `APIDACS/src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `getGitStatus()` | `APIDACS/src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `toISOString()` | `APIDACS/src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `stableId()` | `APIDACS/src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `toString()` | `APIDACS/src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `Math.random()` | `APIDACS/src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `analyzeProject()` | `APIDACS/src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `registry.replaceProjectElements()` | `APIDACS/src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `get()` | `APIDACS/src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `registry.db.prepare()` | `APIDACS/src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `registry.transaction()` | `APIDACS/src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `run()` | `APIDACS/src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `reconcileDiagnostic()` | `APIDACS/src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `insertObservation()` | `APIDACS/src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `registry.transitionFindingState()` | `APIDACS/src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `observedFindingIds.add()` | `APIDACS/src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `queuedForInvestigation.push()` | `APIDACS/src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `all()` | `APIDACS/src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `observedFindingIds.has()` | `APIDACS/src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `evaluateEvidenceFreshness()` | `APIDACS/src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `registry.recordAuditEvent()` | `APIDACS/src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `investigateFinding()` | `APIDACS/src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `reconcileDiagnostic()` | `get()` | `APIDACS/src/apidacs/lifecycle.ts:283` | `CONFIRMED` |
| `FUNCTION_CALL` | `reconcileDiagnostic()` | `registry.db.prepare()` | `APIDACS/src/apidacs/lifecycle.ts:283` | `CONFIRMED` |
| `FUNCTION_CALL` | `insertObservation()` | `stableId()` | `APIDACS/src/apidacs/lifecycle.ts:298` | `CONFIRMED` |
| `FUNCTION_CALL` | `insertObservation()` | `run()` | `APIDACS/src/apidacs/lifecycle.ts:298` | `CONFIRMED` |
| `FUNCTION_CALL` | `insertObservation()` | `registry.db.prepare()` | `APIDACS/src/apidacs/lifecycle.ts:298` | `CONFIRMED` |
| `FUNCTION_CALL` | `insertObservation()` | `JSON.stringify()` | `APIDACS/src/apidacs/lifecycle.ts:298` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateEvidenceFreshness()` | `analysis.files.map()` | `APIDACS/src/apidacs/lifecycle.ts:323` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateEvidenceFreshness()` | `all()` | `APIDACS/src/apidacs/lifecycle.ts:323` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateEvidenceFreshness()` | `registry.db.prepare()` | `APIDACS/src/apidacs/lifecycle.ts:323` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateEvidenceFreshness()` | `fileHashByPath.get()` | `APIDACS/src/apidacs/lifecycle.ts:323` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateEvidenceFreshness()` | `staleSet.add()` | `APIDACS/src/apidacs/lifecycle.ts:323` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateEvidenceFreshness()` | `run()` | `APIDACS/src/apidacs/lifecycle.ts:323` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateEvidenceFreshness()` | `get()` | `APIDACS/src/apidacs/lifecycle.ts:323` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateEvidenceFreshness()` | `registry.transitionFindingState()` | `APIDACS/src/apidacs/lifecycle.ts:323` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `get()` | `APIDACS/src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `registry.db.prepare()` | `APIDACS/src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `registry.transitionFindingState()` | `APIDACS/src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `String()` | `APIDACS/src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `toISOString()` | `APIDACS/src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `stableId()` | `APIDACS/src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `all()` | `APIDACS/src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `safeJsonParse()` | `APIDACS/src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `directRefs.push()` | `APIDACS/src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `reads.map()` | `APIDACS/src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `assigns.map()` | `APIDACS/src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `indirectRefs.push()` | `APIDACS/src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `logs.map()` | `APIDACS/src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `calls.map()` | `APIDACS/src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `callers.map()` | `APIDACS/src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `callees.map()` | `APIDACS/src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `Number()` | `APIDACS/src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `registry.transaction()` | `APIDACS/src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `run()` | `APIDACS/src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `JSON.stringify()` | `APIDACS/src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `slice()` | `APIDACS/src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `relatedEdges.map()` | `APIDACS/src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `setDisposition()` | `get()` | `APIDACS/src/apidacs/lifecycle.ts:653` | `CONFIRMED` |
| `FUNCTION_CALL` | `setDisposition()` | `registry.db.prepare()` | `APIDACS/src/apidacs/lifecycle.ts:653` | `CONFIRMED` |
| `FUNCTION_CALL` | `setDisposition()` | `toISOString()` | `APIDACS/src/apidacs/lifecycle.ts:653` | `CONFIRMED` |
| `FUNCTION_CALL` | `setDisposition()` | `registry.transaction()` | `APIDACS/src/apidacs/lifecycle.ts:653` | `CONFIRMED` |
| `FUNCTION_CALL` | `setDisposition()` | `run()` | `APIDACS/src/apidacs/lifecycle.ts:653` | `CONFIRMED` |
| `FUNCTION_CALL` | `setDisposition()` | `stableId()` | `APIDACS/src/apidacs/lifecycle.ts:653` | `CONFIRMED` |
| `FUNCTION_CALL` | `setDisposition()` | `registry.transitionFindingState()` | `APIDACS/src/apidacs/lifecycle.ts:653` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `get()` | `APIDACS/src/apidacs/lifecycle.ts:704` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `registry.db.prepare()` | `APIDACS/src/apidacs/lifecycle.ts:704` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `toISOString()` | `APIDACS/src/apidacs/lifecycle.ts:704` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `stableId()` | `APIDACS/src/apidacs/lifecycle.ts:704` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `String()` | `APIDACS/src/apidacs/lifecycle.ts:704` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `registry.transaction()` | `APIDACS/src/apidacs/lifecycle.ts:704` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `run()` | `APIDACS/src/apidacs/lifecycle.ts:704` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `JSON.stringify()` | `APIDACS/src/apidacs/lifecycle.ts:704` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `registry.transitionFindingState()` | `APIDACS/src/apidacs/lifecycle.ts:704` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveRemediationPlan()` | `get()` | `APIDACS/src/apidacs/lifecycle.ts:808` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveRemediationPlan()` | `registry.db.prepare()` | `APIDACS/src/apidacs/lifecycle.ts:808` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveRemediationPlan()` | `toISOString()` | `APIDACS/src/apidacs/lifecycle.ts:808` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveRemediationPlan()` | `stableId()` | `APIDACS/src/apidacs/lifecycle.ts:808` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveRemediationPlan()` | `registry.transaction()` | `APIDACS/src/apidacs/lifecycle.ts:808` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveRemediationPlan()` | `run()` | `APIDACS/src/apidacs/lifecycle.ts:808` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveRemediationPlan()` | `String()` | `APIDACS/src/apidacs/lifecycle.ts:808` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveRemediationPlan()` | `registry.transitionFindingState()` | `APIDACS/src/apidacs/lifecycle.ts:808` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `get()` | `APIDACS/src/apidacs/lifecycle.ts:849` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `registry.db.prepare()` | `APIDACS/src/apidacs/lifecycle.ts:849` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `registry.transitionFindingState()` | `APIDACS/src/apidacs/lifecycle.ts:849` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `runFullScanAndLifecycle()` | `APIDACS/src/apidacs/lifecycle.ts:849` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `Number()` | `APIDACS/src/apidacs/lifecycle.ts:849` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `includes()` | `APIDACS/src/apidacs/lifecycle.ts:849` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `toISOString()` | `APIDACS/src/apidacs/lifecycle.ts:849` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `stableId()` | `APIDACS/src/apidacs/lifecycle.ts:849` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `registry.transaction()` | `APIDACS/src/apidacs/lifecycle.ts:849` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `run()` | `APIDACS/src/apidacs/lifecycle.ts:849` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `get()` | `APIDACS/src/apidacs/lifecycle.ts:1001` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `registry.db.prepare()` | `APIDACS/src/apidacs/lifecycle.ts:1001` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `includes()` | `APIDACS/src/apidacs/lifecycle.ts:1001` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `registry.transitionFindingState()` | `APIDACS/src/apidacs/lifecycle.ts:1001` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `toISOString()` | `APIDACS/src/apidacs/lifecycle.ts:1001` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `stableId()` | `APIDACS/src/apidacs/lifecycle.ts:1001` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `hashNormalizedContent()` | `APIDACS/src/apidacs/lifecycle.ts:1001` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `JSON.stringify()` | `APIDACS/src/apidacs/lifecycle.ts:1001` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `registry.transaction()` | `APIDACS/src/apidacs/lifecycle.ts:1001` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `run()` | `APIDACS/src/apidacs/lifecycle.ts:1001` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `String()` | `APIDACS/src/apidacs/lifecycle.ts:1001` | `CONFIRMED` |
| `FUNCTION_CALL` | `reopenFinding()` | `registry.transaction()` | `APIDACS/src/apidacs/lifecycle.ts:1142` | `CONFIRMED` |
| `FUNCTION_CALL` | `reopenFinding()` | `run()` | `APIDACS/src/apidacs/lifecycle.ts:1142` | `CONFIRMED` |
| `FUNCTION_CALL` | `reopenFinding()` | `registry.db.prepare()` | `APIDACS/src/apidacs/lifecycle.ts:1142` | `CONFIRMED` |
| `FUNCTION_CALL` | `reopenFinding()` | `registry.transitionFindingState()` | `APIDACS/src/apidacs/lifecycle.ts:1142` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeChangeImpact()` | `all()` | `APIDACS/src/apidacs/lifecycle.ts:1152` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeChangeImpact()` | `registry.db.prepare()` | `APIDACS/src/apidacs/lifecycle.ts:1152` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeChangeImpact()` | `some()` | `APIDACS/src/apidacs/lifecycle.ts:1152` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeChangeImpact()` | `upstream.map()` | `APIDACS/src/apidacs/lifecycle.ts:1152` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeChangeImpact()` | `downstream.map()` | `APIDACS/src/apidacs/lifecycle.ts:1152` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeChangeImpact()` | `features.map()` | `APIDACS/src/apidacs/lifecycle.ts:1152` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeChangeImpact()` | `tests.map()` | `APIDACS/src/apidacs/lifecycle.ts:1152` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `registry.ensureProject()` | `APIDACS/src/apidacs/lifecycle.ts:1215` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `registry.validateConsistency()` | `APIDACS/src/apidacs/lifecycle.ts:1215` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `toISOString()` | `APIDACS/src/apidacs/lifecycle.ts:1215` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `get()` | `APIDACS/src/apidacs/lifecycle.ts:1215` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `registry.db.prepare()` | `APIDACS/src/apidacs/lifecycle.ts:1215` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `countQuery()` | `APIDACS/src/apidacs/lifecycle.ts:1215` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `blockingReasons.push()` | `APIDACS/src/apidacs/lifecycle.ts:1215` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `incompleteReasons.push()` | `APIDACS/src/apidacs/lifecycle.ts:1215` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `reviewRequiredReasons.push()` | `APIDACS/src/apidacs/lifecycle.ts:1215` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `warnings.push()` | `APIDACS/src/apidacs/lifecycle.ts:1215` | `CONFIRMED` |
| `FUNCTION_CALL` | `getFindingSummaries()` | `all()` | `APIDACS/src/apidacs/lifecycle.ts:1341` | `CONFIRMED` |
| `FUNCTION_CALL` | `getFindingSummaries()` | `registry.db.prepare()` | `APIDACS/src/apidacs/lifecycle.ts:1341` | `CONFIRMED` |
| `FUNCTION_CALL` | `getFindingSummaries()` | `rows.map()` | `APIDACS/src/apidacs/lifecycle.ts:1341` | `CONFIRMED` |
| `FUNCTION_CALL` | `getFindingSummaries()` | `String()` | `APIDACS/src/apidacs/lifecycle.ts:1341` | `CONFIRMED` |
| `FUNCTION_CALL` | `getFindingSummaries()` | `Number()` | `APIDACS/src/apidacs/lifecycle.ts:1341` | `CONFIRMED` |
| `FUNCTION_CALL` | `detectArtifactPlatform()` | `filename.includes()` | `APIDACS/src/apidacs/packager.ts:53` | `CONFIRMED` |
| `FUNCTION_CALL` | `detectArtifactPlatform()` | `filename.endsWith()` | `APIDACS/src/apidacs/packager.ts:53` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSha256Sums()` | `path.join()` | `APIDACS/src/apidacs/packager.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSha256Sums()` | `fs.existsSync()` | `APIDACS/src/apidacs/packager.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSha256Sums()` | `split()` | `APIDACS/src/apidacs/packager.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSha256Sums()` | `fs.readFileSync()` | `APIDACS/src/apidacs/packager.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSha256Sums()` | `exec()` | `APIDACS/src/apidacs/packager.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSha256Sums()` | `line.trim()` | `APIDACS/src/apidacs/packager.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `path.resolve()` | `APIDACS/src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `loadReleaseConfig()` | `APIDACS/src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `path.join()` | `APIDACS/src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `fs.existsSync()` | `APIDACS/src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `fs.statSync()` | `APIDACS/src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `reverse()` | `APIDACS/src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `sort()` | `APIDACS/src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `filter()` | `APIDACS/src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `fs.readdirSync()` | `APIDACS/src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `f.endsWith()` | `APIDACS/src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `readSha256Sums()` | `APIDACS/src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `filename.startsWith()` | `APIDACS/src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `filename.endsWith()` | `APIDACS/src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `stat.isFile()` | `APIDACS/src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `digest()` | `APIDACS/src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `update()` | `APIDACS/src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `crypto.createHash()` | `APIDACS/src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `fs.readFileSync()` | `APIDACS/src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `releaseArtifacts.push()` | `APIDACS/src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `detectArtifactPlatform()` | `APIDACS/src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `Boolean()` | `APIDACS/src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `getPlatformContext()` | `APIDACS/src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildCliBundleSync()` | `path.resolve()` | `APIDACS/src/apidacs/packager.ts:193` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildCliBundleSync()` | `path.join()` | `APIDACS/src/apidacs/packager.ts:193` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildCliBundleSync()` | `ensureDir()` | `APIDACS/src/apidacs/packager.ts:193` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildCliBundleSync()` | `safeSpawn()` | `APIDACS/src/apidacs/packager.ts:193` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildCliBundleSync()` | `fs.existsSync()` | `APIDACS/src/apidacs/packager.ts:193` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildCliBundleSync()` | `fs.statSync()` | `APIDACS/src/apidacs/packager.ts:193` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildInstallersSync()` | `path.resolve()` | `APIDACS/src/apidacs/packager.ts:213` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildInstallersSync()` | `path.join()` | `APIDACS/src/apidacs/packager.ts:213` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildInstallersSync()` | `safeSpawn()` | `APIDACS/src/apidacs/packager.ts:213` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildReleasePackagesSync()` | `path.resolve()` | `APIDACS/src/apidacs/packager.ts:223` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildReleasePackagesSync()` | `path.join()` | `APIDACS/src/apidacs/packager.ts:223` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildReleasePackagesSync()` | `safeSpawn()` | `APIDACS/src/apidacs/packager.ts:223` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `path.resolve()` | `APIDACS/src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `path.join()` | `APIDACS/src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `fs.existsSync()` | `APIDACS/src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `buildCliBundleSync()` | `APIDACS/src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `zip.file()` | `APIDACS/src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `fs.readFileSync()` | `APIDACS/src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `rel.endsWith()` | `APIDACS/src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `rel.startsWith()` | `APIDACS/src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `JSON.stringify()` | `APIDACS/src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `generateCiWorkflowYaml()` | `APIDACS/src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `zip.generateAsync()` | `APIDACS/src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `getPlatformContext()` | `os.hostname()` | `APIDACS/src/apidacs/platform.ts:18` | `CONFIRMED` |
| `FUNCTION_CALL` | `toCanonicalRelativePath()` | `path.resolve()` | `APIDACS/src/apidacs/platform.ts:36` | `CONFIRMED` |
| `FUNCTION_CALL` | `toCanonicalRelativePath()` | `path.relative()` | `APIDACS/src/apidacs/platform.ts:36` | `CONFIRMED` |
| `FUNCTION_CALL` | `toCanonicalRelativePath()` | `join()` | `APIDACS/src/apidacs/platform.ts:36` | `CONFIRMED` |
| `FUNCTION_CALL` | `toCanonicalRelativePath()` | `rel.split()` | `APIDACS/src/apidacs/platform.ts:36` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveContainedPath()` | `path.resolve()` | `APIDACS/src/apidacs/platform.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveContainedPath()` | `resolved.startsWith()` | `APIDACS/src/apidacs/platform.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `hashNormalizedContent()` | `content.replace()` | `APIDACS/src/apidacs/platform.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `hashNormalizedContent()` | `digest()` | `APIDACS/src/apidacs/platform.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `hashNormalizedContent()` | `update()` | `APIDACS/src/apidacs/platform.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `hashNormalizedContent()` | `crypto.createHash()` | `APIDACS/src/apidacs/platform.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `stableId()` | `slice()` | `APIDACS/src/apidacs/platform.ts:64` | `CONFIRMED` |
| `FUNCTION_CALL` | `stableId()` | `digest()` | `APIDACS/src/apidacs/platform.ts:64` | `CONFIRMED` |
| `FUNCTION_CALL` | `stableId()` | `update()` | `APIDACS/src/apidacs/platform.ts:64` | `CONFIRMED` |
| `FUNCTION_CALL` | `stableId()` | `crypto.createHash()` | `APIDACS/src/apidacs/platform.ts:64` | `CONFIRMED` |
| `FUNCTION_CALL` | `stableId()` | `parts.join()` | `APIDACS/src/apidacs/platform.ts:64` | `CONFIRMED` |
| `FUNCTION_CALL` | `safeSpawn()` | `spawnSync()` | `APIDACS/src/apidacs/platform.ts:73` | `CONFIRMED` |
| `FUNCTION_CALL` | `safeSpawn()` | `trim()` | `APIDACS/src/apidacs/platform.ts:73` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureDir()` | `fs.mkdirSync()` | `APIDACS/src/apidacs/platform.ts:95` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `path.resolve()` | `APIDACS/src/apidacs/registry.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `path.join()` | `APIDACS/src/apidacs/registry.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `ensureDir()` | `APIDACS/src/apidacs/registry.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `path.dirname()` | `APIDACS/src/apidacs/registry.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `db.exec()` | `APIDACS/src/apidacs/registry.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `migrate()` | `APIDACS/src/apidacs/registry.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `close()` | `db.close()` | `APIDACS/src/apidacs/registry.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `transaction()` | `db.exec()` | `APIDACS/src/apidacs/registry.ts:45` | `CONFIRMED` |
| `FUNCTION_CALL` | `transaction()` | `fn()` | `APIDACS/src/apidacs/registry.ts:45` | `CONFIRMED` |
| `FUNCTION_CALL` | `backup()` | `path.dirname()` | `APIDACS/src/apidacs/registry.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `backup()` | `path.join()` | `APIDACS/src/apidacs/registry.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `backup()` | `ensureDir()` | `APIDACS/src/apidacs/registry.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `backup()` | `replace()` | `APIDACS/src/apidacs/registry.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `backup()` | `toISOString()` | `APIDACS/src/apidacs/registry.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `backup()` | `path.resolve()` | `APIDACS/src/apidacs/registry.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `backup()` | `db.exec()` | `APIDACS/src/apidacs/registry.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `backup()` | `fs.copyFileSync()` | `APIDACS/src/apidacs/registry.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `migrate()` | `db.exec()` | `APIDACS/src/apidacs/registry.ts:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `migrate()` | `get()` | `APIDACS/src/apidacs/registry.ts:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `migrate()` | `db.prepare()` | `APIDACS/src/apidacs/registry.ts:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `migrate()` | `run()` | `APIDACS/src/apidacs/registry.ts:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `migrate()` | `toISOString()` | `APIDACS/src/apidacs/registry.ts:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureProject()` | `path.resolve()` | `APIDACS/src/apidacs/registry.ts:548` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureProject()` | `stableId()` | `APIDACS/src/apidacs/registry.ts:548` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureProject()` | `absRoot.toLowerCase()` | `APIDACS/src/apidacs/registry.ts:548` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureProject()` | `toISOString()` | `APIDACS/src/apidacs/registry.ts:548` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureProject()` | `get()` | `APIDACS/src/apidacs/registry.ts:548` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureProject()` | `db.prepare()` | `APIDACS/src/apidacs/registry.ts:548` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureProject()` | `path.basename()` | `APIDACS/src/apidacs/registry.ts:548` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureProject()` | `run()` | `APIDACS/src/apidacs/registry.ts:548` | `CONFIRMED` |
| `FUNCTION_CALL` | `setEnforcementMode()` | `toISOString()` | `APIDACS/src/apidacs/registry.ts:577` | `CONFIRMED` |
| `FUNCTION_CALL` | `setEnforcementMode()` | `transaction()` | `APIDACS/src/apidacs/registry.ts:577` | `CONFIRMED` |
| `FUNCTION_CALL` | `setEnforcementMode()` | `run()` | `APIDACS/src/apidacs/registry.ts:577` | `CONFIRMED` |
| `FUNCTION_CALL` | `setEnforcementMode()` | `db.prepare()` | `APIDACS/src/apidacs/registry.ts:577` | `CONFIRMED` |
| `FUNCTION_CALL` | `setEnforcementMode()` | `recordAuditEvent()` | `APIDACS/src/apidacs/registry.ts:577` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAuditEvent()` | `stableId()` | `APIDACS/src/apidacs/registry.ts:587` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAuditEvent()` | `toString()` | `APIDACS/src/apidacs/registry.ts:587` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAuditEvent()` | `Date.now()` | `APIDACS/src/apidacs/registry.ts:587` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAuditEvent()` | `Math.random()` | `APIDACS/src/apidacs/registry.ts:587` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAuditEvent()` | `run()` | `APIDACS/src/apidacs/registry.ts:587` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAuditEvent()` | `db.prepare()` | `APIDACS/src/apidacs/registry.ts:587` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAuditEvent()` | `toISOString()` | `APIDACS/src/apidacs/registry.ts:587` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionFindingState()` | `get()` | `APIDACS/src/apidacs/registry.ts:602` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionFindingState()` | `db.prepare()` | `APIDACS/src/apidacs/registry.ts:602` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionFindingState()` | `allowed.includes()` | `APIDACS/src/apidacs/registry.ts:602` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionFindingState()` | `toISOString()` | `APIDACS/src/apidacs/registry.ts:602` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionFindingState()` | `run()` | `APIDACS/src/apidacs/registry.ts:602` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionFindingState()` | `stableId()` | `APIDACS/src/apidacs/registry.ts:602` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionFindingState()` | `toString()` | `APIDACS/src/apidacs/registry.ts:602` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionFindingState()` | `Math.random()` | `APIDACS/src/apidacs/registry.ts:602` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `transaction()` | `APIDACS/src/apidacs/registry.ts:636` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `run()` | `APIDACS/src/apidacs/registry.ts:636` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `db.prepare()` | `APIDACS/src/apidacs/registry.ts:636` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `insertFile.run()` | `APIDACS/src/apidacs/registry.ts:636` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `insertVar.run()` | `APIDACS/src/apidacs/registry.ts:636` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `JSON.stringify()` | `APIDACS/src/apidacs/registry.ts:636` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `insertFn.run()` | `APIDACS/src/apidacs/registry.ts:636` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `insertType.run()` | `APIDACS/src/apidacs/registry.ts:636` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `insertFeat.run()` | `APIDACS/src/apidacs/registry.ts:636` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `insertEdge.run()` | `APIDACS/src/apidacs/registry.ts:636` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `insertTest.run()` | `APIDACS/src/apidacs/registry.ts:636` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateConsistency()` | `all()` | `APIDACS/src/apidacs/registry.ts:848` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateConsistency()` | `db.prepare()` | `APIDACS/src/apidacs/registry.ts:848` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateConsistency()` | `issues.push()` | `APIDACS/src/apidacs/registry.ts:848` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateConsistency()` | `join()` | `APIDACS/src/apidacs/registry.ts:848` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateConsistency()` | `closedWithoutRecord.map()` | `APIDACS/src/apidacs/registry.ts:848` | `CONFIRMED` |
| `FUNCTION_CALL` | `safeJsonParse()` | `JSON.parse()` | `APIDACS/src/apidacs/registry.ts:888` | `CONFIRMED` |
| `FUNCTION_CALL` | `getConfigPath()` | `path.join()` | `APIDACS/src/apidacs/release-config.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `getConfigPath()` | `path.resolve()` | `APIDACS/src/apidacs/release-config.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `cleanSingleLine()` | `slice()` | `APIDACS/src/apidacs/release-config.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `cleanSingleLine()` | `trim()` | `APIDACS/src/apidacs/release-config.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `cleanSingleLine()` | `val.replace()` | `APIDACS/src/apidacs/release-config.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateAndNormalizeReleaseConfig()` | `cleanSingleLine()` | `APIDACS/src/apidacs/release-config.ts:52` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateAndNormalizeReleaseConfig()` | `test()` | `APIDACS/src/apidacs/release-config.ts:52` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateAndNormalizeReleaseConfig()` | `slice()` | `APIDACS/src/apidacs/release-config.ts:52` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateAndNormalizeReleaseConfig()` | `input.repository.replace()` | `APIDACS/src/apidacs/release-config.ts:52` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateAndNormalizeReleaseConfig()` | `VALID_SIGNING_PROFILES.includes()` | `APIDACS/src/apidacs/release-config.ts:52` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateAndNormalizeReleaseConfig()` | `toISOString()` | `APIDACS/src/apidacs/release-config.ts:52` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadReleaseConfig()` | `getConfigPath()` | `APIDACS/src/apidacs/release-config.ts:102` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadReleaseConfig()` | `fs.existsSync()` | `APIDACS/src/apidacs/release-config.ts:102` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadReleaseConfig()` | `JSON.parse()` | `APIDACS/src/apidacs/release-config.ts:102` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadReleaseConfig()` | `fs.readFileSync()` | `APIDACS/src/apidacs/release-config.ts:102` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadReleaseConfig()` | `validateAndNormalizeReleaseConfig()` | `APIDACS/src/apidacs/release-config.ts:102` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveReleaseConfig()` | `loadReleaseConfig()` | `APIDACS/src/apidacs/release-config.ts:115` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveReleaseConfig()` | `validateAndNormalizeReleaseConfig()` | `APIDACS/src/apidacs/release-config.ts:115` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveReleaseConfig()` | `getConfigPath()` | `APIDACS/src/apidacs/release-config.ts:115` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveReleaseConfig()` | `ensureDir()` | `APIDACS/src/apidacs/release-config.ts:115` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveReleaseConfig()` | `path.dirname()` | `APIDACS/src/apidacs/release-config.ts:115` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveReleaseConfig()` | `fs.writeFileSync()` | `APIDACS/src/apidacs/release-config.ts:115` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveReleaseConfig()` | `JSON.stringify()` | `APIDACS/src/apidacs/release-config.ts:115` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `fs.mkdtempSync()` | `APIDACS/src/apidacs/selftest.ts:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `path.join()` | `APIDACS/src/apidacs/selftest.ts:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `os.tmpdir()` | `APIDACS/src/apidacs/selftest.ts:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `Object.entries()` | `APIDACS/src/apidacs/selftest.ts:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `fs.mkdirSync()` | `APIDACS/src/apidacs/selftest.ts:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `path.dirname()` | `APIDACS/src/apidacs/selftest.ts:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `fs.writeFileSync()` | `APIDACS/src/apidacs/selftest.ts:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `fn()` | `APIDACS/src/apidacs/selftest.ts:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `fs.rmSync()` | `APIDACS/src/apidacs/selftest.ts:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `Date.now()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `fn()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `results.push()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `testCase()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `withTempWorkspace()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `engine.runFullScanAndLifecycle()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `engine.getFindingSummaries()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `reg.ensureProject()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `reg.close()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `findings.find()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `fs.readFileSync()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `path.join()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `sourceAfter.includes()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `res.analysis.cycles.join()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `res.analysis.features.find()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `findings.some()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `fs.writeFileSync()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `engine.closeFinding()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `engine.createRemediationPlan()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `engine.approveRemediationPlan()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `engine.verifyFinding()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `find()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `generateAllMarkdownDocs()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `validateDocumentationConsistency()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `check1.driftedFiles.join()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `fs.appendFileSync()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `getDocsDir()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `check2.driftedFiles.includes()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `reg.setEnforcementMode()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `engine.evaluateCompliance()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `reg.transaction()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `run()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `reg.db.prepare()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `results.filter()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `toISOString()` | `APIDACS/src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `testCase()` | `Date.now()` | `APIDACS/src/apidacs/selftest.ts:45` | `CONFIRMED` |
| `FUNCTION_CALL` | `testCase()` | `fn()` | `APIDACS/src/apidacs/selftest.ts:45` | `CONFIRMED` |
| `FUNCTION_CALL` | `testCase()` | `results.push()` | `APIDACS/src/apidacs/selftest.ts:45` | `CONFIRMED` |
| `FUNCTION_CALL` | `AcceptanceView()` | `useState()` | `APIDACS/src/components/AcceptanceView.tsx:5` | `CONFIRMED` |
| `FUNCTION_CALL` | `AcceptanceView()` | `setRunning()` | `APIDACS/src/components/AcceptanceView.tsx:5` | `CONFIRMED` |
| `FUNCTION_CALL` | `AcceptanceView()` | `fetch()` | `APIDACS/src/components/AcceptanceView.tsx:5` | `CONFIRMED` |
| `FUNCTION_CALL` | `AcceptanceView()` | `res.json()` | `APIDACS/src/components/AcceptanceView.tsx:5` | `CONFIRMED` |
| `FUNCTION_CALL` | `AcceptanceView()` | `setSuite()` | `APIDACS/src/components/AcceptanceView.tsx:5` | `CONFIRMED` |
| `FUNCTION_CALL` | `AcceptanceView()` | `suite.results.map()` | `APIDACS/src/components/AcceptanceView.tsx:5` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSuite()` | `setRunning()` | `APIDACS/src/components/AcceptanceView.tsx:9` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSuite()` | `fetch()` | `APIDACS/src/components/AcceptanceView.tsx:9` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSuite()` | `res.json()` | `APIDACS/src/components/AcceptanceView.tsx:9` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSuite()` | `setSuite()` | `APIDACS/src/components/AcceptanceView.tsx:9` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `useState()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `useEffect()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `then()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `Promise.all()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `fetch()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `r.json()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `setVariables()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `setFunctions()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `setFeatures()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `setEdges()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `impactTarget.trim()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `JSON.stringify()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `res.json()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `setImpactResult()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `filter.toLowerCase()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `map()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `setSubTab()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `setFilter()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `slice()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `variables.filter()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `includes()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `v.name.toLowerCase()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `v.file_path.toLowerCase()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `functions.filter()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `fn.name.toLowerCase()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `fn.file_path.toLowerCase()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `features.filter()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `ft.name.toLowerCase()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `ft.file_path.toLowerCase()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `edges.filter()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `e.source_label.toLowerCase()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `e.target_label.toLowerCase()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `e.edge_type.toLowerCase()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `setImpactTarget()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `String()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `join()` | `APIDACS/src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `runImpact()` | `impactTarget.trim()` | `APIDACS/src/components/ArchitectureView.tsx:79` | `CONFIRMED` |
| `FUNCTION_CALL` | `runImpact()` | `fetch()` | `APIDACS/src/components/ArchitectureView.tsx:79` | `CONFIRMED` |
| `FUNCTION_CALL` | `runImpact()` | `JSON.stringify()` | `APIDACS/src/components/ArchitectureView.tsx:79` | `CONFIRMED` |
| `FUNCTION_CALL` | `runImpact()` | `res.json()` | `APIDACS/src/components/ArchitectureView.tsx:79` | `CONFIRMED` |
| `FUNCTION_CALL` | `runImpact()` | `setImpactResult()` | `APIDACS/src/components/ArchitectureView.tsx:79` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `useState()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `useRef()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `useEffect()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `catch()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `then()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `fetch()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `res.json()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `setMeta()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `setSelectedModel()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `textToSend.trim()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `setErrorMsg()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `Date.now()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `toLocaleTimeString()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `messages.map()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `setMessages()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `setInput()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `setStreaming()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `JSON.stringify()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `response.json()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `response.body.getReader()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `reader.read()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `decoder.decode()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `buffer.split()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `events.pop()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `find()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `evt.split()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `l.startsWith()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `trim()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `line.slice()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `JSON.parse()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `prev.map()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `prev.filter()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `e.preventDefault()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `sendMessage()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `setIncludeContext()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `setSelectedRoleId()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `map()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `STARTER_PROMPTS.map()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `input.trim()` | `APIDACS/src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `textToSend.trim()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `setErrorMsg()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `Date.now()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `toLocaleTimeString()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `messages.map()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `setMessages()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `setInput()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `setStreaming()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `fetch()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `JSON.stringify()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `catch()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `response.json()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `response.body.getReader()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `reader.read()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `decoder.decode()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `buffer.split()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `events.pop()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `find()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `evt.split()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `l.startsWith()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `trim()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `line.slice()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `JSON.parse()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `prev.map()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `prev.filter()` | `APIDACS/src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSubmit()` | `e.preventDefault()` | `APIDACS/src/components/ChatView.tsx:142` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSubmit()` | `sendMessage()` | `APIDACS/src/components/ChatView.tsx:142` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `useState()` | `APIDACS/src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `fetch()` | `APIDACS/src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `res.json()` | `APIDACS/src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `setFiles()` | `APIDACS/src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `setValidation()` | `APIDACS/src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `setSelectedName()` | `APIDACS/src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `encodeURIComponent()` | `APIDACS/src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `setContent()` | `APIDACS/src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `useEffect()` | `APIDACS/src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `loadList()` | `APIDACS/src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `loadDoc()` | `APIDACS/src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `setRegenerating()` | `APIDACS/src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `files.map()` | `APIDACS/src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `toFixed()` | `APIDACS/src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadList()` | `fetch()` | `APIDACS/src/components/DocsView.tsx:21` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadList()` | `res.json()` | `APIDACS/src/components/DocsView.tsx:21` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadList()` | `setFiles()` | `APIDACS/src/components/DocsView.tsx:21` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadList()` | `setValidation()` | `APIDACS/src/components/DocsView.tsx:21` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDoc()` | `setSelectedName()` | `APIDACS/src/components/DocsView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDoc()` | `fetch()` | `APIDACS/src/components/DocsView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDoc()` | `encodeURIComponent()` | `APIDACS/src/components/DocsView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDoc()` | `res.json()` | `APIDACS/src/components/DocsView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDoc()` | `setContent()` | `APIDACS/src/components/DocsView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `regenerate()` | `setRegenerating()` | `APIDACS/src/components/DocsView.tsx:40` | `CONFIRMED` |
| `FUNCTION_CALL` | `regenerate()` | `fetch()` | `APIDACS/src/components/DocsView.tsx:40` | `CONFIRMED` |
| `FUNCTION_CALL` | `regenerate()` | `loadList()` | `APIDACS/src/components/DocsView.tsx:40` | `CONFIRMED` |
| `FUNCTION_CALL` | `regenerate()` | `loadDoc()` | `APIDACS/src/components/DocsView.tsx:40` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `useState()` | `APIDACS/src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `setBuilding()` | `APIDACS/src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `setBuildMsg()` | `APIDACS/src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `fetch()` | `APIDACS/src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `res.json()` | `APIDACS/src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `toFixed()` | `APIDACS/src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `onRefresh()` | `APIDACS/src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `setBuildingPkg()` | `APIDACS/src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `artifacts.targets.map()` | `APIDACS/src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `CLI_REFERENCE.map()` | `APIDACS/src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRebuildCli()` | `setBuilding()` | `APIDACS/src/components/ExecutablesView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRebuildCli()` | `setBuildMsg()` | `APIDACS/src/components/ExecutablesView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRebuildCli()` | `fetch()` | `APIDACS/src/components/ExecutablesView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRebuildCli()` | `res.json()` | `APIDACS/src/components/ExecutablesView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRebuildCli()` | `toFixed()` | `APIDACS/src/components/ExecutablesView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRebuildCli()` | `onRefresh()` | `APIDACS/src/components/ExecutablesView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleBuildInstallers()` | `setBuildingPkg()` | `APIDACS/src/components/ExecutablesView.tsx:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleBuildInstallers()` | `setBuildMsg()` | `APIDACS/src/components/ExecutablesView.tsx:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleBuildInstallers()` | `fetch()` | `APIDACS/src/components/ExecutablesView.tsx:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleBuildInstallers()` | `res.json()` | `APIDACS/src/components/ExecutablesView.tsx:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleBuildInstallers()` | `onRefresh()` | `APIDACS/src/components/ExecutablesView.tsx:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `useState()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `findings.filter()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `search.trim()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `search.toLowerCase()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `includes()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `f.ruleId.toLowerCase()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `f.filePath.toLowerCase()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `toLowerCase()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `f.message.toLowerCase()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `useEffect()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setSelectedId()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setLoadingDetail()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setActionError()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `fetch()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `encodeURIComponent()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `res.json()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setDetail()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setClassificationChoice()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setDispositionChoice()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `loadDetail()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setActionStatus()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `JSON.stringify()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `onRefresh()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setSearch()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `map()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setStateFilter()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `tab.charAt()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `tab.slice()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `filtered.map()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `severityColor()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `runAction()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `detail.evidence.map()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `String()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setRationaleInput()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setProposedChanges()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `detail.plans.map()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setApproverName()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `detail.verificationResults.map()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `Number()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `detail.closures.map()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `detail.history.map()` | `APIDACS/src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `setLoadingDetail()` | `APIDACS/src/components/FindingsView.tsx:58` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `setActionError()` | `APIDACS/src/components/FindingsView.tsx:58` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `fetch()` | `APIDACS/src/components/FindingsView.tsx:58` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `encodeURIComponent()` | `APIDACS/src/components/FindingsView.tsx:58` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `res.json()` | `APIDACS/src/components/FindingsView.tsx:58` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `setDetail()` | `APIDACS/src/components/FindingsView.tsx:58` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `setClassificationChoice()` | `APIDACS/src/components/FindingsView.tsx:58` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `setDispositionChoice()` | `APIDACS/src/components/FindingsView.tsx:58` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAction()` | `setActionError()` | `APIDACS/src/components/FindingsView.tsx:86` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAction()` | `setActionStatus()` | `APIDACS/src/components/FindingsView.tsx:86` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAction()` | `fetch()` | `APIDACS/src/components/FindingsView.tsx:86` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAction()` | `JSON.stringify()` | `APIDACS/src/components/FindingsView.tsx:86` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAction()` | `res.json()` | `APIDACS/src/components/FindingsView.tsx:86` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAction()` | `onRefresh()` | `APIDACS/src/components/FindingsView.tsx:86` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAction()` | `loadDetail()` | `APIDACS/src/components/FindingsView.tsx:86` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `decisionTone()` | `APIDACS/src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `onSwitchWorkspace()` | `APIDACS/src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `map()` | `APIDACS/src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `onModeChange()` | `APIDACS/src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `m.charAt()` | `APIDACS/src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `toLowerCase()` | `APIDACS/src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `m.slice()` | `APIDACS/src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `compliance.blockingReasons.map()` | `APIDACS/src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `compliance.reviewRequiredReasons.map()` | `APIDACS/src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `metrics.map()` | `APIDACS/src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `onNavigate()` | `APIDACS/src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `Object.keys()` | `APIDACS/src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `Object.entries()` | `APIDACS/src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `recentScans.map()` | `APIDACS/src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `UI_TO_BACKEND` | `App <button onClick>@133` | `GET /api/overview` | `APIDACS/src/App.tsx:133` | `CONFIRMED` |
| `UI_TO_BACKEND` | `App <button onClick>@176` | `GET /api/overview` | `APIDACS/src/App.tsx:176` | `CONFIRMED` |
| `UI_TO_BACKEND` | `App <button onClick>@195` | `GET /api/overview` | `APIDACS/src/App.tsx:195` | `CONFIRMED` |
| `UI_TO_BACKEND` | `AcceptanceView <button onClick>@31` | `POST /api/selftest` | `APIDACS/src/components/AcceptanceView.tsx:31` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ArchitectureView <button onClick>@105` | `GET /api/variables` | `APIDACS/src/components/ArchitectureView.tsx:105` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ArchitectureView <input onChange>@123` | `GET /api/variables` | `APIDACS/src/components/ArchitectureView.tsx:123` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ArchitectureView <input onChange>@307` | `GET /api/variables` | `APIDACS/src/components/ArchitectureView.tsx:307` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ArchitectureView <button onClick>@314` | `GET /api/variables` | `APIDACS/src/components/ArchitectureView.tsx:314` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ChatView <input onChange>@163` | `GET /api/chat/meta` | `APIDACS/src/components/ChatView.tsx:163` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ChatView <button onClick>@172` | `GET /api/chat/meta` | `APIDACS/src/components/ChatView.tsx:172` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ChatView <select onChange>@192` | `GET /api/chat/meta` | `APIDACS/src/components/ChatView.tsx:192` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ChatView <select onChange>@227` | `GET /api/chat/meta` | `APIDACS/src/components/ChatView.tsx:227` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ChatView <button onClick>@269` | `GET /api/chat/meta` | `APIDACS/src/components/ChatView.tsx:269` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ChatView <form onSubmit>@336` | `GET /api/chat/meta` | `APIDACS/src/components/ChatView.tsx:336` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ChatView <input onChange>@338` | `GET /api/chat/meta` | `APIDACS/src/components/ChatView.tsx:338` | `CONFIRMED` |
| `UI_TO_BACKEND` | `DocsView <button onClick>@70` | `GET /api/docs` | `APIDACS/src/components/DocsView.tsx:70` | `CONFIRMED` |
| `UI_TO_BACKEND` | `DocsView <button onClick>@83` | `GET /api/docs` | `APIDACS/src/components/DocsView.tsx:83` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ExecutablesView <button onClick>@101` | `POST /api/package/build` | `APIDACS/src/components/ExecutablesView.tsx:101` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ExecutablesView <button onClick>@110` | `POST /api/package/build` | `APIDACS/src/components/ExecutablesView.tsx:110` | `CONFIRMED` |
