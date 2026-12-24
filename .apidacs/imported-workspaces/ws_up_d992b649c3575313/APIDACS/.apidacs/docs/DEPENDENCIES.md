# Module, File, and Element Dependencies

Total edges: 1776

| Type | Source | Target | Location | Confidence |
|---|---|---|---|---|
| `DATA_FLOW` | `__dirname (scripts/build-cli.mjs)` | `path.resolve` | `scripts/build-cli.mjs:6` | `CONFIRMED` |
| `DATA_FLOW` | `rootDir (scripts/build-cli.mjs)` | `path.join` | `scripts/build-cli.mjs:7` | `CONFIRMED` |
| `DATA_FLOW` | `outDir (scripts/build-cli.mjs)` | `fs.mkdirSync` | `scripts/build-cli.mjs:8` | `CONFIRMED` |
| `DATA_FLOW` | `outDir (scripts/build-cli.mjs)` | `path.join` | `scripts/build-cli.mjs:8` | `CONFIRMED` |
| `DATA_FLOW` | `outfile (scripts/build-cli.mjs)` | `fs.chmodSync` | `scripts/build-cli.mjs:11` | `CONFIRMED` |
| `DATA_FLOW` | `__dirname (scripts/build-installers.mjs)` | `path.resolve` | `scripts/build-installers.mjs:7` | `CONFIRMED` |
| `DATA_FLOW` | `rootDir (scripts/build-installers.mjs)` | `path.join` | `scripts/build-installers.mjs:8` | `CONFIRMED` |
| `DATA_FLOW` | `outDir (scripts/build-installers.mjs)` | `fs.mkdirSync` | `scripts/build-installers.mjs:9` | `CONFIRMED` |
| `DATA_FLOW` | `outDir (scripts/build-installers.mjs)` | `path.join` | `scripts/build-installers.mjs:9` | `CONFIRMED` |
| `DATA_FLOW` | `cliBundle (scripts/build-installers.mjs)` | `fs.existsSync` | `scripts/build-installers.mjs:12` | `CONFIRMED` |
| `DATA_FLOW` | `optionalIcon (scripts/build-installers.mjs)` | `path.join` | `scripts/build-installers.mjs:78` | `CONFIRMED` |
| `DATA_FLOW` | `optionalIcon (scripts/build-installers.mjs)` | `includePaths.push` | `scripts/build-installers.mjs:78` | `CONFIRMED` |
| `DATA_FLOW` | `rel (scripts/build-installers.mjs)` | `path.join` | `scripts/build-installers.mjs:84` | `CONFIRMED` |
| `DATA_FLOW` | `full (scripts/build-installers.mjs)` | `fs.existsSync` | `scripts/build-installers.mjs:85` | `CONFIRMED` |
| `DATA_FLOW` | `full (scripts/build-installers.mjs)` | `fs.readFileSync` | `scripts/build-installers.mjs:85` | `CONFIRMED` |
| `DATA_FLOW` | `zipOut (scripts/build-installers.mjs)` | `fs.writeFileSync` | `scripts/build-installers.mjs:123` | `CONFIRMED` |
| `DATA_FLOW` | `buf (scripts/build-installers.mjs)` | `fs.writeFileSync` | `scripts/build-installers.mjs:124` | `CONFIRMED` |
| `DATA_FLOW` | `__dirname (scripts/build-release.mjs)` | `path.resolve` | `scripts/build-release.mjs:8` | `CONFIRMED` |
| `DATA_FLOW` | `rootDir (scripts/build-release.mjs)` | `path.join` | `scripts/build-release.mjs:9` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (scripts/build-release.mjs)` | `fs.rmSync` | `scripts/build-release.mjs:10` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (scripts/build-release.mjs)` | `fs.mkdirSync` | `scripts/build-release.mjs:10` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (scripts/build-release.mjs)` | `path.join` | `scripts/build-release.mjs:10` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (scripts/build-release.mjs)` | `fs.readdirSync` | `scripts/build-release.mjs:10` | `CONFIRMED` |
| `DATA_FLOW` | `cliBundle (scripts/build-release.mjs)` | `fs.existsSync` | `scripts/build-release.mjs:11` | `CONFIRMED` |
| `DATA_FLOW` | `cfgPath (scripts/build-release.mjs)` | `fs.existsSync` | `scripts/build-release.mjs:14` | `CONFIRMED` |
| `DATA_FLOW` | `cfgPath (scripts/build-release.mjs)` | `fs.readFileSync` | `scripts/build-release.mjs:14` | `CONFIRMED` |
| `DATA_FLOW` | `tmp (scripts/build-release.mjs)` | `fs.writeFileSync` | `scripts/build-release.mjs:38` | `CONFIRMED` |
| `DATA_FLOW` | `tmp (scripts/build-release.mjs)` | `fs.renameSync` | `scripts/build-release.mjs:38` | `CONFIRMED` |
| `DATA_FLOW` | `releaseReadme (scripts/build-release.mjs)` | `fs.writeFileSync` | `scripts/build-release.mjs:81` | `CONFIRMED` |
| `DATA_FLOW` | `buf (scripts/build-release.mjs)` | `writeAtomic` | `scripts/build-release.mjs:122` | `CONFIRMED` |
| `DATA_FLOW` | `installerDir (scripts/build-release.mjs)` | `fs.existsSync` | `scripts/build-release.mjs:127` | `CONFIRMED` |
| `DATA_FLOW` | `installerDir (scripts/build-release.mjs)` | `fs.readdirSync` | `scripts/build-release.mjs:127` | `CONFIRMED` |
| `DATA_FLOW` | `installerDir (scripts/build-release.mjs)` | `path.join` | `scripts/build-release.mjs:127` | `CONFIRMED` |
| `DATA_FLOW` | `entry (scripts/build-release.mjs)` | `path.join` | `scripts/build-release.mjs:129` | `CONFIRMED` |
| `DATA_FLOW` | `targetName (scripts/build-release.mjs)` | `path.join` | `scripts/build-release.mjs:131` | `CONFIRMED` |
| `DATA_FLOW` | `linuxFiles (scripts/build-release.mjs)` | `addOptionalIcons` | `scripts/build-release.mjs:140` | `CONFIRMED` |
| `DATA_FLOW` | `stageParent (scripts/build-release.mjs)` | `path.join` | `scripts/build-release.mjs:156` | `CONFIRMED` |
| `DATA_FLOW` | `stageParent (scripts/build-release.mjs)` | `fs.rmSync` | `scripts/build-release.mjs:156` | `CONFIRMED` |
| `DATA_FLOW` | `pkgRoot (scripts/build-release.mjs)` | `fs.mkdirSync` | `scripts/build-release.mjs:157` | `CONFIRMED` |
| `DATA_FLOW` | `pkgRoot (scripts/build-release.mjs)` | `path.join` | `scripts/build-release.mjs:157` | `CONFIRMED` |
| `DATA_FLOW` | `rel (scripts/build-release.mjs)` | `path.join` | `scripts/build-release.mjs:160` | `CONFIRMED` |
| `DATA_FLOW` | `rel (scripts/build-release.mjs)` | `list.push` | `scripts/build-release.mjs:160` | `CONFIRMED` |
| `DATA_FLOW` | `src (scripts/build-release.mjs)` | `fs.existsSync` | `scripts/build-release.mjs:161` | `CONFIRMED` |
| `DATA_FLOW` | `src (scripts/build-release.mjs)` | `fs.copyFileSync` | `scripts/build-release.mjs:161` | `CONFIRMED` |
| `DATA_FLOW` | `dest (scripts/build-release.mjs)` | `path.dirname` | `scripts/build-release.mjs:163` | `CONFIRMED` |
| `DATA_FLOW` | `dest (scripts/build-release.mjs)` | `fs.copyFileSync` | `scripts/build-release.mjs:163` | `CONFIRMED` |
| `DATA_FLOW` | `dest (scripts/build-release.mjs)` | `fs.chmodSync` | `scripts/build-release.mjs:163` | `CONFIRMED` |
| `DATA_FLOW` | `tarOut (scripts/build-release.mjs)` | `fs.renameSync` | `scripts/build-release.mjs:171` | `CONFIRMED` |
| `DATA_FLOW` | `tarTmp (scripts/build-release.mjs)` | `fs.renameSync` | `scripts/build-release.mjs:172` | `CONFIRMED` |
| `DATA_FLOW` | `winFiles (scripts/build-release.mjs)` | `addOptionalIcons` | `scripts/build-release.mjs:184` | `CONFIRMED` |
| `DATA_FLOW` | `winFiles (scripts/build-release.mjs)` | `buildZipArchive` | `scripts/build-release.mjs:184` | `CONFIRMED` |
| `DATA_FLOW` | `macFiles (scripts/build-release.mjs)` | `addOptionalIcons` | `scripts/build-release.mjs:208` | `CONFIRMED` |
| `DATA_FLOW` | `macFiles (scripts/build-release.mjs)` | `buildZipArchive` | `scripts/build-release.mjs:208` | `CONFIRMED` |
| `DATA_FLOW` | `macBin (scripts/build-release.mjs)` | `path.join` | `scripts/build-release.mjs:215` | `CONFIRMED` |
| `DATA_FLOW` | `macBin (scripts/build-release.mjs)` | `macFiles.push` | `scripts/build-release.mjs:215` | `CONFIRMED` |
| `DATA_FLOW` | `universalFiles (scripts/build-release.mjs)` | `buildZipArchive` | `scripts/build-release.mjs:229` | `CONFIRMED` |
| `DATA_FLOW` | `full (scripts/build-release.mjs)` | `fs.existsSync` | `scripts/build-release.mjs:246` | `CONFIRMED` |
| `DATA_FLOW` | `full (scripts/build-release.mjs)` | `fs.readFileSync` | `scripts/build-release.mjs:246` | `CONFIRMED` |
| `DATA_FLOW` | `full (scripts/build-release.mjs)` | `sha256File` | `scripts/build-release.mjs:246` | `CONFIRMED` |
| `DATA_FLOW` | `full (scripts/build-release.mjs)` | `fs.statSync` | `scripts/build-release.mjs:246` | `CONFIRMED` |
| `DATA_FLOW` | `fname (scripts/build-release.mjs)` | `path.join` | `scripts/build-release.mjs:281` | `CONFIRMED` |
| `DATA_FLOW` | `__dirname (scripts/build-sea.mjs)` | `path.resolve` | `scripts/build-sea.mjs:6` | `CONFIRMED` |
| `DATA_FLOW` | `rootDir (scripts/build-sea.mjs)` | `path.join` | `scripts/build-sea.mjs:7` | `CONFIRMED` |
| `DATA_FLOW` | `distCli (scripts/build-sea.mjs)` | `fs.existsSync` | `scripts/build-sea.mjs:8` | `CONFIRMED` |
| `DATA_FLOW` | `distExecDir (scripts/build-sea.mjs)` | `fs.mkdirSync` | `scripts/build-sea.mjs:9` | `CONFIRMED` |
| `DATA_FLOW` | `distExecDir (scripts/build-sea.mjs)` | `path.join` | `scripts/build-sea.mjs:9` | `CONFIRMED` |
| `DATA_FLOW` | `targetName (scripts/build-sea.mjs)` | `path.join` | `scripts/build-sea.mjs:32` | `CONFIRMED` |
| `DATA_FLOW` | `targetBin (scripts/build-sea.mjs)` | `fs.copyFileSync` | `scripts/build-sea.mjs:39` | `CONFIRMED` |
| `DATA_FLOW` | `targetBin (scripts/build-sea.mjs)` | `fs.chmodSync` | `scripts/build-sea.mjs:39` | `CONFIRMED` |
| `DATA_FLOW` | `localPostject (scripts/build-sea.mjs)` | `fs.existsSync` | `scripts/build-sea.mjs:58` | `CONFIRMED` |
| `DATA_FLOW` | `injectCmd (scripts/build-sea.mjs)` | `spawnSync` | `scripts/build-sea.mjs:65` | `CONFIRMED` |
| `DATA_FLOW` | `injectArgs (scripts/build-sea.mjs)` | `spawnSync` | `scripts/build-sea.mjs:66` | `CONFIRMED` |
| `DATA_FLOW` | `PORT (server.ts)` | `app.listen` | `server.ts:40` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (server.ts)` | `path.join` | `server.ts:41` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (server.ts)` | `getCrossPlatformArtifactsInfo` | `server.ts:41` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (server.ts)` | `loadReleaseConfig` | `server.ts:41` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (server.ts)` | `buildCliBundleSync` | `server.ts:41` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (server.ts)` | `createDistributionZipBuffer` | `server.ts:41` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (server.ts)` | `buildInstallersSync` | `server.ts:41` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (server.ts)` | `buildReleasePackagesSync` | `server.ts:41` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (server.ts)` | `saveReleaseConfig` | `server.ts:41` | `CONFIRMED` |
| `DATA_FLOW` | `DEMO_WORKSPACE_ROOT (server.ts)` | `fs.existsSync` | `server.ts:42` | `CONFIRMED` |
| `DATA_FLOW` | `DEMO_WORKSPACE_ROOT (server.ts)` | `path.join` | `server.ts:42` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `fn` | `server.ts:117` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `reg.ensureProject` | `server.ts:117` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `engine.runFullScanAndLifecycle` | `server.ts:117` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `generateAllMarkdownDocs` | `server.ts:117` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `engine.evaluateCompliance` | `server.ts:117` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `getGitStatus` | `server.ts:117` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `engine.verifyFinding` | `server.ts:117` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `getDocsDir` | `server.ts:117` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `validateDocumentationConsistency` | `server.ts:117` | `CONFIRMED` |
| `DATA_FLOW` | `reg (server.ts)` | `fn` | `server.ts:118` | `CONFIRMED` |
| `DATA_FLOW` | `reg (server.ts)` | `generateAllMarkdownDocs` | `server.ts:118` | `CONFIRMED` |
| `DATA_FLOW` | `reg (server.ts)` | `validateDocumentationConsistency` | `server.ts:118` | `CONFIRMED` |
| `DATA_FLOW` | `engine (server.ts)` | `fn` | `server.ts:119` | `CONFIRMED` |
| `DATA_FLOW` | `payload (server.ts)` | `res.json` | `server.ts:145` | `CONFIRMED` |
| `DATA_FLOW` | `mode (server.ts)` | `includes` | `server.ts:231` | `CONFIRMED` |
| `DATA_FLOW` | `mode (server.ts)` | `reg.setEnforcementMode` | `server.ts:231` | `CONFIRMED` |
| `DATA_FLOW` | `detail (server.ts)` | `res.json` | `server.ts:263` | `CONFIRMED` |
| `DATA_FLOW` | `classification (server.ts)` | `includes` | `server.ts:336` | `CONFIRMED` |
| `DATA_FLOW` | `classification (server.ts)` | `engine.setDisposition` | `server.ts:336` | `CONFIRMED` |
| `DATA_FLOW` | `disposition (server.ts)` | `includes` | `server.ts:337` | `CONFIRMED` |
| `DATA_FLOW` | `disposition (server.ts)` | `engine.setDisposition` | `server.ts:337` | `CONFIRMED` |
| `DATA_FLOW` | `confidence (server.ts)` | `engine.setDisposition` | `server.ts:338` | `CONFIRMED` |
| `DATA_FLOW` | `proposedChanges (server.ts)` | `engine.createRemediationPlan` | `server.ts:355` | `CONFIRMED` |
| `DATA_FLOW` | `approver (server.ts)` | `engine.approveRemediationPlan` | `server.ts:368` | `CONFIRMED` |
| `DATA_FLOW` | `approver (server.ts)` | `String` | `server.ts:368` | `CONFIRMED` |
| `DATA_FLOW` | `rationale (server.ts)` | `engine.setDisposition` | `server.ts:392` | `CONFIRMED` |
| `DATA_FLOW` | `rationale (server.ts)` | `engine.closeFinding` | `server.ts:392` | `CONFIRMED` |
| `DATA_FLOW` | `reason (server.ts)` | `engine.reopenFinding` | `server.ts:404` | `CONFIRMED` |
| `DATA_FLOW` | `reason (server.ts)` | `String` | `server.ts:404` | `CONFIRMED` |
| `DATA_FLOW` | `graph (server.ts)` | `res.json` | `server.ts:469` | `CONFIRMED` |
| `DATA_FLOW` | `id (server.ts)` | `all` | `server.ts:522` | `CONFIRMED` |
| `DATA_FLOW` | `now (server.ts)` | `stableId` | `server.ts:524` | `CONFIRMED` |
| `DATA_FLOW` | `now (server.ts)` | `run` | `server.ts:524` | `CONFIRMED` |
| `DATA_FLOW` | `exId (server.ts)` | `run` | `server.ts:525` | `CONFIRMED` |
| `DATA_FLOW` | `result (server.ts)` | `res.json` | `server.ts:557` | `CONFIRMED` |
| `DATA_FLOW` | `p (server.ts)` | `fs.existsSync` | `server.ts:561` | `CONFIRMED` |
| `DATA_FLOW` | `p (server.ts)` | `fs.statSync` | `server.ts:561` | `CONFIRMED` |
| `DATA_FLOW` | `name (server.ts)` | `path.join` | `server.ts:578` | `CONFIRMED` |
| `DATA_FLOW` | `name (server.ts)` | `MANDATORY_DOC_FILES.includes` | `server.ts:578` | `CONFIRMED` |
| `DATA_FLOW` | `name (server.ts)` | `resolveContainedPath` | `server.ts:578` | `CONFIRMED` |
| `DATA_FLOW` | `docsDir (server.ts)` | `path.join` | `server.ts:585` | `CONFIRMED` |
| `DATA_FLOW` | `docsDir (server.ts)` | `resolveContainedPath` | `server.ts:585` | `CONFIRMED` |
| `DATA_FLOW` | `docs (server.ts)` | `Object.keys` | `server.ts:601` | `CONFIRMED` |
| `DATA_FLOW` | `suite (server.ts)` | `res.json` | `server.ts:613` | `CONFIRMED` |
| `DATA_FLOW` | `buffer (server.ts)` | `res.send` | `server.ts:635` | `CONFIRMED` |
| `DATA_FLOW` | `installerDir (server.ts)` | `resolveContainedPath` | `server.ts:674` | `CONFIRMED` |
| `DATA_FLOW` | `out (server.ts)` | `res.json` | `server.ts:682` | `CONFIRMED` |
| `DATA_FLOW` | `filename (server.ts)` | `resolveContainedPath` | `server.ts:691` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (server.ts)` | `resolveContainedPath` | `server.ts:696` | `CONFIRMED` |
| `DATA_FLOW` | `target (server.ts)` | `engine.analyzeChangeImpact` | `server.ts:698` | `CONFIRMED` |
| `DATA_FLOW` | `target (server.ts)` | `fs.existsSync` | `server.ts:698` | `CONFIRMED` |
| `DATA_FLOW` | `target (server.ts)` | `fs.readFileSync` | `server.ts:698` | `CONFIRMED` |
| `DATA_FLOW` | `target (server.ts)` | `res.sendFile` | `server.ts:698` | `CONFIRMED` |
| `DATA_FLOW` | `target (server.ts)` | `fs.statSync` | `server.ts:698` | `CONFIRMED` |
| `DATA_FLOW` | `distDir (server.ts)` | `path.join` | `server.ts:833` | `CONFIRMED` |
| `DATA_FLOW` | `splashPath (server.ts)` | `res.sendFile` | `server.ts:834` | `CONFIRMED` |
| `DATA_FLOW` | `indexPath (server.ts)` | `res.sendFile` | `server.ts:835` | `CONFIRMED` |
| `DATA_FLOW` | `loadData (src/App.tsx)` | `loadData` | `src/App.tsx:64` | `CONFIRMED` |
| `DATA_FLOW` | `ov (src/App.tsx)` | `setOverview` | `src/App.tsx:69` | `CONFIRMED` |
| `DATA_FLOW` | `item (src/apidacs/analyzer.ts)` | `walkAst` | `src/apidacs/analyzer.ts:88` | `CONFIRMED` |
| `DATA_FLOW` | `astNode (src/apidacs/analyzer.ts)` | `visitor` | `src/apidacs/analyzer.ts:93` | `CONFIRMED` |
| `DATA_FLOW` | `astNode (src/apidacs/analyzer.ts)` | `Object.keys` | `src/apidacs/analyzer.ts:93` | `CONFIRMED` |
| `DATA_FLOW` | `astNode (src/apidacs/analyzer.ts)` | `walkAst` | `src/apidacs/analyzer.ts:93` | `CONFIRMED` |
| `DATA_FLOW` | `giPath (src/apidacs/analyzer.ts)` | `fs.existsSync` | `src/apidacs/analyzer.ts:154` | `CONFIRMED` |
| `DATA_FLOW` | `giPath (src/apidacs/analyzer.ts)` | `fs.readFileSync` | `src/apidacs/analyzer.ts:154` | `CONFIRMED` |
| `DATA_FLOW` | `part (src/apidacs/analyzer.ts)` | `DEFAULT_IGNORE_DIRS.has` | `src/apidacs/analyzer.ts:169` | `CONFIRMED` |
| `DATA_FLOW` | `clean (src/apidacs/analyzer.ts)` | `parts.includes` | `src/apidacs/analyzer.ts:173` | `CONFIRMED` |
| `DATA_FLOW` | `gitIgnore (src/apidacs/analyzer.ts)` | `isIgnoredByPattern` | `src/apidacs/analyzer.ts:187` | `CONFIRMED` |
| `DATA_FLOW` | `fullPath (src/apidacs/analyzer.ts)` | `toCanonicalRelativePath` | `src/apidacs/analyzer.ts:199` | `CONFIRMED` |
| `DATA_FLOW` | `fullPath (src/apidacs/analyzer.ts)` | `recurse` | `src/apidacs/analyzer.ts:199` | `CONFIRMED` |
| `DATA_FLOW` | `fullPath (src/apidacs/analyzer.ts)` | `collected.push` | `src/apidacs/analyzer.ts:199` | `CONFIRMED` |
| `DATA_FLOW` | `fromDir (src/apidacs/analyzer.ts)` | `path.posix.join` | `src/apidacs/analyzer.ts:224` | `CONFIRMED` |
| `DATA_FLOW` | `cand (src/apidacs/analyzer.ts)` | `allRelPaths.has` | `src/apidacs/analyzer.ts:240` | `CONFIRMED` |
| `DATA_FLOW` | `next (src/apidacs/analyzer.ts)` | `visited.has` | `src/apidacs/analyzer.ts:260` | `CONFIRMED` |
| `DATA_FLOW` | `next (src/apidacs/analyzer.ts)` | `dfs` | `src/apidacs/analyzer.ts:260` | `CONFIRMED` |
| `DATA_FLOW` | `next (src/apidacs/analyzer.ts)` | `stack.has` | `src/apidacs/analyzer.ts:260` | `CONFIRMED` |
| `DATA_FLOW` | `next (src/apidacs/analyzer.ts)` | `pathList.indexOf` | `src/apidacs/analyzer.ts:260` | `CONFIRMED` |
| `DATA_FLOW` | `idx (src/apidacs/analyzer.ts)` | `pathList.slice` | `src/apidacs/analyzer.ts:264` | `CONFIRMED` |
| `DATA_FLOW` | `sig (src/apidacs/analyzer.ts)` | `seenSignatures.has` | `src/apidacs/analyzer.ts:267` | `CONFIRMED` |
| `DATA_FLOW` | `sig (src/apidacs/analyzer.ts)` | `seenSignatures.add` | `src/apidacs/analyzer.ts:267` | `CONFIRMED` |
| `DATA_FLOW` | `node (src/apidacs/analyzer.ts)` | `Array.isArray` | `src/apidacs/analyzer.ts:281` | `CONFIRMED` |
| `DATA_FLOW` | `node (src/apidacs/analyzer.ts)` | `visited.add` | `src/apidacs/analyzer.ts:281` | `CONFIRMED` |
| `DATA_FLOW` | `node (src/apidacs/analyzer.ts)` | `stack.add` | `src/apidacs/analyzer.ts:281` | `CONFIRMED` |
| `DATA_FLOW` | `node (src/apidacs/analyzer.ts)` | `pathList.push` | `src/apidacs/analyzer.ts:281` | `CONFIRMED` |
| `DATA_FLOW` | `node (src/apidacs/analyzer.ts)` | `adjacency.get` | `src/apidacs/analyzer.ts:281` | `CONFIRMED` |
| `DATA_FLOW` | `node (src/apidacs/analyzer.ts)` | `stack.delete` | `src/apidacs/analyzer.ts:281` | `CONFIRMED` |
| `DATA_FLOW` | `node (src/apidacs/analyzer.ts)` | `visited.has` | `src/apidacs/analyzer.ts:281` | `CONFIRMED` |
| `DATA_FLOW` | `node (src/apidacs/analyzer.ts)` | `dfs` | `src/apidacs/analyzer.ts:281` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/analyzer.ts)` | `loadGitIgnorePatterns` | `src/apidacs/analyzer.ts:292` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/analyzer.ts)` | `toCanonicalRelativePath` | `src/apidacs/analyzer.ts:292` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/analyzer.ts)` | `recurse` | `src/apidacs/analyzer.ts:292` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/analyzer.ts)` | `discoverSourceFiles` | `src/apidacs/analyzer.ts:292` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/analyzer.ts)` | `resolveImportTarget` | `src/apidacs/analyzer.ts:292` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/analyzer.ts)` | `path.join` | `src/apidacs/analyzer.ts:292` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/analyzer.ts)` | `safeSpawn` | `src/apidacs/analyzer.ts:292` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/analyzer.ts)` | `path.resolve` | `src/apidacs/analyzer.ts:292` | `CONFIRMED` |
| `DATA_FLOW` | `now (src/apidacs/analyzer.ts)` | `analyzePythonFile` | `src/apidacs/analyzer.ts:293` | `CONFIRMED` |
| `DATA_FLOW` | `files (src/apidacs/analyzer.ts)` | `dedupe` | `src/apidacs/analyzer.ts:296` | `CONFIRMED` |
| `DATA_FLOW` | `variables (src/apidacs/analyzer.ts)` | `analyzePythonFile` | `src/apidacs/analyzer.ts:297` | `CONFIRMED` |
| `DATA_FLOW` | `variables (src/apidacs/analyzer.ts)` | `dedupe` | `src/apidacs/analyzer.ts:297` | `CONFIRMED` |
| `DATA_FLOW` | `functions (src/apidacs/analyzer.ts)` | `analyzePythonFile` | `src/apidacs/analyzer.ts:298` | `CONFIRMED` |
| `DATA_FLOW` | `functions (src/apidacs/analyzer.ts)` | `dedupe` | `src/apidacs/analyzer.ts:298` | `CONFIRMED` |
| `DATA_FLOW` | `types (src/apidacs/analyzer.ts)` | `analyzePythonFile` | `src/apidacs/analyzer.ts:299` | `CONFIRMED` |
| `DATA_FLOW` | `types (src/apidacs/analyzer.ts)` | `dedupe` | `src/apidacs/analyzer.ts:299` | `CONFIRMED` |
| `DATA_FLOW` | `features (src/apidacs/analyzer.ts)` | `dedupe` | `src/apidacs/analyzer.ts:300` | `CONFIRMED` |
| `DATA_FLOW` | `edges (src/apidacs/analyzer.ts)` | `dedupe` | `src/apidacs/analyzer.ts:301` | `CONFIRMED` |
| `DATA_FLOW` | `tests (src/apidacs/analyzer.ts)` | `analyzePythonFile` | `src/apidacs/analyzer.ts:302` | `CONFIRMED` |
| `DATA_FLOW` | `tests (src/apidacs/analyzer.ts)` | `dedupe` | `src/apidacs/analyzer.ts:302` | `CONFIRMED` |
| `DATA_FLOW` | `diagnostics (src/apidacs/analyzer.ts)` | `analyzePythonFile` | `src/apidacs/analyzer.ts:303` | `CONFIRMED` |
| `DATA_FLOW` | `allRelPaths (src/apidacs/analyzer.ts)` | `resolveImportTarget` | `src/apidacs/analyzer.ts:306` | `CONFIRMED` |
| `DATA_FLOW` | `absFile (src/apidacs/analyzer.ts)` | `toCanonicalRelativePath` | `src/apidacs/analyzer.ts:308` | `CONFIRMED` |
| `DATA_FLOW` | `absFile (src/apidacs/analyzer.ts)` | `fs.readFileSync` | `src/apidacs/analyzer.ts:308` | `CONFIRMED` |
| `DATA_FLOW` | `relPath (src/apidacs/analyzer.ts)` | `allRelPaths.add` | `src/apidacs/analyzer.ts:309` | `CONFIRMED` |
| `DATA_FLOW` | `relPath (src/apidacs/analyzer.ts)` | `fileContentMap.set` | `src/apidacs/analyzer.ts:309` | `CONFIRMED` |
| `DATA_FLOW` | `relPath (src/apidacs/analyzer.ts)` | `path.extname` | `src/apidacs/analyzer.ts:309` | `CONFIRMED` |
| `DATA_FLOW` | `relPath (src/apidacs/analyzer.ts)` | `test` | `src/apidacs/analyzer.ts:309` | `CONFIRMED` |
| `DATA_FLOW` | `relPath (src/apidacs/analyzer.ts)` | `stableId` | `src/apidacs/analyzer.ts:309` | `CONFIRMED` |
| `DATA_FLOW` | `relPath (src/apidacs/analyzer.ts)` | `detectLanguage` | `src/apidacs/analyzer.ts:309` | `CONFIRMED` |
| `DATA_FLOW` | `ext (src/apidacs/analyzer.ts)` | `CODE_EXTENSIONS.has` | `src/apidacs/analyzer.ts:315` | `CONFIRMED` |
| `DATA_FLOW` | `fileAdjacency (src/apidacs/analyzer.ts)` | `findCycles` | `src/apidacs/analyzer.ts:345` | `CONFIRMED` |
| `DATA_FLOW` | `fileRec (src/apidacs/analyzer.ts)` | `analyzePythonFile` | `src/apidacs/analyzer.ts:348` | `CONFIRMED` |
| `DATA_FLOW` | `content (src/apidacs/analyzer.ts)` | `fileContentMap.set` | `src/apidacs/analyzer.ts:349` | `CONFIRMED` |
| `DATA_FLOW` | `content (src/apidacs/analyzer.ts)` | `hashNormalizedContent` | `src/apidacs/analyzer.ts:349` | `CONFIRMED` |
| `DATA_FLOW` | `content (src/apidacs/analyzer.ts)` | `Buffer.byteLength` | `src/apidacs/analyzer.ts:349` | `CONFIRMED` |
| `DATA_FLOW` | `content (src/apidacs/analyzer.ts)` | `analyzePythonFile` | `src/apidacs/analyzer.ts:349` | `CONFIRMED` |
| `DATA_FLOW` | `content (src/apidacs/analyzer.ts)` | `parse` | `src/apidacs/analyzer.ts:349` | `CONFIRMED` |
| `DATA_FLOW` | `token (src/apidacs/analyzer.ts)` | `stableId` | `src/apidacs/analyzer.ts:358` | `CONFIRMED` |
| `DATA_FLOW` | `ast (src/apidacs/analyzer.ts)` | `walkAst` | `src/apidacs/analyzer.ts:387` | `CONFIRMED` |
| `DATA_FLOW` | `fileExports (src/apidacs/analyzer.ts)` | `exportedSymbolsByFile.set` | `src/apidacs/analyzer.ts:414` | `CONFIRMED` |
| `DATA_FLOW` | `spec (src/apidacs/analyzer.ts)` | `resolveImportTarget` | `src/apidacs/analyzer.ts:440` | `CONFIRMED` |
| `DATA_FLOW` | `spec (src/apidacs/analyzer.ts)` | `stableId` | `src/apidacs/analyzer.ts:440` | `CONFIRMED` |
| `DATA_FLOW` | `targetFile (src/apidacs/analyzer.ts)` | `stableId` | `src/apidacs/analyzer.ts:442` | `CONFIRMED` |
| `DATA_FLOW` | `targetFile (src/apidacs/analyzer.ts)` | `importedSymbolsByTargetFile.has` | `src/apidacs/analyzer.ts:442` | `CONFIRMED` |
| `DATA_FLOW` | `targetFile (src/apidacs/analyzer.ts)` | `importedSymbolsByTargetFile.set` | `src/apidacs/analyzer.ts:442` | `CONFIRMED` |
| `DATA_FLOW` | `targetFile (src/apidacs/analyzer.ts)` | `importedSymbolsByTargetFile.get` | `src/apidacs/analyzer.ts:442` | `CONFIRMED` |
| `DATA_FLOW` | `targetLabel (src/apidacs/analyzer.ts)` | `stableId` | `src/apidacs/analyzer.ts:444` | `CONFIRMED` |
| `DATA_FLOW` | `idNode (src/apidacs/analyzer.ts)` | `extractTypeAnnotation` | `src/apidacs/analyzer.ts:522` | `CONFIRMED` |
| `DATA_FLOW` | `initNode (src/apidacs/analyzer.ts)` | `summarizeAstExpr` | `src/apidacs/analyzer.ts:529` | `CONFIRMED` |
| `DATA_FLOW` | `rec (src/apidacs/analyzer.ts)` | `localVars.set` | `src/apidacs/analyzer.ts:537` | `CONFIRMED` |
| `DATA_FLOW` | `fnNode (src/apidacs/analyzer.ts)` | `extractReturnType` | `src/apidacs/analyzer.ts:576` | `CONFIRMED` |
| `DATA_FLOW` | `pName (src/apidacs/analyzer.ts)` | `bodyIdentifiers.has` | `src/apidacs/analyzer.ts:610` | `CONFIRMED` |
| `DATA_FLOW` | `fnRec (src/apidacs/analyzer.ts)` | `localFunctions.set` | `src/apidacs/analyzer.ts:634` | `CONFIRMED` |
| `DATA_FLOW` | `fnRec (src/apidacs/analyzer.ts)` | `functions.push` | `src/apidacs/analyzer.ts:634` | `CONFIRMED` |
| `DATA_FLOW` | `callee (src/apidacs/analyzer.ts)` | `stableId` | `src/apidacs/analyzer.ts:658` | `CONFIRMED` |
| `DATA_FLOW` | `p (src/apidacs/analyzer.ts)` | `extractTypeAnnotation` | `src/apidacs/analyzer.ts:677` | `CONFIRMED` |
| `DATA_FLOW` | `typeName (src/apidacs/analyzer.ts)` | `stableId` | `src/apidacs/analyzer.ts:706` | `CONFIRMED` |
| `DATA_FLOW` | `typeName (src/apidacs/analyzer.ts)` | `fileExports.has` | `src/apidacs/analyzer.ts:706` | `CONFIRMED` |
| `DATA_FLOW` | `tag (src/apidacs/analyzer.ts)` | `test` | `src/apidacs/analyzer.ts:782` | `CONFIRMED` |
| `DATA_FLOW` | `attrName (src/apidacs/analyzer.ts)` | `test` | `src/apidacs/analyzer.ts:787` | `CONFIRMED` |
| `DATA_FLOW` | `cName (src/apidacs/analyzer.ts)` | `callees.push` | `src/apidacs/analyzer.ts:828` | `CONFIRMED` |
| `DATA_FLOW` | `cName (src/apidacs/analyzer.ts)` | `allCallNamesGlobal.has` | `src/apidacs/analyzer.ts:828` | `CONFIRMED` |
| `DATA_FLOW` | `cName (src/apidacs/analyzer.ts)` | `allCallNamesGlobal.set` | `src/apidacs/analyzer.ts:828` | `CONFIRMED` |
| `DATA_FLOW` | `cName (src/apidacs/analyzer.ts)` | `allCallNamesGlobal.get` | `src/apidacs/analyzer.ts:828` | `CONFIRMED` |
| `DATA_FLOW` | `cName (src/apidacs/analyzer.ts)` | `test` | `src/apidacs/analyzer.ts:828` | `CONFIRMED` |
| `DATA_FLOW` | `cName (src/apidacs/analyzer.ts)` | `localFunctions.get` | `src/apidacs/analyzer.ts:828` | `CONFIRMED` |
| `DATA_FLOW` | `testTitle (src/apidacs/analyzer.ts)` | `stableId` | `src/apidacs/analyzer.ts:831` | `CONFIRMED` |
| `DATA_FLOW` | `body (src/apidacs/analyzer.ts)` | `walkAst` | `src/apidacs/analyzer.ts:838` | `CONFIRMED` |
| `DATA_FLOW` | `cn (src/apidacs/analyzer.ts)` | `calls.push` | `src/apidacs/analyzer.ts:846` | `CONFIRMED` |
| `DATA_FLOW` | `cn (src/apidacs/analyzer.ts)` | `test` | `src/apidacs/analyzer.ts:846` | `CONFIRMED` |
| `DATA_FLOW` | `cn (src/apidacs/analyzer.ts)` | `covered.push` | `src/apidacs/analyzer.ts:846` | `CONFIRMED` |
| `DATA_FLOW` | `sym (src/apidacs/analyzer.ts)` | `testCoveredSymbolsGlobal.has` | `src/apidacs/analyzer.ts:867` | `CONFIRMED` |
| `DATA_FLOW` | `sym (src/apidacs/analyzer.ts)` | `testCoveredSymbolsGlobal.set` | `src/apidacs/analyzer.ts:867` | `CONFIRMED` |
| `DATA_FLOW` | `sym (src/apidacs/analyzer.ts)` | `testCoveredSymbolsGlobal.get` | `src/apidacs/analyzer.ts:867` | `CONFIRMED` |
| `DATA_FLOW` | `locStr (src/apidacs/analyzer.ts)` | `v.logOnlyReads.push` | `src/apidacs/analyzer.ts:923` | `CONFIRMED` |
| `DATA_FLOW` | `locStr (src/apidacs/analyzer.ts)` | `v.readLocations.push` | `src/apidacs/analyzer.ts:923` | `CONFIRMED` |
| `DATA_FLOW` | `calleeName (src/apidacs/analyzer.ts)` | `isLoggingCall` | `src/apidacs/analyzer.ts:925` | `CONFIRMED` |
| `DATA_FLOW` | `callTarget (src/apidacs/analyzer.ts)` | `stableId` | `src/apidacs/analyzer.ts:1036` | `CONFIRMED` |
| `DATA_FLOW` | `ep (src/apidacs/analyzer.ts)` | `backendEndpoints.has` | `src/apidacs/analyzer.ts:1152` | `CONFIRMED` |
| `DATA_FLOW` | `cycle (src/apidacs/analyzer.ts)` | `cycles.push` | `src/apidacs/analyzer.ts:1174` | `CONFIRMED` |
| `DATA_FLOW` | `tscBin (src/apidacs/analyzer.ts)` | `fs.existsSync` | `src/apidacs/analyzer.ts:1196` | `CONFIRMED` |
| `DATA_FLOW` | `cmd (src/apidacs/analyzer.ts)` | `safeSpawn` | `src/apidacs/analyzer.ts:1197` | `CONFIRMED` |
| `DATA_FLOW` | `args (src/apidacs/analyzer.ts)` | `safeSpawn` | `src/apidacs/analyzer.ts:1198` | `CONFIRMED` |
| `DATA_FLOW` | `lineText (src/apidacs/analyzer.ts)` | `test` | `src/apidacs/analyzer.ts:1203` | `CONFIRMED` |
| `DATA_FLOW` | `m (src/apidacs/analyzer.ts)` | `extractTypeAnnotation` | `src/apidacs/analyzer.ts:1204` | `CONFIRMED` |
| `DATA_FLOW` | `rel (src/apidacs/analyzer.ts)` | `isIgnoredByPattern` | `src/apidacs/analyzer.ts:1206` | `CONFIRMED` |
| `DATA_FLOW` | `rel (src/apidacs/analyzer.ts)` | `stableId` | `src/apidacs/analyzer.ts:1206` | `CONFIRMED` |
| `DATA_FLOW` | `line (src/apidacs/analyzer.ts)` | `String` | `src/apidacs/analyzer.ts:1309` | `CONFIRMED` |
| `DATA_FLOW` | `fnName (src/apidacs/analyzer.ts)` | `test` | `src/apidacs/analyzer.ts:1312` | `CONFIRMED` |
| `DATA_FLOW` | `fnName (src/apidacs/analyzer.ts)` | `stableId` | `src/apidacs/analyzer.ts:1312` | `CONFIRMED` |
| `DATA_FLOW` | `fnName (src/apidacs/analyzer.ts)` | `fileExports.has` | `src/apidacs/analyzer.ts:1312` | `CONFIRMED` |
| `DATA_FLOW` | `fnName (src/apidacs/analyzer.ts)` | `localFunctions.set` | `src/apidacs/analyzer.ts:1312` | `CONFIRMED` |
| `DATA_FLOW` | `varName (src/apidacs/analyzer.ts)` | `fileExports.has` | `src/apidacs/analyzer.ts:1375` | `CONFIRMED` |
| `DATA_FLOW` | `varName (src/apidacs/analyzer.ts)` | `stableId` | `src/apidacs/analyzer.ts:1375` | `CONFIRMED` |
| `DATA_FLOW` | `varName (src/apidacs/analyzer.ts)` | `inferIntendedConsumer` | `src/apidacs/analyzer.ts:1375` | `CONFIRMED` |
| `DATA_FLOW` | `varName (src/apidacs/analyzer.ts)` | `localVars.set` | `src/apidacs/analyzer.ts:1375` | `CONFIRMED` |
| `DATA_FLOW` | `varName (src/apidacs/analyzer.ts)` | `test` | `src/apidacs/analyzer.ts:1375` | `CONFIRMED` |
| `DATA_FLOW` | `varName (src/apidacs/analyzer.ts)` | `content.split` | `src/apidacs/analyzer.ts:1375` | `CONFIRMED` |
| `DATA_FLOW` | `v (src/apidacs/analyzer.ts)` | `variables.push` | `src/apidacs/analyzer.ts:1378` | `CONFIRMED` |
| `DATA_FLOW` | `arg (src/apidacs/cli.ts)` | `positional.push` | `src/apidacs/cli.ts:37` | `CONFIRMED` |
| `DATA_FLOW` | `eqIdx (src/apidacs/cli.ts)` | `arg.slice` | `src/apidacs/cli.ts:39` | `CONFIRMED` |
| `DATA_FLOW` | `asJson (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:125` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (src/apidacs/cli.ts)` | `installGitHooks` | `src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (src/apidacs/cli.ts)` | `startStandaloneServe` | `src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (src/apidacs/cli.ts)` | `registry.ensureProject` | `src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (src/apidacs/cli.ts)` | `engine.runFullScanAndLifecycle` | `src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (src/apidacs/cli.ts)` | `generateAllMarkdownDocs` | `src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (src/apidacs/cli.ts)` | `engine.evaluateCompliance` | `src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (src/apidacs/cli.ts)` | `engine.verifyFinding` | `src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (src/apidacs/cli.ts)` | `getGitStatus` | `src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (src/apidacs/cli.ts)` | `validateDocumentationConsistency` | `src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (src/apidacs/cli.ts)` | `reg.ensureProject` | `src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (src/apidacs/cli.ts)` | `all` | `src/apidacs/cli.ts:135` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (src/apidacs/cli.ts)` | `engine.setDisposition` | `src/apidacs/cli.ts:135` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (src/apidacs/cli.ts)` | `engine.closeFinding` | `src/apidacs/cli.ts:135` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (src/apidacs/cli.ts)` | `engine.reopenFinding` | `src/apidacs/cli.ts:135` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (src/apidacs/cli.ts)` | `engine.investigateFinding` | `src/apidacs/cli.ts:135` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (src/apidacs/cli.ts)` | `engine.createRemediationPlan` | `src/apidacs/cli.ts:135` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (src/apidacs/cli.ts)` | `engine.approveRemediationPlan` | `src/apidacs/cli.ts:135` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (src/apidacs/cli.ts)` | `get` | `src/apidacs/cli.ts:135` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (src/apidacs/cli.ts)` | `engine.verifyFinding` | `src/apidacs/cli.ts:135` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (src/apidacs/cli.ts)` | `includes` | `src/apidacs/cli.ts:135` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (src/apidacs/cli.ts)` | `engine.analyzeChangeImpact` | `src/apidacs/cli.ts:135` | `CONFIRMED` |
| `DATA_FLOW` | `port (src/apidacs/cli.ts)` | `startStandaloneServe` | `src/apidacs/cli.ts:172` | `CONFIRMED` |
| `DATA_FLOW` | `port (src/apidacs/cli.ts)` | `server.listen` | `src/apidacs/cli.ts:172` | `CONFIRMED` |
| `DATA_FLOW` | `registry (src/apidacs/cli.ts)` | `generateAllMarkdownDocs` | `src/apidacs/cli.ts:176` | `CONFIRMED` |
| `DATA_FLOW` | `registry (src/apidacs/cli.ts)` | `validateDocumentationConsistency` | `src/apidacs/cli.ts:176` | `CONFIRMED` |
| `DATA_FLOW` | `byState (src/apidacs/cli.ts)` | `Object.entries` | `src/apidacs/cli.ts:259` | `CONFIRMED` |
| `DATA_FLOW` | `summary (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:261` | `CONFIRMED` |
| `DATA_FLOW` | `hist (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:302` | `CONFIRMED` |
| `DATA_FLOW` | `cls (src/apidacs/cli.ts)` | `engine.setDisposition` | `src/apidacs/cli.ts:311` | `CONFIRMED` |
| `DATA_FLOW` | `disp (src/apidacs/cli.ts)` | `engine.setDisposition` | `src/apidacs/cli.ts:312` | `CONFIRMED` |
| `DATA_FLOW` | `conf (src/apidacs/cli.ts)` | `engine.setDisposition` | `src/apidacs/cli.ts:313` | `CONFIRMED` |
| `DATA_FLOW` | `rat (src/apidacs/cli.ts)` | `engine.setDisposition` | `src/apidacs/cli.ts:314` | `CONFIRMED` |
| `DATA_FLOW` | `f (src/apidacs/cli.ts)` | `engine.analyzeChangeImpact` | `src/apidacs/cli.ts:320` | `CONFIRMED` |
| `DATA_FLOW` | `reason (src/apidacs/cli.ts)` | `engine.reopenFinding` | `src/apidacs/cli.ts:336` | `CONFIRMED` |
| `DATA_FLOW` | `ev (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:372` | `CONFIRMED` |
| `DATA_FLOW` | `ev (src/apidacs/cli.ts)` | `JSON.stringify` | `src/apidacs/cli.ts:372` | `CONFIRMED` |
| `DATA_FLOW` | `plans (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:397` | `CONFIRMED` |
| `DATA_FLOW` | `plans (src/apidacs/cli.ts)` | `JSON.stringify` | `src/apidacs/cli.ts:397` | `CONFIRMED` |
| `DATA_FLOW` | `plan (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:406` | `CONFIRMED` |
| `DATA_FLOW` | `plan (src/apidacs/cli.ts)` | `JSON.stringify` | `src/apidacs/cli.ts:406` | `CONFIRMED` |
| `DATA_FLOW` | `res (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:414` | `CONFIRMED` |
| `DATA_FLOW` | `rows (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:448` | `CONFIRMED` |
| `DATA_FLOW` | `cycles (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:458` | `CONFIRMED` |
| `DATA_FLOW` | `cycles (src/apidacs/cli.ts)` | `JSON.stringify` | `src/apidacs/cli.ts:458` | `CONFIRMED` |
| `DATA_FLOW` | `filtered (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:466` | `CONFIRMED` |
| `DATA_FLOW` | `imp (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:477` | `CONFIRMED` |
| `DATA_FLOW` | `imp (src/apidacs/cli.ts)` | `JSON.stringify` | `src/apidacs/cli.ts:477` | `CONFIRMED` |
| `DATA_FLOW` | `impacts (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:482` | `CONFIRMED` |
| `DATA_FLOW` | `impacts (src/apidacs/cli.ts)` | `JSON.stringify` | `src/apidacs/cli.ts:482` | `CONFIRMED` |
| `DATA_FLOW` | `tests (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:490` | `CONFIRMED` |
| `DATA_FLOW` | `tests (src/apidacs/cli.ts)` | `JSON.stringify` | `src/apidacs/cli.ts:490` | `CONFIRMED` |
| `DATA_FLOW` | `list (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:496` | `CONFIRMED` |
| `DATA_FLOW` | `val (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:514` | `CONFIRMED` |
| `DATA_FLOW` | `docs (src/apidacs/cli.ts)` | `Object.keys` | `src/apidacs/cli.ts:522` | `CONFIRMED` |
| `DATA_FLOW` | `comp (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:549` | `CONFIRMED` |
| `DATA_FLOW` | `comp (src/apidacs/cli.ts)` | `JSON.stringify` | `src/apidacs/cli.ts:549` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (src/apidacs/docs.ts)` | `fs.existsSync` | `src/apidacs/docs.ts:312` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (src/apidacs/docs.ts)` | `fs.readFileSync` | `src/apidacs/docs.ts:312` | `CONFIRMED` |
| `DATA_FLOW` | `actual (src/apidacs/docs.ts)` | `hashNormalizedContent` | `src/apidacs/docs.ts:317` | `CONFIRMED` |
| `DATA_FLOW` | `docsDir (src/apidacs/docs.ts)` | `ensureDir` | `src/apidacs/docs.ts:335` | `CONFIRMED` |
| `DATA_FLOW` | `docsDir (src/apidacs/docs.ts)` | `path.join` | `src/apidacs/docs.ts:335` | `CONFIRMED` |
| `DATA_FLOW` | `name (src/apidacs/docs.ts)` | `path.join` | `src/apidacs/docs.ts:337` | `CONFIRMED` |
| `DATA_FLOW` | `name (src/apidacs/docs.ts)` | `missingFiles.push` | `src/apidacs/docs.ts:337` | `CONFIRMED` |
| `DATA_FLOW` | `name (src/apidacs/docs.ts)` | `driftedFiles.push` | `src/apidacs/docs.ts:337` | `CONFIRMED` |
| `DATA_FLOW` | `name (src/apidacs/docs.ts)` | `backup.set` | `src/apidacs/docs.ts:337` | `CONFIRMED` |
| `DATA_FLOW` | `p (src/apidacs/docs.ts)` | `fs.existsSync` | `src/apidacs/docs.ts:344` | `CONFIRMED` |
| `DATA_FLOW` | `p (src/apidacs/docs.ts)` | `fs.readFileSync` | `src/apidacs/docs.ts:344` | `CONFIRMED` |
| `DATA_FLOW` | `p (src/apidacs/docs.ts)` | `fs.unlinkSync` | `src/apidacs/docs.ts:344` | `CONFIRMED` |
| `DATA_FLOW` | `p (src/apidacs/docs.ts)` | `fs.writeFileSync` | `src/apidacs/docs.ts:344` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/git.ts)` | `safeSpawn` | `src/apidacs/git.ts:48` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/git.ts)` | `path.join` | `src/apidacs/git.ts:48` | `CONFIRMED` |
| `DATA_FLOW` | `gitDir (src/apidacs/git.ts)` | `fs.existsSync` | `src/apidacs/git.ts:49` | `CONFIRMED` |
| `DATA_FLOW` | `gitDir (src/apidacs/git.ts)` | `path.join` | `src/apidacs/git.ts:49` | `CONFIRMED` |
| `DATA_FLOW` | `hooksDir (src/apidacs/git.ts)` | `ensureDir` | `src/apidacs/git.ts:53` | `CONFIRMED` |
| `DATA_FLOW` | `hooksDir (src/apidacs/git.ts)` | `path.join` | `src/apidacs/git.ts:53` | `CONFIRMED` |
| `DATA_FLOW` | `preCommitPath (src/apidacs/git.ts)` | `fs.writeFileSync` | `src/apidacs/git.ts:56` | `CONFIRMED` |
| `DATA_FLOW` | `prePushPath (src/apidacs/git.ts)` | `fs.writeFileSync` | `src/apidacs/git.ts:57` | `CONFIRMED` |
| `DATA_FLOW` | `preCommitContent (src/apidacs/git.ts)` | `fs.writeFileSync` | `src/apidacs/git.ts:67` | `CONFIRMED` |
| `DATA_FLOW` | `prePushContent (src/apidacs/git.ts)` | `fs.writeFileSync` | `src/apidacs/git.ts:79` | `CONFIRMED` |
| `DATA_FLOW` | `scanMode (src/apidacs/lifecycle.ts)` | `stableId` | `src/apidacs/lifecycle.ts:53` | `CONFIRMED` |
| `DATA_FLOW` | `scanMode (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:53` | `CONFIRMED` |
| `DATA_FLOW` | `actor (src/apidacs/lifecycle.ts)` | `registry.transitionFindingState` | `src/apidacs/lifecycle.ts:54` | `CONFIRMED` |
| `DATA_FLOW` | `actor (src/apidacs/lifecycle.ts)` | `evaluateEvidenceFreshness` | `src/apidacs/lifecycle.ts:54` | `CONFIRMED` |
| `DATA_FLOW` | `actor (src/apidacs/lifecycle.ts)` | `registry.recordAuditEvent` | `src/apidacs/lifecycle.ts:54` | `CONFIRMED` |
| `DATA_FLOW` | `actor (src/apidacs/lifecycle.ts)` | `investigateFinding` | `src/apidacs/lifecycle.ts:54` | `CONFIRMED` |
| `DATA_FLOW` | `actor (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:54` | `CONFIRMED` |
| `DATA_FLOW` | `scanId (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:56` | `CONFIRMED` |
| `DATA_FLOW` | `scanId (src/apidacs/lifecycle.ts)` | `insertObservation` | `src/apidacs/lifecycle.ts:56` | `CONFIRMED` |
| `DATA_FLOW` | `scanId (src/apidacs/lifecycle.ts)` | `registry.recordAuditEvent` | `src/apidacs/lifecycle.ts:56` | `CONFIRMED` |
| `DATA_FLOW` | `scanId (src/apidacs/lifecycle.ts)` | `stableId` | `src/apidacs/lifecycle.ts:56` | `CONFIRMED` |
| `DATA_FLOW` | `analysis (src/apidacs/lifecycle.ts)` | `evaluateEvidenceFreshness` | `src/apidacs/lifecycle.ts:58` | `CONFIRMED` |
| `DATA_FLOW` | `diag (src/apidacs/lifecycle.ts)` | `reconcileDiagnostic` | `src/apidacs/lifecycle.ts:111` | `CONFIRMED` |
| `DATA_FLOW` | `diag (src/apidacs/lifecycle.ts)` | `insertObservation` | `src/apidacs/lifecycle.ts:111` | `CONFIRMED` |
| `DATA_FLOW` | `findingId (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:114` | `CONFIRMED` |
| `DATA_FLOW` | `findingId (src/apidacs/lifecycle.ts)` | `stableId` | `src/apidacs/lifecycle.ts:114` | `CONFIRMED` |
| `DATA_FLOW` | `findingId (src/apidacs/lifecycle.ts)` | `insertObservation` | `src/apidacs/lifecycle.ts:114` | `CONFIRMED` |
| `DATA_FLOW` | `findingId (src/apidacs/lifecycle.ts)` | `registry.transitionFindingState` | `src/apidacs/lifecycle.ts:114` | `CONFIRMED` |
| `DATA_FLOW` | `findingId (src/apidacs/lifecycle.ts)` | `observedFindingIds.add` | `src/apidacs/lifecycle.ts:114` | `CONFIRMED` |
| `DATA_FLOW` | `findingId (src/apidacs/lifecycle.ts)` | `queuedForInvestigation.push` | `src/apidacs/lifecycle.ts:114` | `CONFIRMED` |
| `DATA_FLOW` | `findingId (src/apidacs/lifecycle.ts)` | `get` | `src/apidacs/lifecycle.ts:114` | `CONFIRMED` |
| `DATA_FLOW` | `obsId (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:299` | `CONFIRMED` |
| `DATA_FLOW` | `fid (src/apidacs/lifecycle.ts)` | `investigateFinding` | `src/apidacs/lifecycle.ts:352` | `CONFIRMED` |
| `DATA_FLOW` | `fid (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:352` | `CONFIRMED` |
| `DATA_FLOW` | `fid (src/apidacs/lifecycle.ts)` | `get` | `src/apidacs/lifecycle.ts:352` | `CONFIRMED` |
| `DATA_FLOW` | `fid (src/apidacs/lifecycle.ts)` | `registry.transitionFindingState` | `src/apidacs/lifecycle.ts:352` | `CONFIRMED` |
| `DATA_FLOW` | `projectId (src/apidacs/lifecycle.ts)` | `get` | `src/apidacs/lifecycle.ts:400` | `CONFIRMED` |
| `DATA_FLOW` | `projectId (src/apidacs/lifecycle.ts)` | `all` | `src/apidacs/lifecycle.ts:400` | `CONFIRMED` |
| `DATA_FLOW` | `cycleNumber (src/apidacs/lifecycle.ts)` | `String` | `src/apidacs/lifecycle.ts:411` | `CONFIRMED` |
| `DATA_FLOW` | `cycleNumber (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:411` | `CONFIRMED` |
| `DATA_FLOW` | `invId (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:412` | `CONFIRMED` |
| `DATA_FLOW` | `invId (src/apidacs/lifecycle.ts)` | `stableId` | `src/apidacs/lifecycle.ts:412` | `CONFIRMED` |
| `DATA_FLOW` | `directRefs (src/apidacs/lifecycle.ts)` | `JSON.stringify` | `src/apidacs/lifecycle.ts:437` | `CONFIRMED` |
| `DATA_FLOW` | `indirectRefs (src/apidacs/lifecycle.ts)` | `JSON.stringify` | `src/apidacs/lifecycle.ts:438` | `CONFIRMED` |
| `DATA_FLOW` | `confidence (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:462` | `CONFIRMED` |
| `DATA_FLOW` | `impactCategory (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:463` | `CONFIRMED` |
| `DATA_FLOW` | `rationale (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:465` | `CONFIRMED` |
| `DATA_FLOW` | `rationale (src/apidacs/lifecycle.ts)` | `registry.transitionFindingState` | `src/apidacs/lifecycle.ts:465` | `CONFIRMED` |
| `DATA_FLOW` | `actualBehavior (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:466` | `CONFIRMED` |
| `DATA_FLOW` | `dataLifecycleSummary (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:529` | `CONFIRMED` |
| `DATA_FLOW` | `evId1 (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:562` | `CONFIRMED` |
| `DATA_FLOW` | `planId (src/apidacs/lifecycle.ts)` | `get` | `src/apidacs/lifecycle.ts:727` | `CONFIRMED` |
| `DATA_FLOW` | `planId (src/apidacs/lifecycle.ts)` | `stableId` | `src/apidacs/lifecycle.ts:727` | `CONFIRMED` |
| `DATA_FLOW` | `planId (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:727` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (src/apidacs/lifecycle.ts)` | `get` | `src/apidacs/lifecycle.ts:728` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (src/apidacs/lifecycle.ts)` | `all` | `src/apidacs/lifecycle.ts:728` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:728` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (src/apidacs/lifecycle.ts)` | `stableId` | `src/apidacs/lifecycle.ts:728` | `CONFIRMED` |
| `DATA_FLOW` | `symbol (src/apidacs/lifecycle.ts)` | `get` | `src/apidacs/lifecycle.ts:729` | `CONFIRMED` |
| `DATA_FLOW` | `symbol (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:729` | `CONFIRMED` |
| `DATA_FLOW` | `approvalId (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:814` | `CONFIRMED` |
| `DATA_FLOW` | `reopenedCount (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:912` | `CONFIRMED` |
| `DATA_FLOW` | `runId (src/apidacs/lifecycle.ts)` | `stableId` | `src/apidacs/lifecycle.ts:917` | `CONFIRMED` |
| `DATA_FLOW` | `runId (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:917` | `CONFIRMED` |
| `DATA_FLOW` | `regId (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:918` | `CONFIRMED` |
| `DATA_FLOW` | `disposition (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:1007` | `CONFIRMED` |
| `DATA_FLOW` | `disposition (src/apidacs/lifecycle.ts)` | `includes` | `src/apidacs/lifecycle.ts:1007` | `CONFIRMED` |
| `DATA_FLOW` | `classification (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:1008` | `CONFIRMED` |
| `DATA_FLOW` | `closureId (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:1085` | `CONFIRMED` |
| `DATA_FLOW` | `finalRationale (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:1086` | `CONFIRMED` |
| `DATA_FLOW` | `finalRationale (src/apidacs/lifecycle.ts)` | `registry.transitionFindingState` | `src/apidacs/lifecycle.ts:1086` | `CONFIRMED` |
| `DATA_FLOW` | `immutableHash (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:1087` | `CONFIRMED` |
| `DATA_FLOW` | `now (src/apidacs/lifecycle.ts)` | `stableId` | `src/apidacs/lifecycle.ts:1219` | `CONFIRMED` |
| `DATA_FLOW` | `now (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:1219` | `CONFIRMED` |
| `DATA_FLOW` | `now (src/apidacs/lifecycle.ts)` | `insertObservation` | `src/apidacs/lifecycle.ts:1219` | `CONFIRMED` |
| `DATA_FLOW` | `newRegressions (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:1235` | `CONFIRMED` |
| `DATA_FLOW` | `sumsPath (src/apidacs/packager.ts)` | `fs.existsSync` | `src/apidacs/packager.ts:62` | `CONFIRMED` |
| `DATA_FLOW` | `sumsPath (src/apidacs/packager.ts)` | `fs.readFileSync` | `src/apidacs/packager.ts:62` | `CONFIRMED` |
| `DATA_FLOW` | `cliBundlePath (src/apidacs/packager.ts)` | `fs.existsSync` | `src/apidacs/packager.ts:78` | `CONFIRMED` |
| `DATA_FLOW` | `cliBundlePath (src/apidacs/packager.ts)` | `fs.statSync` | `src/apidacs/packager.ts:78` | `CONFIRMED` |
| `DATA_FLOW` | `seaName (src/apidacs/packager.ts)` | `path.join` | `src/apidacs/packager.ts:82` | `CONFIRMED` |
| `DATA_FLOW` | `nativeSeaBinaryPath (src/apidacs/packager.ts)` | `fs.existsSync` | `src/apidacs/packager.ts:88` | `CONFIRMED` |
| `DATA_FLOW` | `nativeSeaBinaryPath (src/apidacs/packager.ts)` | `fs.statSync` | `src/apidacs/packager.ts:88` | `CONFIRMED` |
| `DATA_FLOW` | `universalZipPath (src/apidacs/packager.ts)` | `fs.existsSync` | `src/apidacs/packager.ts:92` | `CONFIRMED` |
| `DATA_FLOW` | `universalZipPath (src/apidacs/packager.ts)` | `fs.statSync` | `src/apidacs/packager.ts:92` | `CONFIRMED` |
| `DATA_FLOW` | `installerDir (src/apidacs/packager.ts)` | `fs.existsSync` | `src/apidacs/packager.ts:96` | `CONFIRMED` |
| `DATA_FLOW` | `installerDir (src/apidacs/packager.ts)` | `fs.readdirSync` | `src/apidacs/packager.ts:96` | `CONFIRMED` |
| `DATA_FLOW` | `installerDir (src/apidacs/packager.ts)` | `path.join` | `src/apidacs/packager.ts:96` | `CONFIRMED` |
| `DATA_FLOW` | `debPackageName (src/apidacs/packager.ts)` | `Boolean` | `src/apidacs/packager.ts:97` | `CONFIRMED` |
| `DATA_FLOW` | `iconsDir (src/apidacs/packager.ts)` | `path.join` | `src/apidacs/packager.ts:111` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (src/apidacs/packager.ts)` | `path.join` | `src/apidacs/packager.ts:118` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (src/apidacs/packager.ts)` | `fs.existsSync` | `src/apidacs/packager.ts:118` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (src/apidacs/packager.ts)` | `readSha256Sums` | `src/apidacs/packager.ts:118` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (src/apidacs/packager.ts)` | `fs.readdirSync` | `src/apidacs/packager.ts:118` | `CONFIRMED` |
| `DATA_FLOW` | `filename (src/apidacs/packager.ts)` | `path.join` | `src/apidacs/packager.ts:123` | `CONFIRMED` |
| `DATA_FLOW` | `filename (src/apidacs/packager.ts)` | `detectArtifactPlatform` | `src/apidacs/packager.ts:123` | `CONFIRMED` |
| `DATA_FLOW` | `outDir (src/apidacs/packager.ts)` | `ensureDir` | `src/apidacs/packager.ts:195` | `CONFIRMED` |
| `DATA_FLOW` | `outDir (src/apidacs/packager.ts)` | `path.join` | `src/apidacs/packager.ts:195` | `CONFIRMED` |
| `DATA_FLOW` | `outFile (src/apidacs/packager.ts)` | `fs.existsSync` | `src/apidacs/packager.ts:197` | `CONFIRMED` |
| `DATA_FLOW` | `outFile (src/apidacs/packager.ts)` | `fs.statSync` | `src/apidacs/packager.ts:197` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/packager.ts)` | `loadReleaseConfig` | `src/apidacs/packager.ts:234` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/packager.ts)` | `path.join` | `src/apidacs/packager.ts:234` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/packager.ts)` | `safeSpawn` | `src/apidacs/packager.ts:234` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/packager.ts)` | `buildCliBundleSync` | `src/apidacs/packager.ts:234` | `CONFIRMED` |
| `DATA_FLOW` | `cliPath (src/apidacs/packager.ts)` | `fs.existsSync` | `src/apidacs/packager.ts:235` | `CONFIRMED` |
| `DATA_FLOW` | `cliPath (src/apidacs/packager.ts)` | `fs.readFileSync` | `src/apidacs/packager.ts:235` | `CONFIRMED` |
| `DATA_FLOW` | `rel (src/apidacs/packager.ts)` | `path.join` | `src/apidacs/packager.ts:275` | `CONFIRMED` |
| `DATA_FLOW` | `rel (src/apidacs/packager.ts)` | `zip.file` | `src/apidacs/packager.ts:275` | `CONFIRMED` |
| `DATA_FLOW` | `full (src/apidacs/packager.ts)` | `fs.statSync` | `src/apidacs/packager.ts:276` | `CONFIRMED` |
| `DATA_FLOW` | `full (src/apidacs/packager.ts)` | `fs.readFileSync` | `src/apidacs/packager.ts:276` | `CONFIRMED` |
| `DATA_FLOW` | `full (src/apidacs/packager.ts)` | `fs.existsSync` | `src/apidacs/packager.ts:276` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/platform.ts)` | `path.relative` | `src/apidacs/platform.ts:37` | `CONFIRMED` |
| `DATA_FLOW` | `absTarget (src/apidacs/platform.ts)` | `path.relative` | `src/apidacs/platform.ts:38` | `CONFIRMED` |
| `DATA_FLOW` | `absBase (src/apidacs/platform.ts)` | `path.resolve` | `src/apidacs/platform.ts:47` | `CONFIRMED` |
| `DATA_FLOW` | `normalized (src/apidacs/platform.ts)` | `update` | `src/apidacs/platform.ts:60` | `CONFIRMED` |
| `DATA_FLOW` | `SCHEMA_VERSION (src/apidacs/registry.ts)` | `get` | `src/apidacs/registry.ts:23` | `CONFIRMED` |
| `DATA_FLOW` | `SCHEMA_VERSION (src/apidacs/registry.ts)` | `run` | `src/apidacs/registry.ts:23` | `CONFIRMED` |
| `DATA_FLOW` | `resolvedRoot (src/apidacs/registry.ts)` | `path.join` | `src/apidacs/registry.ts:30` | `CONFIRMED` |
| `DATA_FLOW` | `apidacsDir (src/apidacs/registry.ts)` | `ensureDir` | `src/apidacs/registry.ts:31` | `CONFIRMED` |
| `DATA_FLOW` | `apidacsDir (src/apidacs/registry.ts)` | `path.join` | `src/apidacs/registry.ts:31` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/registry.ts)` | `path.join` | `src/apidacs/registry.ts:62` | `CONFIRMED` |
| `DATA_FLOW` | `backupDir (src/apidacs/registry.ts)` | `ensureDir` | `src/apidacs/registry.ts:63` | `CONFIRMED` |
| `DATA_FLOW` | `backupDir (src/apidacs/registry.ts)` | `path.join` | `src/apidacs/registry.ts:63` | `CONFIRMED` |
| `DATA_FLOW` | `target (src/apidacs/registry.ts)` | `fs.copyFileSync` | `src/apidacs/registry.ts:66` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/registry.ts)` | `path.basename` | `src/apidacs/registry.ts:549` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/registry.ts)` | `run` | `src/apidacs/registry.ts:549` | `CONFIRMED` |
| `DATA_FLOW` | `projName (src/apidacs/registry.ts)` | `run` | `src/apidacs/registry.ts:563` | `CONFIRMED` |
| `DATA_FLOW` | `id (src/apidacs/registry.ts)` | `get` | `src/apidacs/registry.ts:594` | `CONFIRMED` |
| `DATA_FLOW` | `id (src/apidacs/registry.ts)` | `run` | `src/apidacs/registry.ts:594` | `CONFIRMED` |
| `DATA_FLOW` | `current (src/apidacs/registry.ts)` | `stableId` | `src/apidacs/registry.ts:616` | `CONFIRMED` |
| `DATA_FLOW` | `current (src/apidacs/registry.ts)` | `run` | `src/apidacs/registry.ts:616` | `CONFIRMED` |
| `DATA_FLOW` | `now (src/apidacs/registry.ts)` | `run` | `src/apidacs/registry.ts:622` | `CONFIRMED` |
| `DATA_FLOW` | `now (src/apidacs/registry.ts)` | `stableId` | `src/apidacs/registry.ts:622` | `CONFIRMED` |
| `DATA_FLOW` | `histId (src/apidacs/registry.ts)` | `run` | `src/apidacs/registry.ts:626` | `CONFIRMED` |
| `DATA_FLOW` | `fn (src/apidacs/registry.ts)` | `fn` | `src/apidacs/registry.ts:731` | `CONFIRMED` |
| `DATA_FLOW` | `DEFAULT_RELEASE_CONFIG (src/apidacs/release-config.ts)` | `validateAndNormalizeReleaseConfig` | `src/apidacs/release-config.ts:30` | `CONFIRMED` |
| `DATA_FLOW` | `versionRaw (src/apidacs/release-config.ts)` | `test` | `src/apidacs/release-config.ts:56` | `CONFIRMED` |
| `DATA_FLOW` | `maintainerEmail (src/apidacs/release-config.ts)` | `test` | `src/apidacs/release-config.ts:62` | `CONFIRMED` |
| `DATA_FLOW` | `bundleId (src/apidacs/release-config.ts)` | `test` | `src/apidacs/release-config.ts:67` | `CONFIRMED` |
| `DATA_FLOW` | `repository (src/apidacs/release-config.ts)` | `test` | `src/apidacs/release-config.ts:72` | `CONFIRMED` |
| `DATA_FLOW` | `parsed (src/apidacs/release-config.ts)` | `validateAndNormalizeReleaseConfig` | `src/apidacs/release-config.ts:108` | `CONFIRMED` |
| `DATA_FLOW` | `current (src/apidacs/release-config.ts)` | `validateAndNormalizeReleaseConfig` | `src/apidacs/release-config.ts:119` | `CONFIRMED` |
| `DATA_FLOW` | `normalized (src/apidacs/release-config.ts)` | `JSON.stringify` | `src/apidacs/release-config.ts:120` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (src/apidacs/release-config.ts)` | `fs.existsSync` | `src/apidacs/release-config.ts:121` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (src/apidacs/release-config.ts)` | `fs.readFileSync` | `src/apidacs/release-config.ts:121` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (src/apidacs/release-config.ts)` | `path.dirname` | `src/apidacs/release-config.ts:121` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (src/apidacs/release-config.ts)` | `fs.writeFileSync` | `src/apidacs/release-config.ts:121` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/selftest.ts)` | `path.join` | `src/apidacs/selftest.ts:29` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/selftest.ts)` | `fn` | `src/apidacs/selftest.ts:29` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/selftest.ts)` | `fs.rmSync` | `src/apidacs/selftest.ts:29` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/selftest.ts)` | `engine.runFullScanAndLifecycle` | `src/apidacs/selftest.ts:29` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/selftest.ts)` | `reg.ensureProject` | `src/apidacs/selftest.ts:29` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/selftest.ts)` | `engine.verifyFinding` | `src/apidacs/selftest.ts:29` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/selftest.ts)` | `generateAllMarkdownDocs` | `src/apidacs/selftest.ts:29` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/selftest.ts)` | `validateDocumentationConsistency` | `src/apidacs/selftest.ts:29` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/selftest.ts)` | `getDocsDir` | `src/apidacs/selftest.ts:29` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/selftest.ts)` | `engine.evaluateCompliance` | `src/apidacs/selftest.ts:29` | `CONFIRMED` |
| `DATA_FLOW` | `target (src/apidacs/selftest.ts)` | `path.dirname` | `src/apidacs/selftest.ts:32` | `CONFIRMED` |
| `DATA_FLOW` | `target (src/apidacs/selftest.ts)` | `fs.writeFileSync` | `src/apidacs/selftest.ts:32` | `CONFIRMED` |
| `DATA_FLOW` | `fid (src/apidacs/selftest.ts)` | `engine.closeFinding` | `src/apidacs/selftest.ts:388` | `CONFIRMED` |
| `DATA_FLOW` | `fid (src/apidacs/selftest.ts)` | `engine.createRemediationPlan` | `src/apidacs/selftest.ts:388` | `CONFIRMED` |
| `DATA_FLOW` | `fid (src/apidacs/selftest.ts)` | `engine.verifyFinding` | `src/apidacs/selftest.ts:388` | `CONFIRMED` |
| `DATA_FLOW` | `reg (src/apidacs/selftest.ts)` | `generateAllMarkdownDocs` | `src/apidacs/selftest.ts:482` | `CONFIRMED` |
| `DATA_FLOW` | `reg (src/apidacs/selftest.ts)` | `validateDocumentationConsistency` | `src/apidacs/selftest.ts:482` | `CONFIRMED` |
| `DATA_FLOW` | `data (src/components/AcceptanceView.tsx)` | `setSuite` | `src/components/AcceptanceView.tsx:13` | `CONFIRMED` |
| `DATA_FLOW` | `q (src/components/ArchitectureView.tsx)` | `includes` | `src/components/ArchitectureView.tsx:90` | `CONFIRMED` |
| `DATA_FLOW` | `payloadStr (src/components/ChatView.tsx)` | `JSON.parse` | `src/components/ChatView.tsx:120` | `CONFIRMED` |
| `DATA_FLOW` | `msg (src/components/ChatView.tsx)` | `setErrorMsg` | `src/components/ChatView.tsx:134` | `CONFIRMED` |
| `DATA_FLOW` | `nextRole (src/components/ChatView.tsx)` | `setSelectedRoleId` | `src/components/ChatView.tsx:196` | `CONFIRMED` |
| `DATA_FLOW` | `q (src/components/FindingsView.tsx)` | `includes` | `src/components/FindingsView.tsx:41` | `CONFIRMED` |
| `DATA_FLOW` | `data (src/components/FindingsView.tsx)` | `setDetail` | `src/components/FindingsView.tsx:95` | `CONFIRMED` |
| `DATA_FLOW` | `distDir (vite.config.ts)` | `path.resolve` | `vite.config.ts:22` | `CONFIRMED` |
| `DATA_FLOW` | `distDir (vite.config.ts)` | `fs.existsSync` | `vite.config.ts:22` | `CONFIRMED` |
| `DATA_FLOW` | `srcAssets (vite.config.ts)` | `fs.existsSync` | `vite.config.ts:23` | `CONFIRMED` |
| `DATA_FLOW` | `srcAssets (vite.config.ts)` | `fs.cpSync` | `vite.config.ts:23` | `CONFIRMED` |
| `DATA_FLOW` | `distAssets (vite.config.ts)` | `fs.cpSync` | `vite.config.ts:24` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-cli.mjs` | `esbuild` | `scripts/build-cli.mjs:1` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-cli.mjs` | `node:fs` | `scripts/build-cli.mjs:2` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-cli.mjs` | `node:path` | `scripts/build-cli.mjs:3` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-cli.mjs` | `node:url` | `scripts/build-cli.mjs:4` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-installers.mjs` | `node:fs` | `scripts/build-installers.mjs:1` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-installers.mjs` | `node:path` | `scripts/build-installers.mjs:2` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-installers.mjs` | `node:child_process` | `scripts/build-installers.mjs:3` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-installers.mjs` | `node:url` | `scripts/build-installers.mjs:4` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-installers.mjs` | `jszip` | `scripts/build-installers.mjs:5` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-release.mjs` | `node:crypto` | `scripts/build-release.mjs:1` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-release.mjs` | `node:fs` | `scripts/build-release.mjs:2` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-release.mjs` | `node:path` | `scripts/build-release.mjs:3` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-release.mjs` | `node:child_process` | `scripts/build-release.mjs:4` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-release.mjs` | `node:url` | `scripts/build-release.mjs:5` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-release.mjs` | `jszip` | `scripts/build-release.mjs:6` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-sea.mjs` | `node:fs` | `scripts/build-sea.mjs:1` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-sea.mjs` | `node:path` | `scripts/build-sea.mjs:2` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-sea.mjs` | `node:child_process` | `scripts/build-sea.mjs:3` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-sea.mjs` | `node:url` | `scripts/build-sea.mjs:4` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `express` | `server.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `node:fs` | `server.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `node:path` | `server.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `vite` | `server.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/docs.ts` | `server.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/gemini-chat.ts` | `server.ts:12` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/git.ts` | `server.ts:20` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/lifecycle.ts` | `server.ts:21` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/packager.ts` | `server.ts:22` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/platform.ts` | `server.ts:29` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/release-config.ts` | `server.ts:30` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/registry.ts` | `server.ts:31` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/selftest.ts` | `server.ts:32` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/types.ts` | `server.ts:33` | `CONFIRMED` |
| `FILE_IMPORT` | `src/App.tsx` | `lucide-react` | `src/App.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/App.tsx` | `react` | `src/App.tsx:13` | `CONFIRMED` |
| `FILE_IMPORT` | `src/App.tsx` | `src/components/AcceptanceView.tsx` | `src/App.tsx:14` | `CONFIRMED` |
| `FILE_IMPORT` | `src/App.tsx` | `src/components/ArchitectureView.tsx` | `src/App.tsx:15` | `CONFIRMED` |
| `FILE_IMPORT` | `src/App.tsx` | `src/components/DocsView.tsx` | `src/App.tsx:16` | `CONFIRMED` |
| `FILE_IMPORT` | `src/App.tsx` | `src/components/ExecutablesView.tsx` | `src/App.tsx:17` | `CONFIRMED` |
| `FILE_IMPORT` | `src/App.tsx` | `src/components/FindingsView.tsx` | `src/App.tsx:18` | `CONFIRMED` |
| `FILE_IMPORT` | `src/App.tsx` | `src/components/OverviewView.tsx` | `src/App.tsx:19` | `CONFIRMED` |
| `FILE_IMPORT` | `src/App.tsx` | `src/types/apidacs.ts` | `src/App.tsx:20` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/analyzer.ts` | `node:fs` | `src/apidacs/analyzer.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/analyzer.ts` | `node:path` | `src/apidacs/analyzer.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/analyzer.ts` | `@babel/parser` | `src/apidacs/analyzer.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/analyzer.ts` | `src/apidacs/platform.ts` | `src/apidacs/analyzer.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/analyzer.ts` | `src/apidacs/types.ts` | `src/apidacs/analyzer.ts:10` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/cli-entry.ts` | `src/apidacs/cli.ts` | `src/apidacs/cli-entry.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/cli.ts` | `node:fs` | `src/apidacs/cli.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/cli.ts` | `node:http` | `src/apidacs/cli.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/cli.ts` | `node:path` | `src/apidacs/cli.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/cli.ts` | `src/apidacs/docs.ts` | `src/apidacs/cli.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/cli.ts` | `src/apidacs/git.ts` | `src/apidacs/cli.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/cli.ts` | `src/apidacs/lifecycle.ts` | `src/apidacs/cli.ts:6` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/cli.ts` | `src/apidacs/platform.ts` | `src/apidacs/cli.ts:7` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/cli.ts` | `src/apidacs/registry.ts` | `src/apidacs/cli.ts:8` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/cli.ts` | `src/apidacs/selftest.ts` | `src/apidacs/cli.ts:9` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/cli.ts` | `src/apidacs/types.ts` | `src/apidacs/cli.ts:10` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/docs.ts` | `node:fs` | `src/apidacs/docs.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/docs.ts` | `node:path` | `src/apidacs/docs.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/docs.ts` | `src/apidacs/platform.ts` | `src/apidacs/docs.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/docs.ts` | `src/apidacs/registry.ts` | `src/apidacs/docs.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/gemini-chat.ts` | `@google/genai` | `src/apidacs/gemini-chat.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/git.ts` | `node:fs` | `src/apidacs/git.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/git.ts` | `node:path` | `src/apidacs/git.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/git.ts` | `src/apidacs/platform.ts` | `src/apidacs/git.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/lifecycle.ts` | `node:crypto` | `src/apidacs/lifecycle.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/lifecycle.ts` | `src/apidacs/analyzer.ts` | `src/apidacs/lifecycle.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/lifecycle.ts` | `src/apidacs/git.ts` | `src/apidacs/lifecycle.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/lifecycle.ts` | `src/apidacs/platform.ts` | `src/apidacs/lifecycle.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/lifecycle.ts` | `src/apidacs/registry.ts` | `src/apidacs/lifecycle.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/lifecycle.ts` | `src/apidacs/types.ts` | `src/apidacs/lifecycle.ts:6` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/packager.ts` | `node:crypto` | `src/apidacs/packager.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/packager.ts` | `node:fs` | `src/apidacs/packager.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/packager.ts` | `node:path` | `src/apidacs/packager.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/packager.ts` | `jszip` | `src/apidacs/packager.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/packager.ts` | `src/apidacs/git.ts` | `src/apidacs/packager.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/packager.ts` | `src/apidacs/platform.ts` | `src/apidacs/packager.ts:6` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/packager.ts` | `src/apidacs/release-config.ts` | `src/apidacs/packager.ts:7` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/platform.ts` | `node:crypto` | `src/apidacs/platform.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/platform.ts` | `node:fs` | `src/apidacs/platform.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/platform.ts` | `node:os` | `src/apidacs/platform.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/platform.ts` | `node:path` | `src/apidacs/platform.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/platform.ts` | `node:child_process` | `src/apidacs/platform.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/registry.ts` | `node:fs` | `src/apidacs/registry.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/registry.ts` | `node:path` | `src/apidacs/registry.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/registry.ts` | `node:sqlite` | `src/apidacs/registry.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/registry.ts` | `src/apidacs/platform.ts` | `src/apidacs/registry.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/registry.ts` | `src/apidacs/types.ts` | `src/apidacs/registry.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/release-config.ts` | `node:fs` | `src/apidacs/release-config.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/release-config.ts` | `node:path` | `src/apidacs/release-config.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/release-config.ts` | `src/apidacs/platform.ts` | `src/apidacs/release-config.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/selftest.ts` | `node:fs` | `src/apidacs/selftest.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/selftest.ts` | `node:os` | `src/apidacs/selftest.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/selftest.ts` | `node:path` | `src/apidacs/selftest.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/selftest.ts` | `src/apidacs/docs.ts` | `src/apidacs/selftest.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/selftest.ts` | `src/apidacs/lifecycle.ts` | `src/apidacs/selftest.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/selftest.ts` | `src/apidacs/registry.ts` | `src/apidacs/selftest.ts:6` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/selftest.ts` | `src/apidacs/types.ts` | `src/apidacs/selftest.ts:7` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/AcceptanceView.tsx` | `lucide-react` | `src/components/AcceptanceView.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/AcceptanceView.tsx` | `react` | `src/components/AcceptanceView.tsx:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/AcceptanceView.tsx` | `src/types/apidacs.ts` | `src/components/AcceptanceView.tsx:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/ArchitectureView.tsx` | `lucide-react` | `src/components/ArchitectureView.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/ArchitectureView.tsx` | `react` | `src/components/ArchitectureView.tsx:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/ChatView.tsx` | `lucide-react` | `src/components/ChatView.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/ChatView.tsx` | `react` | `src/components/ChatView.tsx:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/ChatView.tsx` | `src/types/apidacs.ts` | `src/components/ChatView.tsx:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/DocsView.tsx` | `lucide-react` | `src/components/DocsView.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/DocsView.tsx` | `react` | `src/components/DocsView.tsx:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/ExecutablesView.tsx` | `lucide-react` | `src/components/ExecutablesView.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/ExecutablesView.tsx` | `react` | `src/components/ExecutablesView.tsx:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/ExecutablesView.tsx` | `src/types/apidacs.ts` | `src/components/ExecutablesView.tsx:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/FindingsView.tsx` | `lucide-react` | `src/components/FindingsView.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/FindingsView.tsx` | `react` | `src/components/FindingsView.tsx:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/FindingsView.tsx` | `src/types/apidacs.ts` | `src/components/FindingsView.tsx:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/OverviewView.tsx` | `lucide-react` | `src/components/OverviewView.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/OverviewView.tsx` | `src/types/apidacs.ts` | `src/components/OverviewView.tsx:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/main.tsx` | `react-dom/client` | `src/main.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/main.tsx` | `src/App.tsx` | `src/main.tsx:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/main.tsx` | `src/index.css` | `src/main.tsx:3` | `CONFIRMED` |
| `FILE_IMPORT` | `vite.config.ts` | `@tailwindcss/vite` | `vite.config.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `vite.config.ts` | `@vitejs/plugin-react` | `vite.config.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `vite.config.ts` | `fs` | `vite.config.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `vite.config.ts` | `path` | `vite.config.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `vite.config.ts` | `vite` | `vite.config.ts:5` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadConfig()` | `path.join()` | `scripts/build-release.mjs:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadConfig()` | `fs.existsSync()` | `scripts/build-release.mjs:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadConfig()` | `JSON.parse()` | `scripts/build-release.mjs:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadConfig()` | `fs.readFileSync()` | `scripts/build-release.mjs:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `sha256File()` | `crypto.createHash()` | `scripts/build-release.mjs:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `sha256File()` | `hash.update()` | `scripts/build-release.mjs:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `sha256File()` | `fs.readFileSync()` | `scripts/build-release.mjs:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `sha256File()` | `hash.digest()` | `scripts/build-release.mjs:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `writeAtomic()` | `fs.writeFileSync()` | `scripts/build-release.mjs:37` | `CONFIRMED` |
| `FUNCTION_CALL` | `writeAtomic()` | `fs.renameSync()` | `scripts/build-release.mjs:37` | `CONFIRMED` |
| `FUNCTION_CALL` | `addOptionalIcons()` | `fs.existsSync()` | `scripts/build-release.mjs:99` | `CONFIRMED` |
| `FUNCTION_CALL` | `addOptionalIcons()` | `path.join()` | `scripts/build-release.mjs:99` | `CONFIRMED` |
| `FUNCTION_CALL` | `addOptionalIcons()` | `list.push()` | `scripts/build-release.mjs:99` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildZipArchive()` | `path.join()` | `scripts/build-release.mjs:107` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildZipArchive()` | `fs.existsSync()` | `scripts/build-release.mjs:107` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildZipArchive()` | `rel.endsWith()` | `scripts/build-release.mjs:107` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildZipArchive()` | `rel.startsWith()` | `scripts/build-release.mjs:107` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildZipArchive()` | `zip.file()` | `scripts/build-release.mjs:107` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildZipArchive()` | `fs.readFileSync()` | `scripts/build-release.mjs:107` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildZipArchive()` | `zip.generateAsync()` | `scripts/build-release.mjs:107` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildZipArchive()` | `writeAtomic()` | `scripts/build-release.mjs:107` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureDemoWorkspace()` | `fs.existsSync()` | `server.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureDemoWorkspace()` | `ensureDir()` | `server.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureDemoWorkspace()` | `path.join()` | `server.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureDemoWorkspace()` | `fs.writeFileSync()` | `server.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `getActiveRoot()` | `ensureDemoWorkspace()` | `server.ts:112` | `CONFIRMED` |
| `FUNCTION_CALL` | `withRegistry()` | `getActiveRoot()` | `server.ts:116` | `CONFIRMED` |
| `FUNCTION_CALL` | `withRegistry()` | `fn()` | `server.ts:116` | `CONFIRMED` |
| `FUNCTION_CALL` | `withRegistry()` | `reg.close()` | `server.ts:116` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `withRegistry()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `reg.ensureProject()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `get()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `reg.db.prepare()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.runFullScanAndLifecycle()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `generateAllMarkdownDocs()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `express()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `app.use()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `express.json()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `app.get()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.evaluateCompliance()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.getFindingSummaries()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `all()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `getGitStatus()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `getCrossPlatformArtifactsInfo()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `res.json()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `json()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `res.status()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `app.post()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `Boolean()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `includes()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `Object.values()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `loadReleaseConfig()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `reg.setEnforcementMode()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `find()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.investigateFinding()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `String()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.setDisposition()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.createRemediationPlan()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `req.body.approver.trim()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.approveRemediationPlan()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.verifyFinding()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.closeFinding()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `req.body.reason.trim()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.reopenFinding()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `rows.map()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `safeJsonParse()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `trim()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.analyzeChangeImpact()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `toISOString()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `stableId()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `run()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `getDocsDir()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `validateDocumentationConsistency()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `MANDATORY_DOC_FILES.map()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `path.join()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `fs.existsSync()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `fs.statSync()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `MANDATORY_DOC_FILES.includes()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `resolveContainedPath()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `fs.readFileSync()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `Object.keys()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `runSelfTestSuite()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `buildCliBundleSync()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `createDistributionZipBuffer()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `res.setHeader()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `res.send()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `buildInstallersSync()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `res.sendFile()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `buildReleasePackagesSync()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `filename.includes()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `filename.startsWith()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `isFile()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `filename.endsWith()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `saveReleaseConfig()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `GEMINI_ROLE_PRESETS.map()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `req.body.message.trim()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `resolveChatModel()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `Array.isArray()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `join()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `map()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `findings.slice()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `streamGeminiChat()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `res.write()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `JSON.stringify()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `res.end()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `formatGeminiError()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `createViteServer()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `app.listen()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `console.log()` | `server.ts:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `useState()` | `src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `localStorage.getItem()` | `src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `useEffect()` | `src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `root.classList.add()` | `src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `root.classList.remove()` | `src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `localStorage.setItem()` | `src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `useCallback()` | `src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setError()` | `src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `Promise.all()` | `src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `fetch()` | `src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `ovRes.json()` | `src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `fndRes.json()` | `src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setOverview()` | `src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setFindings()` | `src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setLoading()` | `src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `loadData()` | `src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setScanning()` | `src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `JSON.stringify()` | `src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `NAV_ITEMS.find()` | `src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `NAV_ITEMS.map()` | `src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setSection()` | `src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setTheme()` | `src/App.tsx:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunScan()` | `setScanning()` | `src/App.tsx:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunScan()` | `fetch()` | `src/App.tsx:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunScan()` | `JSON.stringify()` | `src/App.tsx:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunScan()` | `loadData()` | `src/App.tsx:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleModeChange()` | `fetch()` | `src/App.tsx:98` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleModeChange()` | `JSON.stringify()` | `src/App.tsx:98` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleModeChange()` | `loadData()` | `src/App.tsx:98` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSwitchWorkspace()` | `fetch()` | `src/App.tsx:107` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSwitchWorkspace()` | `JSON.stringify()` | `src/App.tsx:107` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSwitchWorkspace()` | `loadData()` | `src/App.tsx:107` | `CONFIRMED` |
| `FUNCTION_CALL` | `walkAst()` | `Array.isArray()` | `src/apidacs/analyzer.ts:85` | `CONFIRMED` |
| `FUNCTION_CALL` | `walkAst()` | `walkAst()` | `src/apidacs/analyzer.ts:85` | `CONFIRMED` |
| `FUNCTION_CALL` | `walkAst()` | `visitor()` | `src/apidacs/analyzer.ts:85` | `CONFIRMED` |
| `FUNCTION_CALL` | `walkAst()` | `Object.keys()` | `src/apidacs/analyzer.ts:85` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCalleeName()` | `getCalleeName()` | `src/apidacs/analyzer.ts:105` | `CONFIRMED` |
| `FUNCTION_CALL` | `isLoggingCall()` | `test()` | `src/apidacs/analyzer.ts:122` | `CONFIRMED` |
| `FUNCTION_CALL` | `detectLanguage()` | `toLowerCase()` | `src/apidacs/analyzer.ts:129` | `CONFIRMED` |
| `FUNCTION_CALL` | `detectLanguage()` | `path.extname()` | `src/apidacs/analyzer.ts:129` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadGitIgnorePatterns()` | `path.join()` | `src/apidacs/analyzer.ts:153` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadGitIgnorePatterns()` | `fs.existsSync()` | `src/apidacs/analyzer.ts:153` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadGitIgnorePatterns()` | `filter()` | `src/apidacs/analyzer.ts:153` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadGitIgnorePatterns()` | `map()` | `src/apidacs/analyzer.ts:153` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadGitIgnorePatterns()` | `split()` | `src/apidacs/analyzer.ts:153` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadGitIgnorePatterns()` | `fs.readFileSync()` | `src/apidacs/analyzer.ts:153` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadGitIgnorePatterns()` | `l.trim()` | `src/apidacs/analyzer.ts:153` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadGitIgnorePatterns()` | `l.startsWith()` | `src/apidacs/analyzer.ts:153` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `relPath.split()` | `src/apidacs/analyzer.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `DEFAULT_IGNORE_DIRS.has()` | `src/apidacs/analyzer.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `replace()` | `src/apidacs/analyzer.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `pat.replace()` | `src/apidacs/analyzer.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `relPath.startsWith()` | `src/apidacs/analyzer.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `parts.includes()` | `src/apidacs/analyzer.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `clean.startsWith()` | `src/apidacs/analyzer.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `relPath.endsWith()` | `src/apidacs/analyzer.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `clean.slice()` | `src/apidacs/analyzer.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `path.resolve()` | `src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `loadGitIgnorePatterns()` | `src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `fs.readdirSync()` | `src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `entries.sort()` | `src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `a.name.localeCompare()` | `src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `path.join()` | `src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `toCanonicalRelativePath()` | `src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `isIgnoredByPattern()` | `src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `entry.isDirectory()` | `src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `recurse()` | `src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `entry.isFile()` | `src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `toLowerCase()` | `src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `path.extname()` | `src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `CODE_EXTENSIONS.has()` | `src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `collected.push()` | `src/apidacs/analyzer.ts:185` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `fs.readdirSync()` | `src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `entries.sort()` | `src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `a.name.localeCompare()` | `src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `path.join()` | `src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `toCanonicalRelativePath()` | `src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `isIgnoredByPattern()` | `src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `entry.isDirectory()` | `src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `recurse()` | `src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `entry.isFile()` | `src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `toLowerCase()` | `src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `path.extname()` | `src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `CODE_EXTENSIONS.has()` | `src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `collected.push()` | `src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveImportTarget()` | `specifier.startsWith()` | `src/apidacs/analyzer.ts:217` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveImportTarget()` | `path.posix.dirname()` | `src/apidacs/analyzer.ts:217` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveImportTarget()` | `path.posix.normalize()` | `src/apidacs/analyzer.ts:217` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveImportTarget()` | `path.posix.join()` | `src/apidacs/analyzer.ts:217` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveImportTarget()` | `joined.replace()` | `src/apidacs/analyzer.ts:217` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveImportTarget()` | `allRelPaths.has()` | `src/apidacs/analyzer.ts:217` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `visited.add()` | `src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `stack.add()` | `src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `pathList.push()` | `src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `adjacency.get()` | `src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `visited.has()` | `src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `dfs()` | `src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `stack.has()` | `src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `pathList.indexOf()` | `src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `pathList.slice()` | `src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `join()` | `src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `sort()` | `src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `cycle.slice()` | `src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `seenSignatures.has()` | `src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `seenSignatures.add()` | `src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `cycles.push()` | `src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `pathList.pop()` | `src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `stack.delete()` | `src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `adjacency.keys()` | `src/apidacs/analyzer.ts:246` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `visited.add()` | `src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `stack.add()` | `src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `pathList.push()` | `src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `adjacency.get()` | `src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `visited.has()` | `src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `dfs()` | `src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `stack.has()` | `src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `pathList.indexOf()` | `src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `pathList.slice()` | `src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `join()` | `src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `sort()` | `src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `cycle.slice()` | `src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `seenSignatures.has()` | `src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `seenSignatures.add()` | `src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `cycles.push()` | `src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `pathList.pop()` | `src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `stack.delete()` | `src/apidacs/analyzer.ts:253` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `path.resolve()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `toISOString()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `discoverSourceFiles()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `toCanonicalRelativePath()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `allRelPaths.add()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fs.readFileSync()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileContentMap.set()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `hashNormalizedContent()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `content.split()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `toLowerCase()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `path.extname()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `test()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `relPath.includes()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `relPath.endsWith()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `relPath.startsWith()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `content.includes()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `files.push()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `stableId()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `detectLanguage()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `Buffer.byteLength()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileContentMap.get()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `lines.forEach()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `lineText.match()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `diagnostics.push()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `lineText.trim()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `analyzePythonFile()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `parse()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `exportedSymbolsByFile.set()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileAdjacency.has()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileAdjacency.set()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `walkAst()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `resolveImportTarget()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileAdjacency.get()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `importedSymbolsByTargetFile.has()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `importedSymbolsByTargetFile.set()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `importedSymbolsByTargetFile.get()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `edges.push()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `String()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileExports.add()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `summarizeAstExpr()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `extractTypeAnnotation()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileExports.has()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `inferIntendedConsumer()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `localVars.set()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `bodyIdentifiers.add()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `getCalleeName()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `callees.push()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `allCallNamesGlobal.has()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `allCallNamesGlobal.set()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `allCallNamesGlobal.get()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `filter()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `paramNodes.map()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `bodyIdentifiers.has()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `params.some()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileRec.path.endsWith()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `extractReturnType()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `Array.from()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `localFunctions.set()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `functions.push()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `params.filter()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `members.push()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `Boolean()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `types.push()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `toUpperCase()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `cName.split()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `backendEndpoints.set()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fetchEndpointsInFile.push()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `pop()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `localFunctions.get()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `calls.push()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `endpoints.push()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `uiBindingsInFile.push()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `path.basename()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `covered.push()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `tests.push()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileRec.path.includes()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `testCoveredSymbolsGlobal.has()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `testCoveredSymbolsGlobal.set()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `testCoveredSymbolsGlobal.get()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `cName.startsWith()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `localVars.get()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `v.assignLocations.push()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `isLoggingCall()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `v.logOnlyReads.push()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `v.passedToCalls.push()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `v.destinations.push()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `v.readLocations.push()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `v.transformations.push()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `localVars.values()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `v.logOnlyReads.join()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `v.assignLocations.join()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `variables.push()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `endpoints.find()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `backendEndpoints.has()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `features.push()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileImports.has()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fn.filePath.includes()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `backendEndpoints.get()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `findCycles()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `cycle.join()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `join()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `sort()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fs.existsSync()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `path.join()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `safeSpawn()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `trim()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `slice()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `output.split()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `Number()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `m.slice()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `values()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `items.map()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `dedupe()` | `src/apidacs/analyzer.ts:287` | `CONFIRMED` |
| `FUNCTION_CALL` | `summarizeAstExpr()` | `JSON.stringify()` | `src/apidacs/analyzer.ts:1244` | `CONFIRMED` |
| `FUNCTION_CALL` | `summarizeAstExpr()` | `String()` | `src/apidacs/analyzer.ts:1244` | `CONFIRMED` |
| `FUNCTION_CALL` | `summarizeAstExpr()` | `getCalleeName()` | `src/apidacs/analyzer.ts:1244` | `CONFIRMED` |
| `FUNCTION_CALL` | `extractTypeAnnotation()` | `inner.type.replace()` | `src/apidacs/analyzer.ts:1266` | `CONFIRMED` |
| `FUNCTION_CALL` | `extractReturnType()` | `extractTypeAnnotation()` | `src/apidacs/analyzer.ts:1280` | `CONFIRMED` |
| `FUNCTION_CALL` | `inferIntendedConsumer()` | `test()` | `src/apidacs/analyzer.ts:1286` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `content.split()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `lines.forEach()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `lineText.match()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `filter()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `map()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `defMatch.split()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `trim()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `split()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `p.trim()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `functions.push()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `stableId()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `fnName.startsWith()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `rawParams.map()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `tests.push()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `String()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `content.includes()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `content.match()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `types.push()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `clsMatch.startsWith()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `startsWith()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `lineText.trim()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `varName.startsWith()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `slice()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `assignMatch.trim()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `variables.push()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `diagnostics.push()` | `src/apidacs/analyzer.ts:1296` | `CONFIRMED` |
| `FUNCTION_CALL` | `parseArgs()` | `arg.startsWith()` | `src/apidacs/cli.ts:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `parseArgs()` | `arg.indexOf()` | `src/apidacs/cli.ts:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `parseArgs()` | `arg.slice()` | `src/apidacs/cli.ts:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `parseArgs()` | `next.startsWith()` | `src/apidacs/cli.ts:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `parseArgs()` | `positional.push()` | `src/apidacs/cli.ts:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `printJsonOrText()` | `console.log()` | `src/apidacs/cli.ts:64` | `CONFIRMED` |
| `FUNCTION_CALL` | `printJsonOrText()` | `JSON.stringify()` | `src/apidacs/cli.ts:64` | `CONFIRMED` |
| `FUNCTION_CALL` | `printJsonOrText()` | `formatter()` | `src/apidacs/cli.ts:64` | `CONFIRMED` |
| `FUNCTION_CALL` | `printHelp()` | `console.log()` | `src/apidacs/cli.ts:72` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `parseArgs()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `Boolean()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `path.resolve()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `process.cwd()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `printHelp()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `getPlatformContext()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `printJsonOrText()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `runSelfTestSuite()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `res.results.map()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `lines.join()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `installGitHooks()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `res.installed.join()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `Number()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `startStandaloneServe()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `registry.ensureProject()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.runFullScanAndLifecycle()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `generateAllMarkdownDocs()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.evaluateCompliance()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `join()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `comp.blockingReasons.map()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `comp.reviewRequiredReasons.map()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `registry.validateConsistency()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `val.issues.join()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `registry.backup()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.getFindingSummaries()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `map()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `Object.entries()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `list.map()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `f.lifecycleState.padEnd()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `f.severity.padEnd()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `list.find()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `console.error()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `all()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `registry.db.prepare()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `hist.map()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.setDisposition()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `console.log()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.analyzeChangeImpact()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `JSON.stringify()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.closeFinding()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.reopenFinding()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.investigateFinding()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `list.filter()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `filtered.map()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.createRemediationPlan()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.approveRemediationPlan()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `get()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.verifyFinding()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `rows.filter()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `safeJsonParse()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `rows.map()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `edges.filter()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `includes()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `String()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `getGitStatus()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `git.changedFiles.map()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `Object.values()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `registry.setEnforcementMode()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `validateDocumentationConsistency()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `val.driftedFiles.join()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `val.missingFiles.join()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `Object.keys()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `positional.join()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `registry.close()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `http.createServer()` | `src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `reg.ensureProject()` | `src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `res.writeHead()` | `src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `res.end()` | `src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `JSON.stringify()` | `src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `getPlatformContext()` | `src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `engine.evaluateCompliance()` | `src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `engine.getFindingSummaries()` | `src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `reg.close()` | `src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `server.listen()` | `src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `console.log()` | `src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `resolve()` | `src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `process.on()` | `src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `server.close()` | `src/apidacs/cli.ts:537` | `CONFIRMED` |
| `FUNCTION_CALL` | `getDocsDir()` | `path.join()` | `src/apidacs/docs.ts:25` | `CONFIRMED` |
| `FUNCTION_CALL` | `getDocsDir()` | `path.resolve()` | `src/apidacs/docs.ts:25` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `registry.ensureProject()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `getDocsDir()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `ensureDir()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `get()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `registry.db.prepare()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `String()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `all()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `findings.filter()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `join()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `edges.map()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `vars.map()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `safeJsonParse()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `types.map()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `Number()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `fns.map()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `calls.join()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `dests.slice()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `features.map()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `findings.map()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `plans.map()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `replace()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `tests.map()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `exceptions.map()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `history.map()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `fs.writeFileSync()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `path.join()` | `src/apidacs/docs.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateDocumentationConsistency()` | `getDocsDir()` | `src/apidacs/docs.ts:302` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateDocumentationConsistency()` | `buildExpectedDocsWithoutWriting()` | `src/apidacs/docs.ts:302` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateDocumentationConsistency()` | `path.join()` | `src/apidacs/docs.ts:302` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateDocumentationConsistency()` | `fs.existsSync()` | `src/apidacs/docs.ts:302` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateDocumentationConsistency()` | `missingFiles.push()` | `src/apidacs/docs.ts:302` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateDocumentationConsistency()` | `fs.readFileSync()` | `src/apidacs/docs.ts:302` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateDocumentationConsistency()` | `hashNormalizedContent()` | `src/apidacs/docs.ts:302` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateDocumentationConsistency()` | `driftedFiles.push()` | `src/apidacs/docs.ts:302` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `getDocsDir()` | `src/apidacs/docs.ts:330` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `path.join()` | `src/apidacs/docs.ts:330` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `backup.set()` | `src/apidacs/docs.ts:330` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `fs.existsSync()` | `src/apidacs/docs.ts:330` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `fs.readFileSync()` | `src/apidacs/docs.ts:330` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `generateAllMarkdownDocs()` | `src/apidacs/docs.ts:330` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `backup.entries()` | `src/apidacs/docs.ts:330` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `fs.unlinkSync()` | `src/apidacs/docs.ts:330` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `fs.writeFileSync()` | `src/apidacs/docs.ts:330` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveChatModel()` | `ALLOWED_MODELS.has()` | `src/apidacs/gemini-chat.ts:117` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveSystemInstruction()` | `ROLE_MAP.get()` | `src/apidacs/gemini-chat.ts:124` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveSystemInstruction()` | `workspaceContext.trim()` | `src/apidacs/gemini-chat.ts:124` | `CONFIRMED` |
| `FUNCTION_CALL` | `formatGeminiError()` | `String()` | `src/apidacs/gemini-chat.ts:133` | `CONFIRMED` |
| `FUNCTION_CALL` | `formatGeminiError()` | `raw.includes()` | `src/apidacs/gemini-chat.ts:133` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `createServerGeminiClient()` | `src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `resolveSystemInstruction()` | `src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `map()` | `src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `slice()` | `src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `params.history.filter()` | `src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `turn.text.trim()` | `src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `turn.text.slice()` | `src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `ai.chats.create()` | `src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `chat.sendMessageStream()` | `src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `params.message.slice()` | `src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `getGitStatus()` | `path.resolve()` | `src/apidacs/git.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `getGitStatus()` | `safeSpawn()` | `src/apidacs/git.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `getGitStatus()` | `map()` | `src/apidacs/git.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `getGitStatus()` | `filter()` | `src/apidacs/git.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `getGitStatus()` | `statusRes.stdout.split()` | `src/apidacs/git.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `getGitStatus()` | `trim()` | `src/apidacs/git.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `getGitStatus()` | `line.slice()` | `src/apidacs/git.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `getGitStatus()` | `p.replace()` | `src/apidacs/git.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `installGitHooks()` | `path.resolve()` | `src/apidacs/git.ts:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `installGitHooks()` | `path.join()` | `src/apidacs/git.ts:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `installGitHooks()` | `fs.existsSync()` | `src/apidacs/git.ts:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `installGitHooks()` | `ensureDir()` | `src/apidacs/git.ts:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `installGitHooks()` | `fs.writeFileSync()` | `src/apidacs/git.ts:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `registry.ensureProject()` | `src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `getGitStatus()` | `src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `toISOString()` | `src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `stableId()` | `src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `toString()` | `src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `Math.random()` | `src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `analyzeProject()` | `src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `registry.replaceProjectElements()` | `src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `get()` | `src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `registry.transaction()` | `src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `run()` | `src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `reconcileDiagnostic()` | `src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `insertObservation()` | `src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `registry.transitionFindingState()` | `src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `observedFindingIds.add()` | `src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `queuedForInvestigation.push()` | `src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `all()` | `src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `observedFindingIds.has()` | `src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `evaluateEvidenceFreshness()` | `src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `registry.recordAuditEvent()` | `src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `investigateFinding()` | `src/apidacs/lifecycle.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `reconcileDiagnostic()` | `get()` | `src/apidacs/lifecycle.ts:283` | `CONFIRMED` |
| `FUNCTION_CALL` | `reconcileDiagnostic()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:283` | `CONFIRMED` |
| `FUNCTION_CALL` | `insertObservation()` | `stableId()` | `src/apidacs/lifecycle.ts:298` | `CONFIRMED` |
| `FUNCTION_CALL` | `insertObservation()` | `run()` | `src/apidacs/lifecycle.ts:298` | `CONFIRMED` |
| `FUNCTION_CALL` | `insertObservation()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:298` | `CONFIRMED` |
| `FUNCTION_CALL` | `insertObservation()` | `JSON.stringify()` | `src/apidacs/lifecycle.ts:298` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateEvidenceFreshness()` | `analysis.files.map()` | `src/apidacs/lifecycle.ts:323` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateEvidenceFreshness()` | `all()` | `src/apidacs/lifecycle.ts:323` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateEvidenceFreshness()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:323` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateEvidenceFreshness()` | `fileHashByPath.get()` | `src/apidacs/lifecycle.ts:323` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateEvidenceFreshness()` | `staleSet.add()` | `src/apidacs/lifecycle.ts:323` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateEvidenceFreshness()` | `run()` | `src/apidacs/lifecycle.ts:323` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateEvidenceFreshness()` | `get()` | `src/apidacs/lifecycle.ts:323` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateEvidenceFreshness()` | `registry.transitionFindingState()` | `src/apidacs/lifecycle.ts:323` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `get()` | `src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `registry.transitionFindingState()` | `src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `String()` | `src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `toISOString()` | `src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `stableId()` | `src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `all()` | `src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `safeJsonParse()` | `src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `directRefs.push()` | `src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `reads.map()` | `src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `assigns.map()` | `src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `indirectRefs.push()` | `src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `logs.map()` | `src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `calls.map()` | `src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `callers.map()` | `src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `callees.map()` | `src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `Number()` | `src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `registry.transaction()` | `src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `run()` | `src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `JSON.stringify()` | `src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `slice()` | `src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `relatedEdges.map()` | `src/apidacs/lifecycle.ts:376` | `CONFIRMED` |
| `FUNCTION_CALL` | `setDisposition()` | `get()` | `src/apidacs/lifecycle.ts:653` | `CONFIRMED` |
| `FUNCTION_CALL` | `setDisposition()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:653` | `CONFIRMED` |
| `FUNCTION_CALL` | `setDisposition()` | `toISOString()` | `src/apidacs/lifecycle.ts:653` | `CONFIRMED` |
| `FUNCTION_CALL` | `setDisposition()` | `registry.transaction()` | `src/apidacs/lifecycle.ts:653` | `CONFIRMED` |
| `FUNCTION_CALL` | `setDisposition()` | `run()` | `src/apidacs/lifecycle.ts:653` | `CONFIRMED` |
| `FUNCTION_CALL` | `setDisposition()` | `stableId()` | `src/apidacs/lifecycle.ts:653` | `CONFIRMED` |
| `FUNCTION_CALL` | `setDisposition()` | `registry.transitionFindingState()` | `src/apidacs/lifecycle.ts:653` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `get()` | `src/apidacs/lifecycle.ts:704` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:704` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `toISOString()` | `src/apidacs/lifecycle.ts:704` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `stableId()` | `src/apidacs/lifecycle.ts:704` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `String()` | `src/apidacs/lifecycle.ts:704` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `registry.transaction()` | `src/apidacs/lifecycle.ts:704` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `run()` | `src/apidacs/lifecycle.ts:704` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `JSON.stringify()` | `src/apidacs/lifecycle.ts:704` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `registry.transitionFindingState()` | `src/apidacs/lifecycle.ts:704` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveRemediationPlan()` | `get()` | `src/apidacs/lifecycle.ts:808` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveRemediationPlan()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:808` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveRemediationPlan()` | `toISOString()` | `src/apidacs/lifecycle.ts:808` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveRemediationPlan()` | `stableId()` | `src/apidacs/lifecycle.ts:808` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveRemediationPlan()` | `registry.transaction()` | `src/apidacs/lifecycle.ts:808` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveRemediationPlan()` | `run()` | `src/apidacs/lifecycle.ts:808` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveRemediationPlan()` | `String()` | `src/apidacs/lifecycle.ts:808` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveRemediationPlan()` | `registry.transitionFindingState()` | `src/apidacs/lifecycle.ts:808` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `get()` | `src/apidacs/lifecycle.ts:849` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:849` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `registry.transitionFindingState()` | `src/apidacs/lifecycle.ts:849` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `runFullScanAndLifecycle()` | `src/apidacs/lifecycle.ts:849` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `Number()` | `src/apidacs/lifecycle.ts:849` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `includes()` | `src/apidacs/lifecycle.ts:849` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `toISOString()` | `src/apidacs/lifecycle.ts:849` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `stableId()` | `src/apidacs/lifecycle.ts:849` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `registry.transaction()` | `src/apidacs/lifecycle.ts:849` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `run()` | `src/apidacs/lifecycle.ts:849` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `get()` | `src/apidacs/lifecycle.ts:1001` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:1001` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `includes()` | `src/apidacs/lifecycle.ts:1001` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `registry.transitionFindingState()` | `src/apidacs/lifecycle.ts:1001` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `toISOString()` | `src/apidacs/lifecycle.ts:1001` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `stableId()` | `src/apidacs/lifecycle.ts:1001` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `hashNormalizedContent()` | `src/apidacs/lifecycle.ts:1001` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `JSON.stringify()` | `src/apidacs/lifecycle.ts:1001` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `registry.transaction()` | `src/apidacs/lifecycle.ts:1001` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `run()` | `src/apidacs/lifecycle.ts:1001` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `String()` | `src/apidacs/lifecycle.ts:1001` | `CONFIRMED` |
| `FUNCTION_CALL` | `reopenFinding()` | `registry.transaction()` | `src/apidacs/lifecycle.ts:1142` | `CONFIRMED` |
| `FUNCTION_CALL` | `reopenFinding()` | `run()` | `src/apidacs/lifecycle.ts:1142` | `CONFIRMED` |
| `FUNCTION_CALL` | `reopenFinding()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:1142` | `CONFIRMED` |
| `FUNCTION_CALL` | `reopenFinding()` | `registry.transitionFindingState()` | `src/apidacs/lifecycle.ts:1142` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeChangeImpact()` | `all()` | `src/apidacs/lifecycle.ts:1152` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeChangeImpact()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:1152` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeChangeImpact()` | `some()` | `src/apidacs/lifecycle.ts:1152` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeChangeImpact()` | `upstream.map()` | `src/apidacs/lifecycle.ts:1152` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeChangeImpact()` | `downstream.map()` | `src/apidacs/lifecycle.ts:1152` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeChangeImpact()` | `features.map()` | `src/apidacs/lifecycle.ts:1152` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeChangeImpact()` | `tests.map()` | `src/apidacs/lifecycle.ts:1152` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `registry.ensureProject()` | `src/apidacs/lifecycle.ts:1215` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `registry.validateConsistency()` | `src/apidacs/lifecycle.ts:1215` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `toISOString()` | `src/apidacs/lifecycle.ts:1215` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `get()` | `src/apidacs/lifecycle.ts:1215` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:1215` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `countQuery()` | `src/apidacs/lifecycle.ts:1215` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `blockingReasons.push()` | `src/apidacs/lifecycle.ts:1215` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `incompleteReasons.push()` | `src/apidacs/lifecycle.ts:1215` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `reviewRequiredReasons.push()` | `src/apidacs/lifecycle.ts:1215` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `warnings.push()` | `src/apidacs/lifecycle.ts:1215` | `CONFIRMED` |
| `FUNCTION_CALL` | `getFindingSummaries()` | `all()` | `src/apidacs/lifecycle.ts:1341` | `CONFIRMED` |
| `FUNCTION_CALL` | `getFindingSummaries()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:1341` | `CONFIRMED` |
| `FUNCTION_CALL` | `getFindingSummaries()` | `rows.map()` | `src/apidacs/lifecycle.ts:1341` | `CONFIRMED` |
| `FUNCTION_CALL` | `getFindingSummaries()` | `String()` | `src/apidacs/lifecycle.ts:1341` | `CONFIRMED` |
| `FUNCTION_CALL` | `getFindingSummaries()` | `Number()` | `src/apidacs/lifecycle.ts:1341` | `CONFIRMED` |
| `FUNCTION_CALL` | `detectArtifactPlatform()` | `filename.includes()` | `src/apidacs/packager.ts:53` | `CONFIRMED` |
| `FUNCTION_CALL` | `detectArtifactPlatform()` | `filename.endsWith()` | `src/apidacs/packager.ts:53` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSha256Sums()` | `path.join()` | `src/apidacs/packager.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSha256Sums()` | `fs.existsSync()` | `src/apidacs/packager.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSha256Sums()` | `split()` | `src/apidacs/packager.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSha256Sums()` | `fs.readFileSync()` | `src/apidacs/packager.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSha256Sums()` | `exec()` | `src/apidacs/packager.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSha256Sums()` | `line.trim()` | `src/apidacs/packager.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `path.resolve()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `loadReleaseConfig()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `path.join()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `fs.existsSync()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `fs.statSync()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `reverse()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `sort()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `filter()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `fs.readdirSync()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `f.endsWith()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `readSha256Sums()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `filename.startsWith()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `filename.endsWith()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `stat.isFile()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `digest()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `update()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `crypto.createHash()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `fs.readFileSync()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `releaseArtifacts.push()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `detectArtifactPlatform()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `Boolean()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `getPlatformContext()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildCliBundleSync()` | `path.resolve()` | `src/apidacs/packager.ts:193` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildCliBundleSync()` | `path.join()` | `src/apidacs/packager.ts:193` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildCliBundleSync()` | `ensureDir()` | `src/apidacs/packager.ts:193` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildCliBundleSync()` | `safeSpawn()` | `src/apidacs/packager.ts:193` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildCliBundleSync()` | `fs.existsSync()` | `src/apidacs/packager.ts:193` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildCliBundleSync()` | `fs.statSync()` | `src/apidacs/packager.ts:193` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildInstallersSync()` | `path.resolve()` | `src/apidacs/packager.ts:213` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildInstallersSync()` | `path.join()` | `src/apidacs/packager.ts:213` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildInstallersSync()` | `safeSpawn()` | `src/apidacs/packager.ts:213` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildReleasePackagesSync()` | `path.resolve()` | `src/apidacs/packager.ts:223` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildReleasePackagesSync()` | `path.join()` | `src/apidacs/packager.ts:223` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildReleasePackagesSync()` | `safeSpawn()` | `src/apidacs/packager.ts:223` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `path.resolve()` | `src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `path.join()` | `src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `fs.existsSync()` | `src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `buildCliBundleSync()` | `src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `zip.file()` | `src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `fs.readFileSync()` | `src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `rel.endsWith()` | `src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `rel.startsWith()` | `src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `JSON.stringify()` | `src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `generateCiWorkflowYaml()` | `src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `zip.generateAsync()` | `src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `getPlatformContext()` | `os.hostname()` | `src/apidacs/platform.ts:18` | `CONFIRMED` |
| `FUNCTION_CALL` | `toCanonicalRelativePath()` | `path.resolve()` | `src/apidacs/platform.ts:36` | `CONFIRMED` |
| `FUNCTION_CALL` | `toCanonicalRelativePath()` | `path.relative()` | `src/apidacs/platform.ts:36` | `CONFIRMED` |
| `FUNCTION_CALL` | `toCanonicalRelativePath()` | `join()` | `src/apidacs/platform.ts:36` | `CONFIRMED` |
| `FUNCTION_CALL` | `toCanonicalRelativePath()` | `rel.split()` | `src/apidacs/platform.ts:36` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveContainedPath()` | `path.resolve()` | `src/apidacs/platform.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveContainedPath()` | `resolved.startsWith()` | `src/apidacs/platform.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `hashNormalizedContent()` | `content.replace()` | `src/apidacs/platform.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `hashNormalizedContent()` | `digest()` | `src/apidacs/platform.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `hashNormalizedContent()` | `update()` | `src/apidacs/platform.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `hashNormalizedContent()` | `crypto.createHash()` | `src/apidacs/platform.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `stableId()` | `slice()` | `src/apidacs/platform.ts:64` | `CONFIRMED` |
| `FUNCTION_CALL` | `stableId()` | `digest()` | `src/apidacs/platform.ts:64` | `CONFIRMED` |
| `FUNCTION_CALL` | `stableId()` | `update()` | `src/apidacs/platform.ts:64` | `CONFIRMED` |
| `FUNCTION_CALL` | `stableId()` | `crypto.createHash()` | `src/apidacs/platform.ts:64` | `CONFIRMED` |
| `FUNCTION_CALL` | `stableId()` | `parts.join()` | `src/apidacs/platform.ts:64` | `CONFIRMED` |
| `FUNCTION_CALL` | `safeSpawn()` | `spawnSync()` | `src/apidacs/platform.ts:73` | `CONFIRMED` |
| `FUNCTION_CALL` | `safeSpawn()` | `trim()` | `src/apidacs/platform.ts:73` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureDir()` | `fs.mkdirSync()` | `src/apidacs/platform.ts:95` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `path.resolve()` | `src/apidacs/registry.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `path.join()` | `src/apidacs/registry.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `ensureDir()` | `src/apidacs/registry.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `path.dirname()` | `src/apidacs/registry.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `db.exec()` | `src/apidacs/registry.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `migrate()` | `src/apidacs/registry.ts:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `close()` | `db.close()` | `src/apidacs/registry.ts:41` | `CONFIRMED` |
| `FUNCTION_CALL` | `transaction()` | `db.exec()` | `src/apidacs/registry.ts:45` | `CONFIRMED` |
| `FUNCTION_CALL` | `transaction()` | `fn()` | `src/apidacs/registry.ts:45` | `CONFIRMED` |
| `FUNCTION_CALL` | `backup()` | `path.dirname()` | `src/apidacs/registry.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `backup()` | `path.join()` | `src/apidacs/registry.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `backup()` | `ensureDir()` | `src/apidacs/registry.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `backup()` | `replace()` | `src/apidacs/registry.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `backup()` | `toISOString()` | `src/apidacs/registry.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `backup()` | `path.resolve()` | `src/apidacs/registry.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `backup()` | `db.exec()` | `src/apidacs/registry.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `backup()` | `fs.copyFileSync()` | `src/apidacs/registry.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `migrate()` | `db.exec()` | `src/apidacs/registry.ts:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `migrate()` | `get()` | `src/apidacs/registry.ts:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `migrate()` | `db.prepare()` | `src/apidacs/registry.ts:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `migrate()` | `run()` | `src/apidacs/registry.ts:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `migrate()` | `toISOString()` | `src/apidacs/registry.ts:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureProject()` | `path.resolve()` | `src/apidacs/registry.ts:548` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureProject()` | `stableId()` | `src/apidacs/registry.ts:548` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureProject()` | `absRoot.toLowerCase()` | `src/apidacs/registry.ts:548` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureProject()` | `toISOString()` | `src/apidacs/registry.ts:548` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureProject()` | `get()` | `src/apidacs/registry.ts:548` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureProject()` | `db.prepare()` | `src/apidacs/registry.ts:548` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureProject()` | `path.basename()` | `src/apidacs/registry.ts:548` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureProject()` | `run()` | `src/apidacs/registry.ts:548` | `CONFIRMED` |
| `FUNCTION_CALL` | `setEnforcementMode()` | `toISOString()` | `src/apidacs/registry.ts:577` | `CONFIRMED` |
| `FUNCTION_CALL` | `setEnforcementMode()` | `transaction()` | `src/apidacs/registry.ts:577` | `CONFIRMED` |
| `FUNCTION_CALL` | `setEnforcementMode()` | `run()` | `src/apidacs/registry.ts:577` | `CONFIRMED` |
| `FUNCTION_CALL` | `setEnforcementMode()` | `db.prepare()` | `src/apidacs/registry.ts:577` | `CONFIRMED` |
| `FUNCTION_CALL` | `setEnforcementMode()` | `recordAuditEvent()` | `src/apidacs/registry.ts:577` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAuditEvent()` | `stableId()` | `src/apidacs/registry.ts:587` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAuditEvent()` | `toString()` | `src/apidacs/registry.ts:587` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAuditEvent()` | `Date.now()` | `src/apidacs/registry.ts:587` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAuditEvent()` | `Math.random()` | `src/apidacs/registry.ts:587` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAuditEvent()` | `run()` | `src/apidacs/registry.ts:587` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAuditEvent()` | `db.prepare()` | `src/apidacs/registry.ts:587` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAuditEvent()` | `toISOString()` | `src/apidacs/registry.ts:587` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionFindingState()` | `get()` | `src/apidacs/registry.ts:602` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionFindingState()` | `db.prepare()` | `src/apidacs/registry.ts:602` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionFindingState()` | `allowed.includes()` | `src/apidacs/registry.ts:602` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionFindingState()` | `toISOString()` | `src/apidacs/registry.ts:602` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionFindingState()` | `run()` | `src/apidacs/registry.ts:602` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionFindingState()` | `stableId()` | `src/apidacs/registry.ts:602` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionFindingState()` | `toString()` | `src/apidacs/registry.ts:602` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionFindingState()` | `Math.random()` | `src/apidacs/registry.ts:602` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `transaction()` | `src/apidacs/registry.ts:636` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `run()` | `src/apidacs/registry.ts:636` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `db.prepare()` | `src/apidacs/registry.ts:636` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `insertFile.run()` | `src/apidacs/registry.ts:636` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `insertVar.run()` | `src/apidacs/registry.ts:636` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `JSON.stringify()` | `src/apidacs/registry.ts:636` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `insertFn.run()` | `src/apidacs/registry.ts:636` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `insertType.run()` | `src/apidacs/registry.ts:636` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `insertFeat.run()` | `src/apidacs/registry.ts:636` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `insertEdge.run()` | `src/apidacs/registry.ts:636` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `insertTest.run()` | `src/apidacs/registry.ts:636` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateConsistency()` | `all()` | `src/apidacs/registry.ts:848` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateConsistency()` | `db.prepare()` | `src/apidacs/registry.ts:848` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateConsistency()` | `issues.push()` | `src/apidacs/registry.ts:848` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateConsistency()` | `join()` | `src/apidacs/registry.ts:848` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateConsistency()` | `closedWithoutRecord.map()` | `src/apidacs/registry.ts:848` | `CONFIRMED` |
| `FUNCTION_CALL` | `safeJsonParse()` | `JSON.parse()` | `src/apidacs/registry.ts:888` | `CONFIRMED` |
| `FUNCTION_CALL` | `getConfigPath()` | `path.join()` | `src/apidacs/release-config.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `getConfigPath()` | `path.resolve()` | `src/apidacs/release-config.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `cleanSingleLine()` | `slice()` | `src/apidacs/release-config.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `cleanSingleLine()` | `trim()` | `src/apidacs/release-config.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `cleanSingleLine()` | `val.replace()` | `src/apidacs/release-config.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateAndNormalizeReleaseConfig()` | `cleanSingleLine()` | `src/apidacs/release-config.ts:52` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateAndNormalizeReleaseConfig()` | `test()` | `src/apidacs/release-config.ts:52` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateAndNormalizeReleaseConfig()` | `slice()` | `src/apidacs/release-config.ts:52` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateAndNormalizeReleaseConfig()` | `input.repository.replace()` | `src/apidacs/release-config.ts:52` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateAndNormalizeReleaseConfig()` | `VALID_SIGNING_PROFILES.includes()` | `src/apidacs/release-config.ts:52` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateAndNormalizeReleaseConfig()` | `toISOString()` | `src/apidacs/release-config.ts:52` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadReleaseConfig()` | `getConfigPath()` | `src/apidacs/release-config.ts:102` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadReleaseConfig()` | `fs.existsSync()` | `src/apidacs/release-config.ts:102` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadReleaseConfig()` | `JSON.parse()` | `src/apidacs/release-config.ts:102` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadReleaseConfig()` | `fs.readFileSync()` | `src/apidacs/release-config.ts:102` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadReleaseConfig()` | `validateAndNormalizeReleaseConfig()` | `src/apidacs/release-config.ts:102` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveReleaseConfig()` | `loadReleaseConfig()` | `src/apidacs/release-config.ts:115` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveReleaseConfig()` | `validateAndNormalizeReleaseConfig()` | `src/apidacs/release-config.ts:115` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveReleaseConfig()` | `getConfigPath()` | `src/apidacs/release-config.ts:115` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveReleaseConfig()` | `ensureDir()` | `src/apidacs/release-config.ts:115` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveReleaseConfig()` | `path.dirname()` | `src/apidacs/release-config.ts:115` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveReleaseConfig()` | `fs.writeFileSync()` | `src/apidacs/release-config.ts:115` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveReleaseConfig()` | `JSON.stringify()` | `src/apidacs/release-config.ts:115` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `fs.mkdtempSync()` | `src/apidacs/selftest.ts:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `path.join()` | `src/apidacs/selftest.ts:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `os.tmpdir()` | `src/apidacs/selftest.ts:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `Object.entries()` | `src/apidacs/selftest.ts:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `fs.mkdirSync()` | `src/apidacs/selftest.ts:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `path.dirname()` | `src/apidacs/selftest.ts:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `fs.writeFileSync()` | `src/apidacs/selftest.ts:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `fn()` | `src/apidacs/selftest.ts:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `fs.rmSync()` | `src/apidacs/selftest.ts:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `Date.now()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `fn()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `results.push()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `testCase()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `withTempWorkspace()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `engine.runFullScanAndLifecycle()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `engine.getFindingSummaries()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `reg.ensureProject()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `reg.close()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `findings.find()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `fs.readFileSync()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `path.join()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `sourceAfter.includes()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `res.analysis.cycles.join()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `res.analysis.features.find()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `findings.some()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `fs.writeFileSync()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `engine.closeFinding()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `engine.createRemediationPlan()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `engine.approveRemediationPlan()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `engine.verifyFinding()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `find()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `generateAllMarkdownDocs()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `validateDocumentationConsistency()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `check1.driftedFiles.join()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `fs.appendFileSync()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `getDocsDir()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `check2.driftedFiles.includes()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `reg.setEnforcementMode()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `engine.evaluateCompliance()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `reg.transaction()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `run()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `reg.db.prepare()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `results.filter()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `toISOString()` | `src/apidacs/selftest.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `testCase()` | `Date.now()` | `src/apidacs/selftest.ts:45` | `CONFIRMED` |
| `FUNCTION_CALL` | `testCase()` | `fn()` | `src/apidacs/selftest.ts:45` | `CONFIRMED` |
| `FUNCTION_CALL` | `testCase()` | `results.push()` | `src/apidacs/selftest.ts:45` | `CONFIRMED` |
| `FUNCTION_CALL` | `AcceptanceView()` | `useState()` | `src/components/AcceptanceView.tsx:5` | `CONFIRMED` |
| `FUNCTION_CALL` | `AcceptanceView()` | `setRunning()` | `src/components/AcceptanceView.tsx:5` | `CONFIRMED` |
| `FUNCTION_CALL` | `AcceptanceView()` | `fetch()` | `src/components/AcceptanceView.tsx:5` | `CONFIRMED` |
| `FUNCTION_CALL` | `AcceptanceView()` | `res.json()` | `src/components/AcceptanceView.tsx:5` | `CONFIRMED` |
| `FUNCTION_CALL` | `AcceptanceView()` | `setSuite()` | `src/components/AcceptanceView.tsx:5` | `CONFIRMED` |
| `FUNCTION_CALL` | `AcceptanceView()` | `suite.results.map()` | `src/components/AcceptanceView.tsx:5` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSuite()` | `setRunning()` | `src/components/AcceptanceView.tsx:9` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSuite()` | `fetch()` | `src/components/AcceptanceView.tsx:9` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSuite()` | `res.json()` | `src/components/AcceptanceView.tsx:9` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSuite()` | `setSuite()` | `src/components/AcceptanceView.tsx:9` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `useState()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `useEffect()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `then()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `Promise.all()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `fetch()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `r.json()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `setVariables()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `setFunctions()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `setFeatures()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `setEdges()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `impactTarget.trim()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `JSON.stringify()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `res.json()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `setImpactResult()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `filter.toLowerCase()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `map()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `setSubTab()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `setFilter()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `slice()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `variables.filter()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `includes()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `v.name.toLowerCase()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `v.file_path.toLowerCase()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `functions.filter()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `fn.name.toLowerCase()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `fn.file_path.toLowerCase()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `features.filter()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `ft.name.toLowerCase()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `ft.file_path.toLowerCase()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `edges.filter()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `e.source_label.toLowerCase()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `e.target_label.toLowerCase()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `e.edge_type.toLowerCase()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `setImpactTarget()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `String()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `join()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `runImpact()` | `impactTarget.trim()` | `src/components/ArchitectureView.tsx:79` | `CONFIRMED` |
| `FUNCTION_CALL` | `runImpact()` | `fetch()` | `src/components/ArchitectureView.tsx:79` | `CONFIRMED` |
| `FUNCTION_CALL` | `runImpact()` | `JSON.stringify()` | `src/components/ArchitectureView.tsx:79` | `CONFIRMED` |
| `FUNCTION_CALL` | `runImpact()` | `res.json()` | `src/components/ArchitectureView.tsx:79` | `CONFIRMED` |
| `FUNCTION_CALL` | `runImpact()` | `setImpactResult()` | `src/components/ArchitectureView.tsx:79` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `useState()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `useRef()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `useEffect()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `catch()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `then()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `fetch()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `res.json()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `setMeta()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `setSelectedModel()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `textToSend.trim()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `setErrorMsg()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `Date.now()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `toLocaleTimeString()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `messages.map()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `setMessages()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `setInput()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `setStreaming()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `JSON.stringify()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `response.json()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `response.body.getReader()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `reader.read()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `decoder.decode()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `buffer.split()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `events.pop()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `find()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `evt.split()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `l.startsWith()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `trim()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `line.slice()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `JSON.parse()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `prev.map()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `prev.filter()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `e.preventDefault()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `sendMessage()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `setIncludeContext()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `setSelectedRoleId()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `map()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `STARTER_PROMPTS.map()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `input.trim()` | `src/components/ChatView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `textToSend.trim()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `setErrorMsg()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `Date.now()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `toLocaleTimeString()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `messages.map()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `setMessages()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `setInput()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `setStreaming()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `fetch()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `JSON.stringify()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `catch()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `response.json()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `response.body.getReader()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `reader.read()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `decoder.decode()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `buffer.split()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `events.pop()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `find()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `evt.split()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `l.startsWith()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `trim()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `line.slice()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `JSON.parse()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `prev.map()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `prev.filter()` | `src/components/ChatView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSubmit()` | `e.preventDefault()` | `src/components/ChatView.tsx:142` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSubmit()` | `sendMessage()` | `src/components/ChatView.tsx:142` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `useState()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `fetch()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `res.json()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `setFiles()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `setValidation()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `setSelectedName()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `encodeURIComponent()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `setContent()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `useEffect()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `loadList()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `loadDoc()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `setRegenerating()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `files.map()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `toFixed()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadList()` | `fetch()` | `src/components/DocsView.tsx:21` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadList()` | `res.json()` | `src/components/DocsView.tsx:21` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadList()` | `setFiles()` | `src/components/DocsView.tsx:21` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadList()` | `setValidation()` | `src/components/DocsView.tsx:21` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDoc()` | `setSelectedName()` | `src/components/DocsView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDoc()` | `fetch()` | `src/components/DocsView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDoc()` | `encodeURIComponent()` | `src/components/DocsView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDoc()` | `res.json()` | `src/components/DocsView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDoc()` | `setContent()` | `src/components/DocsView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `regenerate()` | `setRegenerating()` | `src/components/DocsView.tsx:40` | `CONFIRMED` |
| `FUNCTION_CALL` | `regenerate()` | `fetch()` | `src/components/DocsView.tsx:40` | `CONFIRMED` |
| `FUNCTION_CALL` | `regenerate()` | `loadList()` | `src/components/DocsView.tsx:40` | `CONFIRMED` |
| `FUNCTION_CALL` | `regenerate()` | `loadDoc()` | `src/components/DocsView.tsx:40` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `useState()` | `src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `setBuilding()` | `src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `setBuildMsg()` | `src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `fetch()` | `src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `res.json()` | `src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `toFixed()` | `src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `onRefresh()` | `src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `setBuildingPkg()` | `src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `artifacts.targets.map()` | `src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `CLI_REFERENCE.map()` | `src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRebuildCli()` | `setBuilding()` | `src/components/ExecutablesView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRebuildCli()` | `setBuildMsg()` | `src/components/ExecutablesView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRebuildCli()` | `fetch()` | `src/components/ExecutablesView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRebuildCli()` | `res.json()` | `src/components/ExecutablesView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRebuildCli()` | `toFixed()` | `src/components/ExecutablesView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRebuildCli()` | `onRefresh()` | `src/components/ExecutablesView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleBuildInstallers()` | `setBuildingPkg()` | `src/components/ExecutablesView.tsx:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleBuildInstallers()` | `setBuildMsg()` | `src/components/ExecutablesView.tsx:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleBuildInstallers()` | `fetch()` | `src/components/ExecutablesView.tsx:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleBuildInstallers()` | `res.json()` | `src/components/ExecutablesView.tsx:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleBuildInstallers()` | `onRefresh()` | `src/components/ExecutablesView.tsx:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `useState()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `findings.filter()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `search.trim()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `search.toLowerCase()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `includes()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `f.ruleId.toLowerCase()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `f.filePath.toLowerCase()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `toLowerCase()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `f.message.toLowerCase()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `useEffect()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setSelectedId()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setLoadingDetail()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setActionError()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `fetch()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `encodeURIComponent()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `res.json()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setDetail()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setClassificationChoice()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setDispositionChoice()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `loadDetail()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setActionStatus()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `JSON.stringify()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `onRefresh()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setSearch()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `map()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setStateFilter()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `tab.charAt()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `tab.slice()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `filtered.map()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `severityColor()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `runAction()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `detail.evidence.map()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `String()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setRationaleInput()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setProposedChanges()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `detail.plans.map()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setApproverName()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `detail.verificationResults.map()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `Number()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `detail.closures.map()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `detail.history.map()` | `src/components/FindingsView.tsx:22` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `setLoadingDetail()` | `src/components/FindingsView.tsx:58` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `setActionError()` | `src/components/FindingsView.tsx:58` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `fetch()` | `src/components/FindingsView.tsx:58` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `encodeURIComponent()` | `src/components/FindingsView.tsx:58` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `res.json()` | `src/components/FindingsView.tsx:58` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `setDetail()` | `src/components/FindingsView.tsx:58` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `setClassificationChoice()` | `src/components/FindingsView.tsx:58` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `setDispositionChoice()` | `src/components/FindingsView.tsx:58` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAction()` | `setActionError()` | `src/components/FindingsView.tsx:86` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAction()` | `setActionStatus()` | `src/components/FindingsView.tsx:86` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAction()` | `fetch()` | `src/components/FindingsView.tsx:86` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAction()` | `JSON.stringify()` | `src/components/FindingsView.tsx:86` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAction()` | `res.json()` | `src/components/FindingsView.tsx:86` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAction()` | `onRefresh()` | `src/components/FindingsView.tsx:86` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAction()` | `loadDetail()` | `src/components/FindingsView.tsx:86` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `decisionTone()` | `src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `onSwitchWorkspace()` | `src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `map()` | `src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `onModeChange()` | `src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `m.charAt()` | `src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `toLowerCase()` | `src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `m.slice()` | `src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `compliance.blockingReasons.map()` | `src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `compliance.reviewRequiredReasons.map()` | `src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `metrics.map()` | `src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `onNavigate()` | `src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `Object.keys()` | `src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `Object.entries()` | `src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `recentScans.map()` | `src/components/OverviewView.tsx:30` | `CONFIRMED` |
| `UI_TO_BACKEND` | `App <button onClick>@133` | `GET /api/overview` | `src/App.tsx:133` | `CONFIRMED` |
| `UI_TO_BACKEND` | `App <button onClick>@176` | `GET /api/overview` | `src/App.tsx:176` | `CONFIRMED` |
| `UI_TO_BACKEND` | `App <button onClick>@195` | `GET /api/overview` | `src/App.tsx:195` | `CONFIRMED` |
| `UI_TO_BACKEND` | `AcceptanceView <button onClick>@31` | `POST /api/selftest` | `src/components/AcceptanceView.tsx:31` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ArchitectureView <button onClick>@105` | `GET /api/variables` | `src/components/ArchitectureView.tsx:105` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ArchitectureView <input onChange>@123` | `GET /api/variables` | `src/components/ArchitectureView.tsx:123` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ArchitectureView <input onChange>@307` | `GET /api/variables` | `src/components/ArchitectureView.tsx:307` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ArchitectureView <button onClick>@314` | `GET /api/variables` | `src/components/ArchitectureView.tsx:314` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ChatView <input onChange>@163` | `GET /api/chat/meta` | `src/components/ChatView.tsx:163` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ChatView <button onClick>@172` | `GET /api/chat/meta` | `src/components/ChatView.tsx:172` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ChatView <select onChange>@192` | `GET /api/chat/meta` | `src/components/ChatView.tsx:192` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ChatView <select onChange>@227` | `GET /api/chat/meta` | `src/components/ChatView.tsx:227` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ChatView <button onClick>@269` | `GET /api/chat/meta` | `src/components/ChatView.tsx:269` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ChatView <form onSubmit>@336` | `GET /api/chat/meta` | `src/components/ChatView.tsx:336` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ChatView <input onChange>@338` | `GET /api/chat/meta` | `src/components/ChatView.tsx:338` | `CONFIRMED` |
| `UI_TO_BACKEND` | `DocsView <button onClick>@70` | `GET /api/docs` | `src/components/DocsView.tsx:70` | `CONFIRMED` |
| `UI_TO_BACKEND` | `DocsView <button onClick>@83` | `GET /api/docs` | `src/components/DocsView.tsx:83` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ExecutablesView <button onClick>@101` | `POST /api/package/build` | `src/components/ExecutablesView.tsx:101` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ExecutablesView <button onClick>@110` | `POST /api/package/build` | `src/components/ExecutablesView.tsx:110` | `CONFIRMED` |
