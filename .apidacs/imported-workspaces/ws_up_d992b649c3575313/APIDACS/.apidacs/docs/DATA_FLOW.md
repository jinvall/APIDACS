# End-to-End Data Flow Map

## Variable Propagation Chains

| Variable | Stage | Passed To Calls | Destinations | Intended Consumer | Actual Consumer |
|---|---|---|---|---|---|
| `__dirname` (`scripts/build-cli.mjs`) | `CONSUMED` | path.resolve | path.resolve@scripts/build-cli.mjs:7 | unassigned | path.resolve |
| `rootDir` (`scripts/build-cli.mjs`) | `CONSUMED` | path.join, path.join | path.join@scripts/build-cli.mjs:8, path.join@scripts/build-cli.mjs:14 | unassigned | path.join |
| `outDir` (`scripts/build-cli.mjs`) | `CONSUMED` | fs.mkdirSync, path.join | fs.mkdirSync@scripts/build-cli.mjs:9, path.join@scripts/build-cli.mjs:11 | unassigned | fs.mkdirSync |
| `outfile` (`scripts/build-cli.mjs`) | `CONSUMED` | fs.chmodSync | fs.chmodSync@scripts/build-cli.mjs:27 | unassigned | fs.chmodSync |
| `__dirname` (`scripts/build-installers.mjs`) | `CONSUMED` | path.resolve | path.resolve@scripts/build-installers.mjs:8 | unassigned | path.resolve |
| `rootDir` (`scripts/build-installers.mjs`) | `CONSUMED` | path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join | path.join@scripts/build-installers.mjs:9, path.join@scripts/build-installers.mjs:12, path.join@scripts/build-installers.mjs:14 | unassigned | path.join |
| `outDir` (`scripts/build-installers.mjs`) | `CONSUMED` | fs.mkdirSync, path.join | fs.mkdirSync@scripts/build-installers.mjs:10, path.join@scripts/build-installers.mjs:123 | unassigned | fs.mkdirSync |
| `cliBundle` (`scripts/build-installers.mjs`) | `CONSUMED` | fs.existsSync | fs.existsSync@scripts/build-installers.mjs:13 | unassigned | fs.existsSync |
| `hasDpkg` (`scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `hasPkgbuild` (`scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `res` (`scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `hasIscc` (`scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `zip` (`scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `rootPrefix` (`scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `includePaths` (`scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `optionalIcon` (`scripts/build-installers.mjs`) | `CONSUMED` | path.join, includePaths.push | path.join@scripts/build-installers.mjs:79, includePaths.push@scripts/build-installers.mjs:80 | runtime-pipeline (scripts/build-installers.mjs) | path.join |
| `rel` (`scripts/build-installers.mjs`) | `CONSUMED` | path.join | path.join@scripts/build-installers.mjs:85 | unassigned | path.join |
| `full` (`scripts/build-installers.mjs`) | `CONSUMED` | fs.existsSync, fs.readFileSync | fs.existsSync@scripts/build-installers.mjs:86, fs.readFileSync@scripts/build-installers.mjs:91 | unassigned | fs.existsSync |
| `isExec` (`scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `zipOut` (`scripts/build-installers.mjs`) | `CONSUMED` | fs.writeFileSync | fs.writeFileSync@scripts/build-installers.mjs:125 | unassigned | fs.writeFileSync |
| `buf` (`scripts/build-installers.mjs`) | `CONSUMED` | fs.writeFileSync | fs.writeFileSync@scripts/build-installers.mjs:125 | unassigned | fs.writeFileSync |
| `__dirname` (`scripts/build-release.mjs`) | `CONSUMED` | path.resolve | path.resolve@scripts/build-release.mjs:9 | unassigned | path.resolve |
| `rootDir` (`scripts/build-release.mjs`) | `CONSUMED` | path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join | path.join@scripts/build-release.mjs:10, path.join@scripts/build-release.mjs:11, path.join@scripts/build-release.mjs:14 | unassigned | path.join |
| `releaseDir` (`scripts/build-release.mjs`) | `CONSUMED` | fs.rmSync, fs.mkdirSync, path.join, path.join, path.join, path.join, path.join, path.join, path.join, fs.readdirSync, path.join, path.join, path.join | fs.rmSync@scripts/build-release.mjs:78, fs.mkdirSync@scripts/build-release.mjs:79, path.join@scripts/build-release.mjs:132 | unassigned | fs.rmSync |
| `cliBundle` (`scripts/build-release.mjs`) | `CONSUMED` | fs.existsSync | fs.existsSync@scripts/build-release.mjs:58 | unassigned | fs.existsSync |
| `cfgPath` (`scripts/build-release.mjs`) | `CONSUMED` | fs.existsSync, fs.readFileSync | fs.existsSync@scripts/build-release.mjs:23, fs.readFileSync@scripts/build-release.mjs:25 | unassigned | fs.existsSync |
| `defaults` (`scripts/build-release.mjs`) | `PROPAGATED` | none | return@scripts/build-release.mjs:23, return@scripts/build-release.mjs:27 | unassigned | return@scripts/build-release.mjs:23 |
| `hash` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `tmp` (`scripts/build-release.mjs`) | `CONSUMED` | fs.writeFileSync, fs.renameSync | fs.writeFileSync@scripts/build-release.mjs:39, fs.renameSync@scripts/build-release.mjs:40 | unassigned | fs.writeFileSync |
| `config` (`scripts/build-release.mjs`) | `READ` | none | none | runtime-pipeline (scripts/build-release.mjs) | none |
| `version` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `maintainerName` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `maintainerEmail` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `bundleId` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `childEnv` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `res` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `releaseReadme` (`scripts/build-release.mjs`) | `CONSUMED` | fs.writeFileSync | fs.writeFileSync@scripts/build-release.mjs:170 | unassigned | fs.writeFileSync |
| `zip` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `isExec` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `extra` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `buf` (`scripts/build-release.mjs`) | `CONSUMED` | writeAtomic | writeAtomic@scripts/build-release.mjs:123 | unassigned | writeAtomic |
| `installerDir` (`scripts/build-release.mjs`) | `CONSUMED` | fs.existsSync, fs.readdirSync, path.join, path.join | fs.existsSync@scripts/build-release.mjs:128, fs.readdirSync@scripts/build-release.mjs:129, path.join@scripts/build-release.mjs:132 | unassigned | fs.existsSync |
| `entry` (`scripts/build-release.mjs`) | `CONSUMED` | path.join, path.join, path.join | path.join@scripts/build-release.mjs:132, path.join@scripts/build-release.mjs:134, path.join@scripts/build-release.mjs:134 | unassigned | path.join |
| `targetName` (`scripts/build-release.mjs`) | `CONSUMED` | path.join | path.join@scripts/build-release.mjs:132 | unassigned | path.join |
| `linuxFiles` (`scripts/build-release.mjs`) | `CONSUMED` | addOptionalIcons | addOptionalIcons@scripts/build-release.mjs:152 | unassigned | addOptionalIcons |
| `hasTar` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `stageParent` (`scripts/build-release.mjs`) | `CONSUMED` | path.join, fs.rmSync | path.join@scripts/build-release.mjs:157, fs.rmSync@scripts/build-release.mjs:179 | unassigned | path.join |
| `pkgRoot` (`scripts/build-release.mjs`) | `CONSUMED` | fs.mkdirSync, path.join, path.join | fs.mkdirSync@scripts/build-release.mjs:159, path.join@scripts/build-release.mjs:163, path.join@scripts/build-release.mjs:170 | unassigned | fs.mkdirSync |
| `rel` (`scripts/build-release.mjs`) | `CONSUMED` | path.join, list.push, path.join, path.join, path.join | path.join@scripts/build-release.mjs:101, list.push@scripts/build-release.mjs:102, path.join@scripts/build-release.mjs:110 | unassigned | path.join |
| `src` (`scripts/build-release.mjs`) | `CONSUMED` | fs.existsSync, fs.copyFileSync | fs.existsSync@scripts/build-release.mjs:162, fs.copyFileSync@scripts/build-release.mjs:165 | unassigned | fs.existsSync |
| `dest` (`scripts/build-release.mjs`) | `CONSUMED` | path.dirname, fs.copyFileSync, fs.chmodSync | path.dirname@scripts/build-release.mjs:164, fs.copyFileSync@scripts/build-release.mjs:165, fs.chmodSync@scripts/build-release.mjs:167 | unassigned | path.dirname |
| `tarOut` (`scripts/build-release.mjs`) | `CONSUMED` | fs.renameSync | fs.renameSync@scripts/build-release.mjs:177 | unassigned | fs.renameSync |
| `tarTmp` (`scripts/build-release.mjs`) | `CONSUMED` | fs.renameSync | fs.renameSync@scripts/build-release.mjs:177 | unassigned | fs.renameSync |
| `tarRes` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `winFiles` (`scripts/build-release.mjs`) | `CONSUMED` | addOptionalIcons, buildZipArchive | addOptionalIcons@scripts/build-release.mjs:199, buildZipArchive@scripts/build-release.mjs:203 | unassigned | addOptionalIcons |
| `macFiles` (`scripts/build-release.mjs`) | `CONSUMED` | addOptionalIcons, buildZipArchive | addOptionalIcons@scripts/build-release.mjs:220, buildZipArchive@scripts/build-release.mjs:224 | unassigned | addOptionalIcons |
| `macBin` (`scripts/build-release.mjs`) | `CONSUMED` | path.join, macFiles.push | path.join@scripts/build-release.mjs:216, macFiles.push@scripts/build-release.mjs:217 | unassigned | path.join |
| `universalFiles` (`scripts/build-release.mjs`) | `CONSUMED` | buildZipArchive | buildZipArchive@scripts/build-release.mjs:233 | unassigned | buildZipArchive |
| `artifactFiles` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `checksumLines` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `tableRows` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `full` (`scripts/build-release.mjs`) | `CONSUMED` | fs.existsSync, fs.readFileSync, sha256File, fs.statSync | fs.existsSync@scripts/build-release.mjs:111, fs.readFileSync@scripts/build-release.mjs:117, sha256File@scripts/build-release.mjs:247 | unassigned | fs.existsSync |
| `digest` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `sizeBytes` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `sizeLabel` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `fname` (`scripts/build-release.mjs`) | `CONSUMED` | path.join | path.join@scripts/build-release.mjs:246 | unassigned | path.join |
| `__dirname` (`scripts/build-sea.mjs`) | `CONSUMED` | path.resolve | path.resolve@scripts/build-sea.mjs:7 | unassigned | path.resolve |
| `rootDir` (`scripts/build-sea.mjs`) | `CONSUMED` | path.join, path.join, path.join, path.join, path.join, path.join | path.join@scripts/build-sea.mjs:8, path.join@scripts/build-sea.mjs:9, path.join@scripts/build-sea.mjs:13 | unassigned | path.join |
| `distCli` (`scripts/build-sea.mjs`) | `CONSUMED` | fs.existsSync | fs.existsSync@scripts/build-sea.mjs:12 | unassigned | fs.existsSync |
| `distExecDir` (`scripts/build-sea.mjs`) | `CONSUMED` | fs.mkdirSync, path.join | fs.mkdirSync@scripts/build-sea.mjs:10, path.join@scripts/build-sea.mjs:39 | unassigned | fs.mkdirSync |
| `buildRes` (`scripts/build-sea.mjs`) | `READ` | none | none | unassigned | none |
| `seaConfigPath` (`scripts/build-sea.mjs`) | `READ` | none | none | runtime-pipeline (scripts/build-sea.mjs) | none |
| `blobRes` (`scripts/build-sea.mjs`) | `READ` | none | none | unassigned | none |
| `targetName` (`scripts/build-sea.mjs`) | `CONSUMED` | path.join | path.join@scripts/build-sea.mjs:39 | unassigned | path.join |
| `targetBin` (`scripts/build-sea.mjs`) | `CONSUMED` | fs.copyFileSync, fs.chmodSync | fs.copyFileSync@scripts/build-sea.mjs:40, fs.chmodSync@scripts/build-sea.mjs:42 | unassigned | fs.copyFileSync |
| `blobPath` (`scripts/build-sea.mjs`) | `READ` | none | none | unassigned | none |
| `postjectArgs` (`scripts/build-sea.mjs`) | `READ` | none | none | unassigned | none |
| `localPostject` (`scripts/build-sea.mjs`) | `TRANSFORMED` | fs.existsSync | fs.existsSync@scripts/build-sea.mjs:64 | unassigned | fs.existsSync |
| `useLocal` (`scripts/build-sea.mjs`) | `READ` | none | none | unassigned | none |
| `injectCmd` (`scripts/build-sea.mjs`) | `CONSUMED` | spawnSync | spawnSync@scripts/build-sea.mjs:68 | unassigned | spawnSync |
| `injectArgs` (`scripts/build-sea.mjs`) | `CONSUMED` | spawnSync | spawnSync@scripts/build-sea.mjs:68 | unassigned | spawnSync |
| `injectRes` (`scripts/build-sea.mjs`) | `READ` | none | none | unassigned | none |
| `PORT` (`server.ts`) | `CONSUMED` | app.listen | app.listen@server.ts:851 | runtime-pipeline (server.ts) | app.listen |
| `WORKSPACE_ROOT` (`server.ts`) | `TRANSFORMED` | path.join, getCrossPlatformArtifactsInfo, loadReleaseConfig, loadReleaseConfig, getCrossPlatformArtifactsInfo, buildCliBundleSync, getCrossPlatformArtifactsInfo, createDistributionZipBuffer, buildInstallersSync, getCrossPlatformArtifactsInfo, path.join, buildInstallersSync, getCrossPlatformArtifactsInfo, path.join, buildReleasePackagesSync, getCrossPlatformArtifactsInfo, path.join, loadReleaseConfig, saveReleaseConfig, getCrossPlatformArtifactsInfo, path.join | path.join@server.ts:42, getCrossPlatformArtifactsInfo@server.ts:153, loadReleaseConfig@server.ts:237 | unassigned | path.join |
| `DEMO_WORKSPACE_ROOT` (`server.ts`) | `CONSUMED` | fs.existsSync, path.join, path.join, path.join, path.join, path.join, path.join | fs.existsSync@server.ts:47, path.join@server.ts:48, path.join@server.ts:50 | unassigned | fs.existsSync |
| `activeTarget` (`server.ts`) | `READ` | none | none | unassigned | none |
| `root` (`server.ts`) | `CONSUMED` | fn, reg.ensureProject, engine.runFullScanAndLifecycle, generateAllMarkdownDocs, reg.ensureProject, engine.evaluateCompliance, getGitStatus, reg.ensureProject, engine.runFullScanAndLifecycle, generateAllMarkdownDocs, engine.runFullScanAndLifecycle, generateAllMarkdownDocs, reg.ensureProject, reg.ensureProject, reg.ensureProject, engine.verifyFinding, reg.ensureProject, reg.ensureProject, reg.ensureProject, reg.ensureProject, reg.ensureProject, reg.ensureProject, reg.ensureProject, getDocsDir, validateDocumentationConsistency, getDocsDir, generateAllMarkdownDocs, generateAllMarkdownDocs, validateDocumentationConsistency, reg.ensureProject, engine.evaluateCompliance | fn@server.ts:121, reg.ensureProject@server.ts:130, engine.runFullScanAndLifecycle@server.ts:135 | unassigned | fn |
| `reg` (`server.ts`) | `CONSUMED` | fn, generateAllMarkdownDocs, generateAllMarkdownDocs, generateAllMarkdownDocs, validateDocumentationConsistency, generateAllMarkdownDocs, generateAllMarkdownDocs, validateDocumentationConsistency | fn@server.ts:121, generateAllMarkdownDocs@server.ts:136, generateAllMarkdownDocs@server.ts:191 | unassigned | fn |
| `engine` (`server.ts`) | `CONSUMED` | fn | fn@server.ts:121 | unassigned | fn |
| `app` (`server.ts`) | `READ` | none | none | unassigned | none |
| `payload` (`server.ts`) | `CONSUMED` | res.json | res.json@server.ts:174 | ui-or-service-consumer (server.ts) | res.json |
| `git` (`server.ts`) | `READ` | none | none | unassigned | none |
| `stateCounts` (`server.ts`) | `READ` | none | none | ui-or-service-consumer (server.ts) | none |
| `classificationCounts` (`server.ts`) | `READ` | none | none | unassigned | none |
| `f` (`server.ts`) | `READ` | none | none | unassigned | none |
| `cls` (`server.ts`) | `READ` | none | none | unassigned | none |
| `scanRes` (`server.ts`) | `READ` | none | none | unassigned | none |
| `scans` (`server.ts`) | `READ` | none | none | unassigned | none |
| `scanMode` (`server.ts`) | `READ` | none | none | runtime-pipeline (server.ts) | none |
| `runCompilerCheck` (`server.ts`) | `READ` | none | none | unassigned | none |
| `mode` (`server.ts`) | `CONSUMED` | includes, reg.setEnforcementMode | includes@server.ts:232, reg.setEnforcementMode@server.ts:240 | runtime-pipeline (server.ts) | includes |
| `detail` (`server.ts`) | `CONSUMED` | res.json | res.json@server.ts:319 | unassigned | res.json |
| `finding` (`server.ts`) | `READ` | none | none | unassigned | none |
| `investigations` (`server.ts`) | `READ` | none | none | unassigned | none |
| `evidence` (`server.ts`) | `READ` | none | none | unassigned | none |
| `plans` (`server.ts`) | `READ` | none | none | unassigned | none |
| `approvals` (`server.ts`) | `READ` | none | none | unassigned | none |
| `verifications` (`server.ts`) | `READ` | none | none | unassigned | none |
| `verificationResults` (`server.ts`) | `READ` | none | none | ui-or-service-consumer (server.ts) | none |
| `regressions` (`server.ts`) | `READ` | none | none | unassigned | none |
| `closures` (`server.ts`) | `READ` | none | none | unassigned | none |
| `classification` (`server.ts`) | `CONSUMED` | includes, engine.setDisposition | includes@server.ts:340, engine.setDisposition@server.ts:345 | unassigned | includes |
| `disposition` (`server.ts`) | `CONSUMED` | includes, engine.setDisposition | includes@server.ts:340, engine.setDisposition@server.ts:345 | unassigned | includes |
| `confidence` (`server.ts`) | `CONSUMED` | engine.setDisposition | engine.setDisposition@server.ts:345 | unassigned | engine.setDisposition |
| `proposedChanges` (`server.ts`) | `CONSUMED` | engine.createRemediationPlan | engine.createRemediationPlan@server.ts:357 | unassigned | engine.createRemediationPlan |
| `plan` (`server.ts`) | `READ` | none | none | unassigned | none |
| `cfg` (`server.ts`) | `READ` | none | none | unassigned | none |
| `approver` (`server.ts`) | `CONSUMED` | engine.approveRemediationPlan, String | engine.approveRemediationPlan@server.ts:373, String@server.ts:542 | unassigned | engine.approveRemediationPlan |
| `approvalId` (`server.ts`) | `READ` | none | none | unassigned | none |
| `rationale` (`server.ts`) | `CONSUMED` | engine.setDisposition, engine.closeFinding | engine.setDisposition@server.ts:345, engine.closeFinding@server.ts:394 | unassigned | engine.setDisposition |
| `reason` (`server.ts`) | `CONSUMED` | engine.reopenFinding, String | engine.reopenFinding@server.ts:405, String@server.ts:538 | unassigned | engine.reopenFinding |
| `variables` (`server.ts`) | `READ` | none | none | unassigned | none |
| `functions` (`server.ts`) | `READ` | none | none | unassigned | none |
| `rows` (`server.ts`) | `READ` | none | none | unassigned | none |
| `features` (`server.ts`) | `READ` | none | none | unassigned | none |
| `graph` (`server.ts`) | `CONSUMED` | res.json | res.json@server.ts:479 | unassigned | res.json |
| `edges` (`server.ts`) | `READ` | none | none | unassigned | none |
| `impact` (`server.ts`) | `READ` | none | none | unassigned | none |
| `exceptions` (`server.ts`) | `READ` | none | none | unassigned | none |
| `id` (`server.ts`) | `TRANSFORMED` | all, all, all, all, all, all, all, all, all, all | all@server.ts:269, all@server.ts:272, all@server.ts:275 | unassigned | all |
| `proj` (`server.ts`) | `READ` | none | none | unassigned | none |
| `now` (`server.ts`) | `CONSUMED` | stableId, run | stableId@server.ts:525, run@server.ts:543 | unassigned | stableId |
| `exId` (`server.ts`) | `CONSUMED` | run | run@server.ts:533, return@server.ts:547 | unassigned | run |
| `result` (`server.ts`) | `CONSUMED` | res.json | res.json@server.ts:571 | ui-or-service-consumer (server.ts) | res.json |
| `files` (`server.ts`) | `READ` | none | none | unassigned | none |
| `p` (`server.ts`) | `CONSUMED` | fs.existsSync, fs.statSync | fs.existsSync@server.ts:562, fs.statSync@server.ts:566 | unassigned | fs.existsSync |
| `exists` (`server.ts`) | `READ` | none | none | unassigned | none |
| `name` (`server.ts`) | `CONSUMED` | path.join, MANDATORY_DOC_FILES.includes, resolveContainedPath | path.join@server.ts:561, MANDATORY_DOC_FILES.includes@server.ts:579, resolveContainedPath@server.ts:586 | unassigned | path.join |
| `content` (`server.ts`) | `READ` | none | none | unassigned | none |
| `docsDir` (`server.ts`) | `CONSUMED` | path.join, resolveContainedPath | path.join@server.ts:561, resolveContainedPath@server.ts:586 | unassigned | path.join |
| `docs` (`server.ts`) | `CONSUMED` | Object.keys | Object.keys@server.ts:603 | unassigned | Object.keys |
| `validation` (`server.ts`) | `READ` | none | none | unassigned | none |
| `suite` (`server.ts`) | `CONSUMED` | res.json | res.json@server.ts:614 | unassigned | res.json |
| `buffer` (`server.ts`) | `CONSUMED` | res.send | res.send@server.ts:638 | unassigned | res.send |
| `built` (`server.ts`) | `READ` | none | none | unassigned | none |
| `info` (`server.ts`) | `READ` | none | none | unassigned | none |
| `installerDir` (`server.ts`) | `CONSUMED` | resolveContainedPath, resolveContainedPath | resolveContainedPath@server.ts:655, resolveContainedPath@server.ts:675 | unassigned | resolveContainedPath |
| `out` (`server.ts`) | `CONSUMED` | res.json, res.json, res.json, res.json, res.json | res.json@server.ts:224, res.json@server.ts:328, res.json@server.ts:384 | unassigned | res.json |
| `filename` (`server.ts`) | `CONSUMED` | resolveContainedPath | resolveContainedPath@server.ts:698 | unassigned | resolveContainedPath |
| `releaseDir` (`server.ts`) | `CONSUMED` | resolveContainedPath | resolveContainedPath@server.ts:698 | unassigned | resolveContainedPath |
| `target` (`server.ts`) | `CONSUMED` | engine.analyzeChangeImpact, fs.existsSync, fs.readFileSync, fs.existsSync, res.sendFile, res.sendFile, fs.existsSync, fs.statSync, res.sendFile | engine.analyzeChangeImpact@server.ts:494, fs.existsSync@server.ts:587, fs.readFileSync@server.ts:590 | unassigned | engine.analyzeChangeImpact |
| `config` (`server.ts`) | `READ` | none | none | runtime-pipeline (server.ts) | none |
| `geminiApiKeyConfigured` (`server.ts`) | `READ` | none | none | runtime-pipeline (server.ts) | none |
| `signingHintMap` (`server.ts`) | `READ` | none | none | unassigned | none |
| `updated` (`server.ts`) | `READ` | none | none | unassigned | none |
| `keyVal` (`server.ts`) | `READ` | none | none | unassigned | none |
| `message` (`server.ts`) | `READ` | none | none | unassigned | none |
| `model` (`server.ts`) | `READ` | none | none | runtime-pipeline (server.ts) | none |
| `roleId` (`server.ts`) | `READ` | none | none | unassigned | none |
| `history` (`server.ts`) | `READ` | none | none | unassigned | none |
| `includeWorkspaceContext` (`server.ts`) | `READ` | none | none | unassigned | none |
| `workspaceContext` (`server.ts`) | `READ` | none | none | unassigned | none |
| `project` (`server.ts`) | `READ` | none | none | unassigned | none |
| `compliance` (`server.ts`) | `READ` | none | none | unassigned | none |
| `findings` (`server.ts`) | `READ` | none | none | unassigned | none |
| `artifacts` (`server.ts`) | `READ` | none | none | unassigned | none |
| `topFindings` (`server.ts`) | `READ` | none | none | unassigned | none |
| `delta` (`server.ts`) | `READ` | none | none | unassigned | none |
| `formatted` (`server.ts`) | `READ` | none | none | unassigned | none |
| `vite` (`server.ts`) | `READ` | none | none | unassigned | none |
| `distDir` (`server.ts`) | `CONSUMED` | path.join, path.join | path.join@server.ts:834, path.join@server.ts:835 | unassigned | path.join |
| `splashPath` (`server.ts`) | `CONSUMED` | res.sendFile, res.sendFile | res.sendFile@server.ts:839, res.sendFile@server.ts:843 | unassigned | res.sendFile |
| `indexPath` (`server.ts`) | `CONSUMED` | res.sendFile | res.sendFile@server.ts:847 | unassigned | res.sendFile |
| `NAV_ITEMS` (`src/App.tsx`) | `READ` | none | none | ui-or-service-consumer (src/App.tsx) | none |
| `saved` (`src/App.tsx`) | `TRANSFORMED` | none | return@src/App.tsx:43 | unassigned | return@src/App.tsx:43 |
| `root` (`src/App.tsx`) | `READ` | none | none | unassigned | none |
| `loadData` (`src/App.tsx`) | `CONSUMED` | loadData, loadData, loadData, loadData | loadData@src/App.tsx:81, loadData@src/App.tsx:92, loadData@src/App.tsx:104 | ui-or-service-consumer (src/App.tsx) | loadData |
| `ov` (`src/App.tsx`) | `CONSUMED` | setOverview | setOverview@src/App.tsx:71 | unassigned | setOverview |
| `fnd` (`src/App.tsx`) | `READ` | none | none | unassigned | none |
| `currentNavLabel` (`src/App.tsx`) | `PROPAGATED` | none | jsx@src/App.tsx:172 | unassigned | jsx@src/App.tsx:172 |
| `Icon` (`src/App.tsx`) | `UNRESOLVED` | none | none | unassigned | none |
| `active` (`src/App.tsx`) | `READ` | none | none | unassigned | none |
| `DEFAULT_IGNORE_DIRS` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `CODE_EXTENSIONS` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `item` (`src/apidacs/analyzer.ts`) | `CONSUMED` | walkAst | walkAst@src/apidacs/analyzer.ts:89 | unassigned | walkAst |
| `astNode` (`src/apidacs/analyzer.ts`) | `CONSUMED` | visitor, Object.keys, walkAst | visitor@src/apidacs/analyzer.ts:95, Object.keys@src/apidacs/analyzer.ts:96, walkAst@src/apidacs/analyzer.ts:100 | unassigned | visitor |
| `key` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `obj` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `prop` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `giPath` (`src/apidacs/analyzer.ts`) | `CONSUMED` | fs.existsSync, fs.readFileSync | fs.existsSync@src/apidacs/analyzer.ts:155, fs.readFileSync@src/apidacs/analyzer.ts:158 | unassigned | fs.existsSync |
| `parts` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `part` (`src/apidacs/analyzer.ts`) | `CONSUMED` | DEFAULT_IGNORE_DIRS.has | DEFAULT_IGNORE_DIRS.has@src/apidacs/analyzer.ts:170 | unassigned | DEFAULT_IGNORE_DIRS.has |
| `pat` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `clean` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | parts.includes | parts.includes@src/apidacs/analyzer.ts:175 | unassigned | parts.includes |
| `gitIgnore` (`src/apidacs/analyzer.ts`) | `CONSUMED` | isIgnoredByPattern | isIgnoredByPattern@src/apidacs/analyzer.ts:201 | unassigned | isIgnoredByPattern |
| `collected` (`src/apidacs/analyzer.ts`) | `PROPAGATED` | none | return@src/apidacs/analyzer.ts:214 | unassigned | return@src/apidacs/analyzer.ts:214 |
| `entries` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `entry` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fullPath` (`src/apidacs/analyzer.ts`) | `CONSUMED` | toCanonicalRelativePath, recurse, collected.push | toCanonicalRelativePath@src/apidacs/analyzer.ts:200, recurse@src/apidacs/analyzer.ts:203, collected.push@src/apidacs/analyzer.ts:207 | unassigned | toCanonicalRelativePath |
| `fromDir` (`src/apidacs/analyzer.ts`) | `CONSUMED` | path.posix.join | path.posix.join@src/apidacs/analyzer.ts:225 | unassigned | path.posix.join |
| `joined` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `candidates` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `cand` (`src/apidacs/analyzer.ts`) | `CONSUMED` | allRelPaths.has | allRelPaths.has@src/apidacs/analyzer.ts:241, return@src/apidacs/analyzer.ts:241 | unassigned | allRelPaths.has |
| `visited` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `stack` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `pathList` (`src/apidacs/analyzer.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/analyzer.ts) | none |
| `seenSignatures` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `neighbors` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `next` (`src/apidacs/analyzer.ts`) | `CONSUMED` | visited.has, dfs, stack.has, pathList.indexOf | visited.has@src/apidacs/analyzer.ts:261, dfs@src/apidacs/analyzer.ts:262, stack.has@src/apidacs/analyzer.ts:263 | unassigned | visited.has |
| `idx` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | pathList.slice | pathList.slice@src/apidacs/analyzer.ts:266 | unassigned | pathList.slice |
| `sig` (`src/apidacs/analyzer.ts`) | `CONSUMED` | seenSignatures.has, seenSignatures.add | seenSignatures.has@src/apidacs/analyzer.ts:268, seenSignatures.add@src/apidacs/analyzer.ts:269 | unassigned | seenSignatures.has |
| `node` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | Array.isArray, visited.add, stack.add, pathList.push, adjacency.get, stack.delete, visited.has, dfs | Array.isArray@src/apidacs/analyzer.ts:87, visited.add@src/apidacs/analyzer.ts:254, stack.add@src/apidacs/analyzer.ts:255 | unassigned | Array.isArray |
| `absRoot` (`src/apidacs/analyzer.ts`) | `CONSUMED` | loadGitIgnorePatterns, toCanonicalRelativePath, recurse, discoverSourceFiles, toCanonicalRelativePath, resolveImportTarget, path.join, path.join, safeSpawn, toCanonicalRelativePath, path.resolve | loadGitIgnorePatterns@src/apidacs/analyzer.ts:187, toCanonicalRelativePath@src/apidacs/analyzer.ts:200, recurse@src/apidacs/analyzer.ts:213 | unassigned | loadGitIgnorePatterns |
| `now` (`src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile | analyzePythonFile@src/apidacs/analyzer.ts:379 | unassigned | analyzePythonFile |
| `absFiles` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `files` (`src/apidacs/analyzer.ts`) | `CONSUMED` | dedupe | dedupe@src/apidacs/analyzer.ts:1232 | unassigned | dedupe |
| `variables` (`src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile, dedupe | analyzePythonFile@src/apidacs/analyzer.ts:379, dedupe@src/apidacs/analyzer.ts:1233 | unassigned | analyzePythonFile |
| `functions` (`src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile, dedupe | analyzePythonFile@src/apidacs/analyzer.ts:379, dedupe@src/apidacs/analyzer.ts:1234 | unassigned | analyzePythonFile |
| `types` (`src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile, dedupe | analyzePythonFile@src/apidacs/analyzer.ts:379, dedupe@src/apidacs/analyzer.ts:1235 | unassigned | analyzePythonFile |
| `features` (`src/apidacs/analyzer.ts`) | `CONSUMED` | dedupe | dedupe@src/apidacs/analyzer.ts:1236 | unassigned | dedupe |
| `edges` (`src/apidacs/analyzer.ts`) | `CONSUMED` | dedupe | dedupe@src/apidacs/analyzer.ts:1237 | unassigned | dedupe |
| `tests` (`src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile, dedupe | analyzePythonFile@src/apidacs/analyzer.ts:379, dedupe@src/apidacs/analyzer.ts:1238 | unassigned | analyzePythonFile |
| `diagnostics` (`src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile | analyzePythonFile@src/apidacs/analyzer.ts:379 | unassigned | analyzePythonFile |
| `fileContentMap` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `allRelPaths` (`src/apidacs/analyzer.ts`) | `CONSUMED` | resolveImportTarget | resolveImportTarget@src/apidacs/analyzer.ts:442 | unassigned | resolveImportTarget |
| `absFile` (`src/apidacs/analyzer.ts`) | `CONSUMED` | toCanonicalRelativePath, fs.readFileSync | toCanonicalRelativePath@src/apidacs/analyzer.ts:309, fs.readFileSync@src/apidacs/analyzer.ts:311 | unassigned | toCanonicalRelativePath |
| `relPath` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | allRelPaths.add, fileContentMap.set, path.extname, test, stableId, detectLanguage | allRelPaths.add@src/apidacs/analyzer.ts:310, fileContentMap.set@src/apidacs/analyzer.ts:312, path.extname@src/apidacs/analyzer.ts:315 | unassigned | allRelPaths.add |
| `sha256` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `ext` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | CODE_EXTENSIONS.has | CODE_EXTENSIONS.has@src/apidacs/analyzer.ts:206 | unassigned | CODE_EXTENSIONS.has |
| `isTest` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `isConfig` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `isGenerated` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `exportedSymbolsByFile` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `importedSymbolsByTargetFile` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `backendEndpoints` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `allCallNamesGlobal` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `testCoveredSymbolsGlobal` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fileAdjacency` (`src/apidacs/analyzer.ts`) | `CONSUMED` | findCycles | findCycles@src/apidacs/analyzer.ts:1173 | unassigned | findCycles |
| `fileRec` (`src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile | analyzePythonFile@src/apidacs/analyzer.ts:379 | unassigned | analyzePythonFile |
| `content` (`src/apidacs/analyzer.ts`) | `CONSUMED` | fileContentMap.set, hashNormalizedContent, Buffer.byteLength, analyzePythonFile, parse | fileContentMap.set@src/apidacs/analyzer.ts:312, hashNormalizedContent@src/apidacs/analyzer.ts:313, Buffer.byteLength@src/apidacs/analyzer.ts:331 | unassigned | fileContentMap.set |
| `lang` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `lineNum` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `match` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `token` (`src/apidacs/analyzer.ts`) | `CONSUMED` | stableId | stableId@src/apidacs/analyzer.ts:371 | unassigned | stableId |
| `ast` (`src/apidacs/analyzer.ts`) | `CONSUMED` | walkAst, walkAst | walkAst@src/apidacs/analyzer.ts:433, walkAst@src/apidacs/analyzer.ts:899 | unassigned | walkAst |
| `fileExports` (`src/apidacs/analyzer.ts`) | `CONSUMED` | exportedSymbolsByFile.set | exportedSymbolsByFile.set@src/apidacs/analyzer.ts:415 | runtime-pipeline (src/apidacs/analyzer.ts) | exportedSymbolsByFile.set |
| `localVars` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `localFunctions` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `uiBindingsInFile` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fetchEndpointsInFile` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `hasReflectionOrDynamic` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `column` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `source` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `spec` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | resolveImportTarget, stableId | resolveImportTarget@src/apidacs/analyzer.ts:442, stableId@src/apidacs/analyzer.ts:443 | unassigned | resolveImportTarget |
| `targetFile` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | stableId, importedSymbolsByTargetFile.has, importedSymbolsByTargetFile.set, importedSymbolsByTargetFile.get, importedSymbolsByTargetFile.get, importedSymbolsByTargetFile.get | stableId@src/apidacs/analyzer.ts:443, importedSymbolsByTargetFile.has@src/apidacs/analyzer.ts:448, importedSymbolsByTargetFile.set@src/apidacs/analyzer.ts:449 | unassigned | stableId |
| `targetId` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `targetLabel` (`src/apidacs/analyzer.ts`) | `CONSUMED` | stableId | stableId@src/apidacs/analyzer.ts:465 | unassigned | stableId |
| `imported` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `decl` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `d` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `specifiers` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `sp` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `exported` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `idNode` (`src/apidacs/analyzer.ts`) | `CONSUMED` | extractTypeAnnotation | extractTypeAnnotation@src/apidacs/analyzer.ts:535 | unassigned | extractTypeAnnotation |
| `kind` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `initNode` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | summarizeAstExpr | summarizeAstExpr@src/apidacs/analyzer.ts:534 | unassigned | summarizeAstExpr |
| `initVal` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `typeAnn` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `isExported` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `rec` (`src/apidacs/analyzer.ts`) | `CONSUMED` | localVars.set | localVars.set@src/apidacs/analyzer.ts:563 | unassigned | localVars.set |
| `fnNode` (`src/apidacs/analyzer.ts`) | `CONSUMED` | extractReturnType | extractReturnType@src/apidacs/analyzer.ts:643 | unassigned | extractReturnType |
| `paramNodes` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `bodyIdentifiers` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `callees` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `hasSideEffects` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `params` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `pName` (`src/apidacs/analyzer.ts`) | `CONSUMED` | bodyIdentifiers.has | bodyIdentifiers.has@src/apidacs/analyzer.ts:620 | unassigned | bodyIdentifiers.has |
| `ignoresConfigParam` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `isFrameworkHook` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fnRec` (`src/apidacs/analyzer.ts`) | `CONSUMED` | localFunctions.set, functions.push | localFunctions.set@src/apidacs/analyzer.ts:654, functions.push@src/apidacs/analyzer.ts:655 | unassigned | localFunctions.set |
| `callee` (`src/apidacs/analyzer.ts`) | `CONSUMED` | stableId, stableId | stableId@src/apidacs/analyzer.ts:660, stableId@src/apidacs/analyzer.ts:664 | unassigned | stableId |
| `p` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | extractTypeAnnotation | extractTypeAnnotation@src/apidacs/analyzer.ts:619 | unassigned | extractTypeAnnotation |
| `typeName` (`src/apidacs/analyzer.ts`) | `CONSUMED` | stableId, fileExports.has | stableId@src/apidacs/analyzer.ts:731, fileExports.has@src/apidacs/analyzer.ts:737 | unassigned | stableId |
| `kindMap` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `members` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `bodyItems` (`src/apidacs/analyzer.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/analyzer.ts) | none |
| `mName` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `routeArg` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `method` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fnTarget` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `tag` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | test | test@src/apidacs/analyzer.ts:783 | unassigned | test |
| `attrs` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `attr` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `attrName` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | test | test@src/apidacs/analyzer.ts:788 | unassigned | test |
| `valNode` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `handlerName` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `isNoOp` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `calls` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `cArgs` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `cName` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | callees.push, allCallNamesGlobal.has, allCallNamesGlobal.set, allCallNamesGlobal.get, test, localFunctions.get, test, test | callees.push@src/apidacs/analyzer.ts:601, allCallNamesGlobal.has@src/apidacs/analyzer.ts:602, allCallNamesGlobal.set@src/apidacs/analyzer.ts:602 | unassigned | callees.push |
| `testTitle` (`src/apidacs/analyzer.ts`) | `CONSUMED` | stableId, stableId | stableId@src/apidacs/analyzer.ts:855, stableId@src/apidacs/analyzer.ts:889 | unassigned | stableId |
| `isSkipped` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `assertionCount` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `usesMocks` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `statementCount` (`src/apidacs/analyzer.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/analyzer.ts) | none |
| `covered` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `body` (`src/apidacs/analyzer.ts`) | `CONSUMED` | walkAst | walkAst@src/apidacs/analyzer.ts:801 | unassigned | walkAst |
| `cn` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | calls.push, test, test, test, covered.push | calls.push@src/apidacs/analyzer.ts:804, test@src/apidacs/analyzer.ts:847, test@src/apidacs/analyzer.ts:848 | unassigned | calls.push |
| `isEmpty` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `sym` (`src/apidacs/analyzer.ts`) | `CONSUMED` | testCoveredSymbolsGlobal.has, testCoveredSymbolsGlobal.set, testCoveredSymbolsGlobal.get | testCoveredSymbolsGlobal.has@src/apidacs/analyzer.ts:868, testCoveredSymbolsGlobal.set@src/apidacs/analyzer.ts:868, testCoveredSymbolsGlobal.get@src/apidacs/analyzer.ts:869 | unassigned | testCoveredSymbolsGlobal.has |
| `left` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `locStr` (`src/apidacs/analyzer.ts`) | `CONSUMED` | v.logOnlyReads.push, v.readLocations.push, v.readLocations.push, v.readLocations.push, v.readLocations.push, v.readLocations.push | v.logOnlyReads.push@src/apidacs/analyzer.ts:927, v.readLocations.push@src/apidacs/analyzer.ts:932, v.readLocations.push@src/apidacs/analyzer.ts:938 | unassigned | v.logOnlyReads.push |
| `calleeName` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | isLoggingCall | isLoggingCall@src/apidacs/analyzer.ts:926 | unassigned | isLoggingCall |
| `hasRealReads` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `hasLogsOnly` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `isPropagated` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `callTarget` (`src/apidacs/analyzer.ts`) | `CONSUMED` | stableId, stableId | stableId@src/apidacs/analyzer.ts:1038, stableId@src/apidacs/analyzer.ts:1042 | unassigned | stableId |
| `ui` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `endpoints` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `matchedEndpoint` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `status` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `featId` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fn` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `callers` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fileImports` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `isImportedElsewhere` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `feat` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `ep` (`src/apidacs/analyzer.ts`) | `CONSUMED` | backendEndpoints.has | backendEndpoints.has@src/apidacs/analyzer.ts:1062 | unassigned | backendEndpoints.has |
| `cycles` (`src/apidacs/analyzer.ts`) | `PROPAGATED` | none | return@src/apidacs/analyzer.ts:284 | unassigned | return@src/apidacs/analyzer.ts:284 |
| `cycle` (`src/apidacs/analyzer.ts`) | `CONSUMED` | cycles.push | cycles.push@src/apidacs/analyzer.ts:270 | unassigned | cycles.push |
| `cycleLabel` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `tscBin` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | fs.existsSync, fs.existsSync | fs.existsSync@src/apidacs/analyzer.ts:1197, fs.existsSync@src/apidacs/analyzer.ts:1198 | unassigned | fs.existsSync |
| `cmd` (`src/apidacs/analyzer.ts`) | `CONSUMED` | safeSpawn | safeSpawn@src/apidacs/analyzer.ts:1199 | unassigned | safeSpawn |
| `args` (`src/apidacs/analyzer.ts`) | `CONSUMED` | safeSpawn | safeSpawn@src/apidacs/analyzer.ts:1199 | unassigned | safeSpawn |
| `res` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `output` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `tsLines` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `lineText` (`src/apidacs/analyzer.ts`) | `CONSUMED` | test | test@src/apidacs/analyzer.ts:356 | unassigned | test |
| `m` (`src/apidacs/analyzer.ts`) | `CONSUMED` | extractTypeAnnotation | extractTypeAnnotation@src/apidacs/analyzer.ts:724 | unassigned | extractTypeAnnotation |
| `rel` (`src/apidacs/analyzer.ts`) | `CONSUMED` | isIgnoredByPattern, stableId | isIgnoredByPattern@src/apidacs/analyzer.ts:201, stableId@src/apidacs/analyzer.ts:1219 | unassigned | isIgnoredByPattern |
| `ta` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `inner` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `rt` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `lines` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `line` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | String, String, String, String, String, String | String@src/apidacs/analyzer.ts:465, String@src/apidacs/analyzer.ts:538, String@src/apidacs/analyzer.ts:635 | unassigned | String |
| `defMatch` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fnName` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | test, stableId, fileExports.has, fileExports.has, localFunctions.set, stableId, stableId, stableId | test@src/apidacs/analyzer.ts:630, stableId@src/apidacs/analyzer.ts:635, fileExports.has@src/apidacs/analyzer.ts:641 | unassigned | test |
| `rawParams` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `clsMatch` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `assignMatch` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `varName` (`src/apidacs/analyzer.ts`) | `CONSUMED` | fileExports.has, stableId, inferIntendedConsumer, localVars.set, test, test, content.split, stableId, stableId | fileExports.has@src/apidacs/analyzer.ts:536, stableId@src/apidacs/analyzer.ts:538, inferIntendedConsumer@src/apidacs/analyzer.ts:556 | unassigned | fileExports.has |
| `occ` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `stage` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `v` (`src/apidacs/analyzer.ts`) | `CONSUMED` | variables.push, variables.push | variables.push@src/apidacs/analyzer.ts:1056, variables.push@src/apidacs/analyzer.ts:1404 | unassigned | variables.push |
| `originalEmitWarning` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `msg` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `positional` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `flags` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `i` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `arg` (`src/apidacs/cli.ts`) | `TRANSFORMED` | positional.push | positional.push@src/apidacs/cli.ts:58 | unassigned | positional.push |
| `eqIdx` (`src/apidacs/cli.ts`) | `TRANSFORMED` | arg.slice | arg.slice@src/apidacs/cli.ts:41 | unassigned | arg.slice |
| `key` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `next` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `asJson` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText | printJsonOrText@src/apidacs/cli.ts:141, printJsonOrText@src/apidacs/cli.ts:149, printJsonOrText@src/apidacs/cli.ts:163 | unassigned | printJsonOrText |
| `projectRoot` (`src/apidacs/cli.ts`) | `CONSUMED` | installGitHooks, startStandaloneServe, registry.ensureProject, engine.runFullScanAndLifecycle, generateAllMarkdownDocs, engine.runFullScanAndLifecycle, generateAllMarkdownDocs, engine.evaluateCompliance, engine.runFullScanAndLifecycle, generateAllMarkdownDocs, engine.runFullScanAndLifecycle, engine.verifyFinding, getGitStatus, engine.evaluateCompliance, validateDocumentationConsistency, generateAllMarkdownDocs, reg.ensureProject, engine.evaluateCompliance | installGitHooks@src/apidacs/cli.ts:162, startStandaloneServe@src/apidacs/cli.ts:173, registry.ensureProject@src/apidacs/cli.ts:178 | unassigned | installGitHooks |
| `cmd` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `sub` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `arg2` (`src/apidacs/cli.ts`) | `TRANSFORMED` | all, all, all, all, engine.setDisposition, engine.closeFinding, engine.reopenFinding, engine.investigateFinding, all, engine.createRemediationPlan, engine.approveRemediationPlan, get, engine.verifyFinding, includes, includes, engine.analyzeChangeImpact | all@src/apidacs/cli.ts:291, all@src/apidacs/cli.ts:292, all@src/apidacs/cli.ts:295 | unassigned | all |
| `plat` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `lines` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `port` (`src/apidacs/cli.ts`) | `CONSUMED` | startStandaloneServe, server.listen | startStandaloneServe@src/apidacs/cli.ts:173, server.listen@src/apidacs/cli.ts:563 | runtime-pipeline (src/apidacs/cli.ts) | startStandaloneServe |
| `registry` (`src/apidacs/cli.ts`) | `CONSUMED` | generateAllMarkdownDocs, generateAllMarkdownDocs, generateAllMarkdownDocs, validateDocumentationConsistency, generateAllMarkdownDocs | generateAllMarkdownDocs@src/apidacs/cli.ts:188, generateAllMarkdownDocs@src/apidacs/cli.ts:214, generateAllMarkdownDocs@src/apidacs/cli.ts:247 | unassigned | generateAllMarkdownDocs |
| `project` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `scanRes` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `dest` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `byState` (`src/apidacs/cli.ts`) | `CONSUMED` | Object.entries | Object.entries@src/apidacs/cli.ts:264 | ui-or-service-consumer (src/apidacs/cli.ts) | Object.entries |
| `summary` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText | printJsonOrText@src/apidacs/cli.ts:262 | unassigned | printJsonOrText |
| `inv` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `hist` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText | printJsonOrText@src/apidacs/cli.ts:305 | unassigned | printJsonOrText |
| `cls` (`src/apidacs/cli.ts`) | `CONSUMED` | engine.setDisposition | engine.setDisposition@src/apidacs/cli.ts:315 | unassigned | engine.setDisposition |
| `disp` (`src/apidacs/cli.ts`) | `CONSUMED` | engine.setDisposition | engine.setDisposition@src/apidacs/cli.ts:315 | unassigned | engine.setDisposition |
| `conf` (`src/apidacs/cli.ts`) | `CONSUMED` | engine.setDisposition | engine.setDisposition@src/apidacs/cli.ts:315 | unassigned | engine.setDisposition |
| `rat` (`src/apidacs/cli.ts`) | `CONSUMED` | engine.setDisposition | engine.setDisposition@src/apidacs/cli.ts:315 | unassigned | engine.setDisposition |
| `f` (`src/apidacs/cli.ts`) | `CONSUMED` | engine.analyzeChangeImpact | engine.analyzeChangeImpact@src/apidacs/cli.ts:482 | unassigned | engine.analyzeChangeImpact |
| `reason` (`src/apidacs/cli.ts`) | `CONSUMED` | engine.reopenFinding | engine.reopenFinding@src/apidacs/cli.ts:337 | unassigned | engine.reopenFinding |
| `r` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `ev` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, JSON.stringify | printJsonOrText@src/apidacs/cli.ts:373, JSON.stringify@src/apidacs/cli.ts:373 | unassigned | printJsonOrText |
| `apprId` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `plans` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, JSON.stringify | printJsonOrText@src/apidacs/cli.ts:402, JSON.stringify@src/apidacs/cli.ts:402 | unassigned | printJsonOrText |
| `plan` (`src/apidacs/cli.ts`) | `TRANSFORMED` | printJsonOrText, printJsonOrText, JSON.stringify | printJsonOrText@src/apidacs/cli.ts:385, printJsonOrText@src/apidacs/cli.ts:407, JSON.stringify@src/apidacs/cli.ts:407 | unassigned | printJsonOrText |
| `res` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText | printJsonOrText@src/apidacs/cli.ts:149, printJsonOrText@src/apidacs/cli.ts:163, printJsonOrText@src/apidacs/cli.ts:332 | unassigned | printJsonOrText |
| `rows` (`src/apidacs/cli.ts`) | `TRANSFORMED` | printJsonOrText | printJsonOrText@src/apidacs/cli.ts:449 | unassigned | printJsonOrText |
| `edges` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `cycles` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, JSON.stringify | printJsonOrText@src/apidacs/cli.ts:461, JSON.stringify@src/apidacs/cli.ts:462 | unassigned | printJsonOrText |
| `filtered` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText | printJsonOrText@src/apidacs/cli.ts:366, printJsonOrText@src/apidacs/cli.ts:423, printJsonOrText@src/apidacs/cli.ts:432 | unassigned | printJsonOrText |
| `imp` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, JSON.stringify, printJsonOrText, JSON.stringify | printJsonOrText@src/apidacs/cli.ts:323, JSON.stringify@src/apidacs/cli.ts:323, printJsonOrText@src/apidacs/cli.ts:478 | unassigned | printJsonOrText |
| `git` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `impacts` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, JSON.stringify | printJsonOrText@src/apidacs/cli.ts:483, JSON.stringify@src/apidacs/cli.ts:484 | unassigned | printJsonOrText |
| `tests` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, JSON.stringify | printJsonOrText@src/apidacs/cli.ts:491, JSON.stringify@src/apidacs/cli.ts:491 | unassigned | printJsonOrText |
| `list` (`src/apidacs/cli.ts`) | `TRANSFORMED` | printJsonOrText, printJsonOrText | printJsonOrText@src/apidacs/cli.ts:271, printJsonOrText@src/apidacs/cli.ts:497 | ui-or-service-consumer (src/apidacs/cli.ts) | printJsonOrText |
| `val` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, printJsonOrText | printJsonOrText@src/apidacs/cli.ts:235, printJsonOrText@src/apidacs/cli.ts:515 | unassigned | printJsonOrText |
| `docs` (`src/apidacs/cli.ts`) | `CONSUMED` | Object.keys, Object.keys | Object.keys@src/apidacs/cli.ts:523, Object.keys@src/apidacs/cli.ts:524 | unassigned | Object.keys |
| `server` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `reg` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `engine` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `proj` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `comp` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, JSON.stringify | printJsonOrText@src/apidacs/cli.ts:508, JSON.stringify@src/apidacs/cli.ts:551 | unassigned | printJsonOrText |
| `findings` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `MANDATORY_DOC_FILES` (`src/apidacs/docs.ts`) | `PROPAGATED` | none | none | unassigned | module-export |
| `project` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `lastScan` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `scanStamp` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `files` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `vars` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `fns` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `types` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `features` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `edges` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `findings` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `tests` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `exceptions` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `history` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `plans` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `openFindings` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `closedFindings` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `docs` (`src/apidacs/docs.ts`) | `PROPAGATED` | none | return@src/apidacs/docs.ts:299 | unassigned | return@src/apidacs/docs.ts:299 |
| `reads` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `logs` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `members` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `params` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `callers` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `callees` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `calls` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `dests` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `tempExpected` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `driftedFiles` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `missingFiles` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `filePath` (`src/apidacs/docs.ts`) | `CONSUMED` | fs.existsSync, fs.readFileSync | fs.existsSync@src/apidacs/docs.ts:313, fs.readFileSync@src/apidacs/docs.ts:317 | unassigned | fs.existsSync |
| `actual` (`src/apidacs/docs.ts`) | `CONSUMED` | hashNormalizedContent | hashNormalizedContent@src/apidacs/docs.ts:318 | unassigned | hashNormalizedContent |
| `docsDir` (`src/apidacs/docs.ts`) | `CONSUMED` | ensureDir, path.join, path.join, path.join, path.join | ensureDir@src/apidacs/docs.ts:35, path.join@src/apidacs/docs.ts:296, path.join@src/apidacs/docs.ts:312 | unassigned | ensureDir |
| `backup` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `name` (`src/apidacs/docs.ts`) | `CONSUMED` | path.join, path.join, missingFiles.push, driftedFiles.push, path.join, backup.set, path.join | path.join@src/apidacs/docs.ts:296, path.join@src/apidacs/docs.ts:312, missingFiles.push@src/apidacs/docs.ts:314 | unassigned | path.join |
| `generated` (`src/apidacs/docs.ts`) | `PROPAGATED` | none | return@src/apidacs/docs.ts:351 | runtime-pipeline (src/apidacs/docs.ts) | return@src/apidacs/docs.ts:351 |
| `p` (`src/apidacs/docs.ts`) | `CONSUMED` | fs.existsSync, fs.readFileSync, fs.existsSync, fs.unlinkSync, fs.writeFileSync | fs.existsSync@src/apidacs/docs.ts:339, fs.readFileSync@src/apidacs/docs.ts:339, fs.existsSync@src/apidacs/docs.ts:346 | unassigned | fs.existsSync |
| `GEMINI_CHAT_MODELS` (`src/apidacs/gemini-chat.ts`) | `PROPAGATED` | none | none | runtime-pipeline (src/apidacs/gemini-chat.ts) | module-export |
| `GEMINI_ROLE_PRESETS` (`src/apidacs/gemini-chat.ts`) | `PROPAGATED` | none | none | unassigned | module-export |
| `ALLOWED_MODELS` (`src/apidacs/gemini-chat.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/gemini-chat.ts) | none |
| `ROLE_MAP` (`src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `apiKey` (`src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `preset` (`src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `raw` (`src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `ai` (`src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `systemInstruction` (`src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `sanitizedHistory` (`src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `chat` (`src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `stream` (`src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `chunk` (`src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `c` (`src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `revCheck` (`src/apidacs/git.ts`) | `READ` | none | none | unassigned | none |
| `branchRes` (`src/apidacs/git.ts`) | `READ` | none | none | unassigned | none |
| `shaRes` (`src/apidacs/git.ts`) | `READ` | none | none | unassigned | none |
| `statusRes` (`src/apidacs/git.ts`) | `READ` | none | none | unassigned | none |
| `changedFiles` (`src/apidacs/git.ts`) | `READ` | none | none | unassigned | none |
| `absRoot` (`src/apidacs/git.ts`) | `CONSUMED` | safeSpawn, safeSpawn, safeSpawn, safeSpawn, path.join | safeSpawn@src/apidacs/git.ts:15, safeSpawn@src/apidacs/git.ts:26, safeSpawn@src/apidacs/git.ts:27 | unassigned | safeSpawn |
| `gitDir` (`src/apidacs/git.ts`) | `CONSUMED` | fs.existsSync, path.join | fs.existsSync@src/apidacs/git.ts:50, path.join@src/apidacs/git.ts:53 | unassigned | fs.existsSync |
| `hooksDir` (`src/apidacs/git.ts`) | `CONSUMED` | ensureDir, path.join, path.join | ensureDir@src/apidacs/git.ts:54, path.join@src/apidacs/git.ts:56, path.join@src/apidacs/git.ts:57 | unassigned | ensureDir |
| `preCommitPath` (`src/apidacs/git.ts`) | `CONSUMED` | fs.writeFileSync | fs.writeFileSync@src/apidacs/git.ts:90 | unassigned | fs.writeFileSync |
| `prePushPath` (`src/apidacs/git.ts`) | `CONSUMED` | fs.writeFileSync | fs.writeFileSync@src/apidacs/git.ts:91 | unassigned | fs.writeFileSync |
| `hookRunner` (`src/apidacs/git.ts`) | `READ` | none | none | unassigned | none |
| `preCommitContent` (`src/apidacs/git.ts`) | `CONSUMED` | fs.writeFileSync | fs.writeFileSync@src/apidacs/git.ts:90 | unassigned | fs.writeFileSync |
| `prePushContent` (`src/apidacs/git.ts`) | `CONSUMED` | fs.writeFileSync | fs.writeFileSync@src/apidacs/git.ts:91 | unassigned | fs.writeFileSync |
| `git` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `scanMode` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | stableId, run | stableId@src/apidacs/lifecycle.ts:56, run@src/apidacs/lifecycle.ts:98 | runtime-pipeline (src/apidacs/lifecycle.ts) | stableId |
| `actor` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, evaluateEvidenceFreshness, registry.recordAuditEvent, investigateFinding, registry.transitionFindingState, registry.transitionFindingState, run, registry.transitionFindingState, run, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, run, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState | registry.transitionFindingState@src/apidacs/lifecycle.ts:166, registry.transitionFindingState@src/apidacs/lifecycle.ts:174, registry.transitionFindingState@src/apidacs/lifecycle.ts:213 | unassigned | registry.transitionFindingState |
| `scanId` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run, run, insertObservation, run, insertObservation, registry.recordAuditEvent, stableId, run | run@src/apidacs/lifecycle.ts:96, run@src/apidacs/lifecycle.ts:143, insertObservation@src/apidacs/lifecycle.ts:162 | unassigned | run |
| `analysis` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | evaluateEvidenceFreshness | evaluateEvidenceFreshness@src/apidacs/lifecycle.ts:249 | unassigned | evaluateEvidenceFreshness |
| `isInitialBaseline` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `newFindingsCount` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `reconciledFindingsCount` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `reopenedFindingsCount` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `staleMarkedCount` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `notObservedCount` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `queuedForInvestigation` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `observedFindingIds` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `diag` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | reconcileDiagnostic, insertObservation, insertObservation | reconcileDiagnostic@src/apidacs/lifecycle.ts:112, insertObservation@src/apidacs/lifecycle.ts:162, insertObservation@src/apidacs/lifecycle.ts:204 | unassigned | reconcileDiagnostic |
| `existing` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `findingId` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run, stableId, run, insertObservation, registry.transitionFindingState, registry.transitionFindingState, observedFindingIds.add, queuedForInvestigation.push, stableId, run, get, registry.transitionFindingState, get, stableId, run, run, run, run, run, run, run, registry.transitionFindingState, get, stableId, run, stableId, run, run, registry.transitionFindingState, registry.transitionFindingState, get, get, get, stableId, registry.transitionFindingState, get, registry.transitionFindingState, registry.transitionFindingState, get, registry.transitionFindingState, get, stableId, stableId, run, run, get, registry.transitionFindingState, get, get, get, get, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, get, stableId, run, registry.transitionFindingState, run, registry.transitionFindingState, registry.transitionFindingState | run@src/apidacs/lifecycle.ts:124, stableId@src/apidacs/lifecycle.ts:153, run@src/apidacs/lifecycle.ts:154 | unassigned | run |
| `allOpenRows` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `investigatedCount` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `byFp` (`src/apidacs/lifecycle.ts`) | `PROPAGATED` | none | return@src/apidacs/lifecycle.ts:290 | unassigned | return@src/apidacs/lifecycle.ts:290 |
| `byStruct` (`src/apidacs/lifecycle.ts`) | `PROPAGATED` | none | return@src/apidacs/lifecycle.ts:295 | unassigned | return@src/apidacs/lifecycle.ts:295 |
| `obsId` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run | run@src/apidacs/lifecycle.ts:307 | unassigned | run |
| `fileHashByPath` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `deps` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `staleSet` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `d` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `latestHash` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `fid` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | investigateFinding, run, get, registry.transitionFindingState | investigateFinding@src/apidacs/lifecycle.ts:263, run@src/apidacs/lifecycle.ts:355, get@src/apidacs/lifecycle.ts:358 | unassigned | investigateFinding |
| `row` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `currentState` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/lifecycle.ts) | none |
| `projectId` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | get, get, all, get, get, get, all, all, all, all, all, all | get@src/apidacs/lifecycle.ts:289, get@src/apidacs/lifecycle.ts:294, all@src/apidacs/lifecycle.ts:337 | unassigned | get |
| `ruleId` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `prevCount` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `cycleNumber` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | String, run | String@src/apidacs/lifecycle.ts:412, run@src/apidacs/lifecycle.ts:545 | unassigned | String |
| `invId` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run, stableId, run, stableId, run, stableId, run, stableId, stableId | run@src/apidacs/lifecycle.ts:543, stableId@src/apidacs/lifecycle.ts:562, run@src/apidacs/lifecycle.ts:573 | unassigned | run |
| `fileRow` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `varRow` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `fnRow` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `relatedEdges` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `directRefs` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | JSON.stringify | JSON.stringify@src/apidacs/lifecycle.ts:551 | unassigned | JSON.stringify |
| `indirectRefs` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | JSON.stringify | JSON.stringify@src/apidacs/lifecycle.ts:552 | unassigned | JSON.stringify |
| `reads` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `assigns` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `logs` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `calls` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `callers` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `callees` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `edge` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `confidence` (`src/apidacs/lifecycle.ts`) | `TRANSFORMED` | run, run, run, run, run | run@src/apidacs/lifecycle.ts:582, run@src/apidacs/lifecycle.ts:617, run@src/apidacs/lifecycle.ts:632 | unassigned | run |
| `impactCategory` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run, run | run@src/apidacs/lifecycle.ts:605, run@src/apidacs/lifecycle.ts:632 | unassigned | run |
| `rationale` (`src/apidacs/lifecycle.ts`) | `TRANSFORMED` | run, run, run, run, registry.transitionFindingState, run, run, registry.transitionFindingState, registry.transitionFindingState | run@src/apidacs/lifecycle.ts:557, run@src/apidacs/lifecycle.ts:608, run@src/apidacs/lifecycle.ts:617 | unassigned | run |
| `actualBehavior` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run | run@src/apidacs/lifecycle.ts:556 | unassigned | run |
| `isExported` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/lifecycle.ts) | none |
| `dataLifecycleSummary` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run | run@src/apidacs/lifecycle.ts:553 | ui-or-service-consumer (src/apidacs/lifecycle.ts) | run |
| `evId1` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run | run@src/apidacs/lifecycle.ts:571 | unassigned | run |
| `revCount` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `planId` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | get, stableId, run, run | get@src/apidacs/lifecycle.ts:809, stableId@src/apidacs/lifecycle.ts:814, run@src/apidacs/lifecycle.ts:825 | unassigned | get |
| `filePath` (`src/apidacs/lifecycle.ts`) | `TRANSFORMED` | get, get, get, all, run, stableId, run | get@src/apidacs/lifecycle.ts:417, get@src/apidacs/lifecycle.ts:422, get@src/apidacs/lifecycle.ts:428 | unassigned | get |
| `symbol` (`src/apidacs/lifecycle.ts`) | `TRANSFORMED` | get, get, run | get@src/apidacs/lifecycle.ts:422, get@src/apidacs/lifecycle.ts:428, run@src/apidacs/lifecycle.ts:592 | unassigned | get |
| `testsList` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/lifecycle.ts) | none |
| `state` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/lifecycle.ts) | none |
| `plan` (`src/apidacs/lifecycle.ts`) | `PROPAGATED` | none | return@src/apidacs/lifecycle.ts:805 | unassigned | return@src/apidacs/lifecycle.ts:805 |
| `approvalId` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run | run@src/apidacs/lifecycle.ts:824, return@src/apidacs/lifecycle.ts:846 | unassigned | run |
| `current` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `scanRes` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `refreshed` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `notObservedNow` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `isNoChangeDisposition` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `staticPassed` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `reopenedCount` (`src/apidacs/lifecycle.ts`) | `TRANSFORMED` | run | run@src/apidacs/lifecycle.ts:964 | unassigned | run |
| `regressionPassed` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `overallPassed` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `runId` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | stableId, run, stableId, run, run | stableId@src/apidacs/lifecycle.ts:918, run@src/apidacs/lifecycle.ts:927, stableId@src/apidacs/lifecycle.ts:941 | unassigned | stableId |
| `regId` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run | run@src/apidacs/lifecycle.ts:960 | unassigned | run |
| `cur` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `f` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `disposition` (`src/apidacs/lifecycle.ts`) | `TRANSFORMED` | run, run, run, run, includes, run | run@src/apidacs/lifecycle.ts:624, run@src/apidacs/lifecycle.ts:632, run@src/apidacs/lifecycle.ts:680 | unassigned | run |
| `classification` (`src/apidacs/lifecycle.ts`) | `TRANSFORMED` | run, run, run, run, run | run@src/apidacs/lifecycle.ts:617, run@src/apidacs/lifecycle.ts:632, run@src/apidacs/lifecycle.ts:673 | unassigned | run |
| `inv` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `isNoChange` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `ver` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `reg` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `appr` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `curState` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/lifecycle.ts) | none |
| `refreshedState` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/lifecycle.ts) | none |
| `closureId` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run | run@src/apidacs/lifecycle.ts:1113 | unassigned | run |
| `finalRationale` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run, registry.transitionFindingState | run@src/apidacs/lifecycle.ts:1118, registry.transitionFindingState@src/apidacs/lifecycle.ts:1135 | unassigned | run |
| `immutableHash` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run | run@src/apidacs/lifecycle.ts:1127 | unassigned | run |
| `upstream` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `downstream` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `features` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `tests` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `hasUnknown` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `totalRefs` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `severity` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `project` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `mode` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/lifecycle.ts) | none |
| `consistency` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `now` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | stableId, run, run, run, run, run, insertObservation, run, insertObservation, stableId, run, run, run, run, run, run, stableId, run, stableId, run, stableId, stableId, run, stableId, run, run, run, run, stableId, run | stableId@src/apidacs/lifecycle.ts:56, run@src/apidacs/lifecycle.ts:101, run@src/apidacs/lifecycle.ts:102 | unassigned | stableId |
| `totalFiles` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `totalVariables` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `totalFunctions` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `totalTypes` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `totalFeatures` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `totalEdges` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `openFindings` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `newRegressions` (`src/apidacs/lifecycle.ts`) | `TRANSFORMED` | run | run@src/apidacs/lifecycle.ts:963 | unassigned | run |
| `staleFindings` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `cyclesDetected` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `blockingFindings` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `unresolvedCount` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `blockingReasons` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `warnings` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `reviewRequiredReasons` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `incompleteReasons` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `decision` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `exitCode` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `rows` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `sumsPath` (`src/apidacs/packager.ts`) | `CONSUMED` | fs.existsSync, fs.readFileSync | fs.existsSync@src/apidacs/packager.ts:64, fs.readFileSync@src/apidacs/packager.ts:65 | unassigned | fs.existsSync |
| `map` (`src/apidacs/packager.ts`) | `PROPAGATED` | none | return@src/apidacs/packager.ts:64, return@src/apidacs/packager.ts:72 | unassigned | return@src/apidacs/packager.ts:64 |
| `lines` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `line` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `match` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `cfg` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `cliBundlePath` (`src/apidacs/packager.ts`) | `CONSUMED` | fs.existsSync, fs.statSync | fs.existsSync@src/apidacs/packager.ts:79, fs.statSync@src/apidacs/packager.ts:80 | unassigned | fs.existsSync |
| `cliExists` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `cliSize` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `seaName` (`src/apidacs/packager.ts`) | `CONSUMED` | path.join | path.join@src/apidacs/packager.ts:88 | unassigned | path.join |
| `nativeSeaBinaryPath` (`src/apidacs/packager.ts`) | `CONSUMED` | fs.existsSync, fs.statSync | fs.existsSync@src/apidacs/packager.ts:89, fs.statSync@src/apidacs/packager.ts:90 | unassigned | fs.existsSync |
| `seaExists` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `seaSize` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `universalZipPath` (`src/apidacs/packager.ts`) | `CONSUMED` | fs.existsSync, fs.statSync | fs.existsSync@src/apidacs/packager.ts:93, fs.statSync@src/apidacs/packager.ts:94 | unassigned | fs.existsSync |
| `universalZipExists` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `universalZipSizeBytes` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `installerDir` (`src/apidacs/packager.ts`) | `CONSUMED` | fs.existsSync, fs.readdirSync, path.join | fs.existsSync@src/apidacs/packager.ts:99, fs.readdirSync@src/apidacs/packager.ts:101, path.join@src/apidacs/packager.ts:107 | unassigned | fs.existsSync |
| `debPackageName` (`src/apidacs/packager.ts`) | `TRANSFORMED` | Boolean | Boolean@src/apidacs/packager.ts:151 | unassigned | Boolean |
| `debPackageSizeBytes` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `debFiles` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `iconsDir` (`src/apidacs/packager.ts`) | `CONSUMED` | path.join, path.join, path.join | path.join@src/apidacs/packager.ts:113, path.join@src/apidacs/packager.ts:114, path.join@src/apidacs/packager.ts:115 | unassigned | path.join |
| `iconsPresent` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `releaseDir` (`src/apidacs/packager.ts`) | `CONSUMED` | path.join, fs.existsSync, readSha256Sums, fs.readdirSync, path.join, path.join, path.join | path.join@src/apidacs/packager.ts:62, fs.existsSync@src/apidacs/packager.ts:119, readSha256Sums@src/apidacs/packager.ts:120 | unassigned | path.join |
| `releaseDirExists` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `shaMap` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `releaseArtifacts` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `filename` (`src/apidacs/packager.ts`) | `TRANSFORMED` | path.join, detectArtifactPlatform | path.join@src/apidacs/packager.ts:125, detectArtifactPlatform@src/apidacs/packager.ts:134 | unassigned | path.join |
| `stat` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `digest` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `outDir` (`src/apidacs/packager.ts`) | `CONSUMED` | ensureDir, path.join | ensureDir@src/apidacs/packager.ts:196, path.join@src/apidacs/packager.ts:197 | unassigned | ensureDir |
| `outFile` (`src/apidacs/packager.ts`) | `CONSUMED` | fs.existsSync, fs.statSync | fs.existsSync@src/apidacs/packager.ts:209, fs.statSync@src/apidacs/packager.ts:209 | unassigned | fs.existsSync |
| `sizeBytes` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `scriptPath` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `res` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `absRoot` (`src/apidacs/packager.ts`) | `CONSUMED` | loadReleaseConfig, path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join, safeSpawn, path.join, safeSpawn, path.join, safeSpawn, path.join, buildCliBundleSync, path.join | loadReleaseConfig@src/apidacs/packager.ts:77, path.join@src/apidacs/packager.ts:78, path.join@src/apidacs/packager.ts:88 | unassigned | loadReleaseConfig |
| `cliPath` (`src/apidacs/packager.ts`) | `CONSUMED` | fs.existsSync, fs.readFileSync | fs.existsSync@src/apidacs/packager.ts:236, fs.readFileSync@src/apidacs/packager.ts:244 | unassigned | fs.existsSync |
| `built` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `zip` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `filesToInclude` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `rel` (`src/apidacs/packager.ts`) | `CONSUMED` | path.join, zip.file | path.join@src/apidacs/packager.ts:276, zip.file@src/apidacs/packager.ts:282 | unassigned | path.join |
| `full` (`src/apidacs/packager.ts`) | `CONSUMED` | fs.statSync, fs.readFileSync, fs.existsSync, fs.readFileSync | fs.statSync@src/apidacs/packager.ts:126, fs.readFileSync@src/apidacs/packager.ts:130, fs.existsSync@src/apidacs/packager.ts:277 | unassigned | fs.statSync |
| `isExec` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `platform` (`src/apidacs/platform.ts`) | `READ` | none | none | unassigned | none |
| `absRoot` (`src/apidacs/platform.ts`) | `CONSUMED` | path.relative | path.relative@src/apidacs/platform.ts:39 | unassigned | path.relative |
| `absTarget` (`src/apidacs/platform.ts`) | `CONSUMED` | path.relative | path.relative@src/apidacs/platform.ts:39 | unassigned | path.relative |
| `rel` (`src/apidacs/platform.ts`) | `READ` | none | none | unassigned | none |
| `absBase` (`src/apidacs/platform.ts`) | `TRANSFORMED` | path.resolve | path.resolve@src/apidacs/platform.ts:48 | unassigned | path.resolve |
| `resolved` (`src/apidacs/platform.ts`) | `TRANSFORMED` | none | return@src/apidacs/platform.ts:52 | unassigned | return@src/apidacs/platform.ts:52 |
| `normalized` (`src/apidacs/platform.ts`) | `CONSUMED` | update | update@src/apidacs/platform.ts:61 | unassigned | update |
| `digest` (`src/apidacs/platform.ts`) | `READ` | none | none | unassigned | none |
| `result` (`src/apidacs/platform.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/platform.ts) | none |
| `SCHEMA_VERSION` (`src/apidacs/registry.ts`) | `CONSUMED` | get, run | get@src/apidacs/registry.ts:540, run@src/apidacs/registry.ts:544 | unassigned | get |
| `resolvedRoot` (`src/apidacs/registry.ts`) | `CONSUMED` | path.join | path.join@src/apidacs/registry.ts:31 | unassigned | path.join |
| `apidacsDir` (`src/apidacs/registry.ts`) | `CONSUMED` | ensureDir, path.join | ensureDir@src/apidacs/registry.ts:32, path.join@src/apidacs/registry.ts:33 | unassigned | ensureDir |
| `result` (`src/apidacs/registry.ts`) | `PROPAGATED` | none | return@src/apidacs/registry.ts:50 | ui-or-service-consumer (src/apidacs/registry.ts) | return@src/apidacs/registry.ts:50 |
| `dir` (`src/apidacs/registry.ts`) | `CONSUMED` | path.join | path.join@src/apidacs/registry.ts:63 | unassigned | path.join |
| `backupDir` (`src/apidacs/registry.ts`) | `CONSUMED` | ensureDir, path.join | ensureDir@src/apidacs/registry.ts:64, path.join@src/apidacs/registry.ts:68 | unassigned | ensureDir |
| `stamp` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `target` (`src/apidacs/registry.ts`) | `CONSUMED` | fs.copyFileSync | fs.copyFileSync@src/apidacs/registry.ts:70, return@src/apidacs/registry.ts:71 | unassigned | fs.copyFileSync |
| `existing` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `absRoot` (`src/apidacs/registry.ts`) | `CONSUMED` | path.basename, run | path.basename@src/apidacs/registry.ts:563, run@src/apidacs/registry.ts:568 | unassigned | path.basename |
| `projName` (`src/apidacs/registry.ts`) | `CONSUMED` | run | run@src/apidacs/registry.ts:568 | unassigned | run |
| `id` (`src/apidacs/registry.ts`) | `CONSUMED` | get, run, run | get@src/apidacs/registry.ts:552, run@src/apidacs/registry.ts:568, run@src/apidacs/registry.ts:599 | unassigned | get |
| `row` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `current` (`src/apidacs/registry.ts`) | `TRANSFORMED` | stableId, run | stableId@src/apidacs/registry.ts:626, run@src/apidacs/registry.ts:633 | unassigned | stableId |
| `allowed` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `now` (`src/apidacs/registry.ts`) | `CONSUMED` | run, run, run, stableId, run | run@src/apidacs/registry.ts:568, run@src/apidacs/registry.ts:568, run@src/apidacs/registry.ts:582 | unassigned | run |
| `histId` (`src/apidacs/registry.ts`) | `CONSUMED` | run | run@src/apidacs/registry.ts:633 | unassigned | run |
| `insertFile` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `f` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `insertVar` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `v` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `insertFn` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `fn` (`src/apidacs/registry.ts`) | `CONSUMED` | fn | fn@src/apidacs/registry.ts:48 | unassigned | fn |
| `insertType` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `t` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `insertFeat` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `feat` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `insertEdge` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `e` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `insertTest` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `tst` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `issues` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `fkErrors` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `dupIds` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `closedWithoutRecord` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `missingFiles` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `VALID_SIGNING_PROFILES` (`src/apidacs/release-config.ts`) | `READ` | none | none | unassigned | none |
| `DEFAULT_RELEASE_CONFIG` (`src/apidacs/release-config.ts`) | `CONSUMED` | validateAndNormalizeReleaseConfig | validateAndNormalizeReleaseConfig@src/apidacs/release-config.ts:109 | runtime-pipeline (src/apidacs/release-config.ts) | validateAndNormalizeReleaseConfig |
| `cleaned` (`src/apidacs/release-config.ts`) | `READ` | none | none | unassigned | none |
| `versionRaw` (`src/apidacs/release-config.ts`) | `CONSUMED` | test | test@src/apidacs/release-config.ts:57 | unassigned | test |
| `maintainerName` (`src/apidacs/release-config.ts`) | `READ` | none | none | unassigned | none |
| `maintainerEmail` (`src/apidacs/release-config.ts`) | `CONSUMED` | test | test@src/apidacs/release-config.ts:63 | unassigned | test |
| `bundleId` (`src/apidacs/release-config.ts`) | `CONSUMED` | test | test@src/apidacs/release-config.ts:68 | unassigned | test |
| `repository` (`src/apidacs/release-config.ts`) | `TRANSFORMED` | test | test@src/apidacs/release-config.ts:78 | unassigned | test |
| `defaultOperator` (`src/apidacs/release-config.ts`) | `READ` | none | none | unassigned | none |
| `defaultApprover` (`src/apidacs/release-config.ts`) | `READ` | none | none | unassigned | none |
| `signingProfile` (`src/apidacs/release-config.ts`) | `READ` | none | none | unassigned | none |
| `parsed` (`src/apidacs/release-config.ts`) | `CONSUMED` | validateAndNormalizeReleaseConfig | validateAndNormalizeReleaseConfig@src/apidacs/release-config.ts:109 | unassigned | validateAndNormalizeReleaseConfig |
| `current` (`src/apidacs/release-config.ts`) | `CONSUMED` | validateAndNormalizeReleaseConfig | validateAndNormalizeReleaseConfig@src/apidacs/release-config.ts:120 | unassigned | validateAndNormalizeReleaseConfig |
| `normalized` (`src/apidacs/release-config.ts`) | `CONSUMED` | JSON.stringify | JSON.stringify@src/apidacs/release-config.ts:123, return@src/apidacs/release-config.ts:124 | unassigned | JSON.stringify |
| `filePath` (`src/apidacs/release-config.ts`) | `CONSUMED` | fs.existsSync, fs.readFileSync, path.dirname, fs.writeFileSync | fs.existsSync@src/apidacs/release-config.ts:104, fs.readFileSync@src/apidacs/release-config.ts:108, path.dirname@src/apidacs/release-config.ts:122 | unassigned | fs.existsSync |
| `dir` (`src/apidacs/selftest.ts`) | `CONSUMED` | path.join, fn, fs.rmSync, engine.runFullScanAndLifecycle, reg.ensureProject, path.join, engine.runFullScanAndLifecycle, reg.ensureProject, engine.runFullScanAndLifecycle, reg.ensureProject, engine.runFullScanAndLifecycle, reg.ensureProject, engine.runFullScanAndLifecycle, engine.runFullScanAndLifecycle, engine.runFullScanAndLifecycle, reg.ensureProject, engine.runFullScanAndLifecycle, reg.ensureProject, engine.runFullScanAndLifecycle, reg.ensureProject, engine.runFullScanAndLifecycle, path.join, engine.runFullScanAndLifecycle, engine.runFullScanAndLifecycle, path.join, engine.verifyFinding, path.join, engine.runFullScanAndLifecycle, engine.runFullScanAndLifecycle, path.join, engine.runFullScanAndLifecycle, path.join, engine.runFullScanAndLifecycle, engine.runFullScanAndLifecycle, generateAllMarkdownDocs, validateDocumentationConsistency, getDocsDir, validateDocumentationConsistency, engine.runFullScanAndLifecycle, path.join, engine.runFullScanAndLifecycle, engine.evaluateCompliance, engine.evaluateCompliance, engine.runFullScanAndLifecycle | path.join@src/apidacs/selftest.ts:32, fn@src/apidacs/selftest.ts:36, fs.rmSync@src/apidacs/selftest.ts:38 | unassigned | path.join |
| `target` (`src/apidacs/selftest.ts`) | `CONSUMED` | path.dirname, fs.writeFileSync | path.dirname@src/apidacs/selftest.ts:33, fs.writeFileSync@src/apidacs/selftest.ts:34 | unassigned | path.dirname |
| `results` (`src/apidacs/selftest.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/selftest.ts) | none |
| `start` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `details` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `sourceAfter` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `found` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `res` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `broken` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `skipF` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `emptyAssertF` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `findings` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `dynF` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `first` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `firstFindings` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `second` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `secondFindings` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `blockedWithoutApproval` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `plan` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `ver` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `closure` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `reopened` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `fid` (`src/apidacs/selftest.ts`) | `TRANSFORMED` | engine.closeFinding, engine.createRemediationPlan, engine.verifyFinding, engine.closeFinding | engine.closeFinding@src/apidacs/selftest.ts:339, engine.createRemediationPlan@src/apidacs/selftest.ts:346, engine.verifyFinding@src/apidacs/selftest.ts:353 | unassigned | engine.closeFinding |
| `s2` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `s3` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `after` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `check1` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `check2` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `strictEval` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `auditEval` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `msg` (`src/apidacs/selftest.ts`) | `PROPAGATED` | none | return@src/apidacs/selftest.ts:89, return@src/apidacs/selftest.ts:115, return@src/apidacs/selftest.ts:139 | unassigned | return@src/apidacs/selftest.ts:89 |
| `reg` (`src/apidacs/selftest.ts`) | `CONSUMED` | generateAllMarkdownDocs, validateDocumentationConsistency, validateDocumentationConsistency | generateAllMarkdownDocs@src/apidacs/selftest.ts:423, validateDocumentationConsistency@src/apidacs/selftest.ts:424, validateDocumentationConsistency@src/apidacs/selftest.ts:429 | unassigned | generateAllMarkdownDocs |
| `engine` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `s1` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `beforeCount` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `rolledBack` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `afterCount` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `passed` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `VALID_STATE_TRANSITIONS` (`src/apidacs/types.ts`) | `PROPAGATED` | none | none | ui-or-service-consumer (src/apidacs/types.ts) | module-export |
| `res` (`src/components/AcceptanceView.tsx`) | `READ` | none | none | unassigned | none |
| `data` (`src/components/AcceptanceView.tsx`) | `CONSUMED` | setSuite | setSuite@src/components/AcceptanceView.tsx:14 | ui-or-service-consumer (src/components/AcceptanceView.tsx) | setSuite |
| `res` (`src/components/ArchitectureView.tsx`) | `READ` | none | none | unassigned | none |
| `data` (`src/components/ArchitectureView.tsx`) | `READ` | none | none | ui-or-service-consumer (src/components/ArchitectureView.tsx) | none |
| `q` (`src/components/ArchitectureView.tsx`) | `CONSUMED` | includes, includes, includes, includes, includes, includes, includes, includes, includes | includes@src/components/ArchitectureView.tsx:150, includes@src/components/ArchitectureView.tsx:150, includes@src/components/ArchitectureView.tsx:193 | unassigned | includes |
| `STARTER_PROMPTS` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `threadEndRef` (`src/components/ChatView.tsx`) | `PROPAGATED` | none | jsx@src/components/ChatView.tsx:327 | unassigned | jsx@src/components/ChatView.tsx:327 |
| `activeRole` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `activeModel` (`src/components/ChatView.tsx`) | `READ` | none | none | runtime-pipeline (src/components/ChatView.tsx) | none |
| `trimmed` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `userTurn` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `assistantId` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `placeholderTurn` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `historyForApi` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `response` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `errPayload` (`src/components/ChatView.tsx`) | `READ` | none | none | ui-or-service-consumer (src/components/ChatView.tsx) | none |
| `reader` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `decoder` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `buffer` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `events` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `evt` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `line` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `payloadStr` (`src/components/ChatView.tsx`) | `CONSUMED` | JSON.parse | JSON.parse@src/components/ChatView.tsx:122 | ui-or-service-consumer (src/components/ChatView.tsx) | JSON.parse |
| `parsed` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `msg` (`src/components/ChatView.tsx`) | `CONSUMED` | setErrorMsg | setErrorMsg@src/components/ChatView.tsx:135 | unassigned | setErrorMsg |
| `nextRole` (`src/components/ChatView.tsx`) | `TRANSFORMED` | setSelectedRoleId | setSelectedRoleId@src/components/ChatView.tsx:197 | unassigned | setSelectedRoleId |
| `roleMeta` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `res` (`src/components/DocsView.tsx`) | `READ` | none | none | unassigned | none |
| `data` (`src/components/DocsView.tsx`) | `READ` | none | none | ui-or-service-consumer (src/components/DocsView.tsx) | none |
| `CLI_REFERENCE` (`src/components/ExecutablesView.tsx`) | `READ` | none | none | unassigned | none |
| `res` (`src/components/ExecutablesView.tsx`) | `READ` | none | none | unassigned | none |
| `data` (`src/components/ExecutablesView.tsx`) | `READ` | none | none | ui-or-service-consumer (src/components/ExecutablesView.tsx) | none |
| `filtered` (`src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `q` (`src/components/FindingsView.tsx`) | `CONSUMED` | includes, includes, includes, includes | includes@src/components/FindingsView.tsx:43, includes@src/components/FindingsView.tsx:44, includes@src/components/FindingsView.tsx:45 | unassigned | includes |
| `res` (`src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `data` (`src/components/FindingsView.tsx`) | `CONSUMED` | setDetail | setDetail@src/components/FindingsView.tsx:65 | ui-or-service-consumer (src/components/FindingsView.tsx) | setDetail |
| `isSelected` (`src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `tone` (`src/components/OverviewView.tsx`) | `READ` | none | none | unassigned | none |
| `metrics` (`src/components/OverviewView.tsx`) | `READ` | none | none | unassigned | none |
| `distDir` (`vite.config.ts`) | `CONSUMED` | path.resolve, fs.existsSync | path.resolve@vite.config.ts:24, fs.existsSync@vite.config.ts:25 | unassigned | path.resolve |
| `srcAssets` (`vite.config.ts`) | `CONSUMED` | fs.existsSync, fs.cpSync | fs.existsSync@vite.config.ts:25, fs.cpSync@vite.config.ts:26 | unassigned | fs.existsSync |
| `distAssets` (`vite.config.ts`) | `CONSUMED` | fs.cpSync | fs.cpSync@vite.config.ts:26 | unassigned | fs.cpSync |
