# End-to-End Data Flow Map

## Variable Propagation Chains

| Variable | Stage | Passed To Calls | Destinations | Intended Consumer | Actual Consumer |
|---|---|---|---|---|---|
| `__dirname` (`APIDACS/scripts/build-cli.mjs`) | `CONSUMED` | path.resolve | path.resolve@APIDACS/scripts/build-cli.mjs:7 | unassigned | path.resolve |
| `rootDir` (`APIDACS/scripts/build-cli.mjs`) | `CONSUMED` | path.join, path.join | path.join@APIDACS/scripts/build-cli.mjs:8, path.join@APIDACS/scripts/build-cli.mjs:14 | unassigned | path.join |
| `outDir` (`APIDACS/scripts/build-cli.mjs`) | `CONSUMED` | fs.mkdirSync, path.join | fs.mkdirSync@APIDACS/scripts/build-cli.mjs:9, path.join@APIDACS/scripts/build-cli.mjs:11 | unassigned | fs.mkdirSync |
| `outfile` (`APIDACS/scripts/build-cli.mjs`) | `CONSUMED` | fs.chmodSync | fs.chmodSync@APIDACS/scripts/build-cli.mjs:27 | unassigned | fs.chmodSync |
| `__dirname` (`APIDACS/scripts/build-installers.mjs`) | `CONSUMED` | path.resolve | path.resolve@APIDACS/scripts/build-installers.mjs:8 | unassigned | path.resolve |
| `rootDir` (`APIDACS/scripts/build-installers.mjs`) | `CONSUMED` | path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join | path.join@APIDACS/scripts/build-installers.mjs:9, path.join@APIDACS/scripts/build-installers.mjs:12, path.join@APIDACS/scripts/build-installers.mjs:14 | unassigned | path.join |
| `outDir` (`APIDACS/scripts/build-installers.mjs`) | `CONSUMED` | fs.mkdirSync, path.join | fs.mkdirSync@APIDACS/scripts/build-installers.mjs:10, path.join@APIDACS/scripts/build-installers.mjs:123 | unassigned | fs.mkdirSync |
| `cliBundle` (`APIDACS/scripts/build-installers.mjs`) | `CONSUMED` | fs.existsSync | fs.existsSync@APIDACS/scripts/build-installers.mjs:13 | unassigned | fs.existsSync |
| `hasDpkg` (`APIDACS/scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `hasPkgbuild` (`APIDACS/scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `res` (`APIDACS/scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `hasIscc` (`APIDACS/scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `zip` (`APIDACS/scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `rootPrefix` (`APIDACS/scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `includePaths` (`APIDACS/scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `optionalIcon` (`APIDACS/scripts/build-installers.mjs`) | `CONSUMED` | path.join, includePaths.push | path.join@APIDACS/scripts/build-installers.mjs:79, includePaths.push@APIDACS/scripts/build-installers.mjs:80 | runtime-pipeline (APIDACS/scripts/build-installers.mjs) | path.join |
| `rel` (`APIDACS/scripts/build-installers.mjs`) | `CONSUMED` | path.join | path.join@APIDACS/scripts/build-installers.mjs:85 | unassigned | path.join |
| `full` (`APIDACS/scripts/build-installers.mjs`) | `CONSUMED` | fs.existsSync, fs.readFileSync | fs.existsSync@APIDACS/scripts/build-installers.mjs:86, fs.readFileSync@APIDACS/scripts/build-installers.mjs:91 | unassigned | fs.existsSync |
| `isExec` (`APIDACS/scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `zipOut` (`APIDACS/scripts/build-installers.mjs`) | `CONSUMED` | fs.writeFileSync | fs.writeFileSync@APIDACS/scripts/build-installers.mjs:125 | unassigned | fs.writeFileSync |
| `buf` (`APIDACS/scripts/build-installers.mjs`) | `CONSUMED` | fs.writeFileSync | fs.writeFileSync@APIDACS/scripts/build-installers.mjs:125 | unassigned | fs.writeFileSync |
| `__dirname` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | path.resolve | path.resolve@APIDACS/scripts/build-release.mjs:9 | unassigned | path.resolve |
| `rootDir` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join | path.join@APIDACS/scripts/build-release.mjs:10, path.join@APIDACS/scripts/build-release.mjs:11, path.join@APIDACS/scripts/build-release.mjs:14 | unassigned | path.join |
| `releaseDir` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | fs.rmSync, fs.mkdirSync, path.join, path.join, path.join, path.join, path.join, path.join, path.join, fs.readdirSync, path.join, path.join, path.join | fs.rmSync@APIDACS/scripts/build-release.mjs:78, fs.mkdirSync@APIDACS/scripts/build-release.mjs:79, path.join@APIDACS/scripts/build-release.mjs:132 | unassigned | fs.rmSync |
| `cliBundle` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | fs.existsSync | fs.existsSync@APIDACS/scripts/build-release.mjs:58 | unassigned | fs.existsSync |
| `cfgPath` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | fs.existsSync, fs.readFileSync | fs.existsSync@APIDACS/scripts/build-release.mjs:23, fs.readFileSync@APIDACS/scripts/build-release.mjs:25 | unassigned | fs.existsSync |
| `defaults` (`APIDACS/scripts/build-release.mjs`) | `PROPAGATED` | none | return@APIDACS/scripts/build-release.mjs:23, return@APIDACS/scripts/build-release.mjs:27 | unassigned | return@APIDACS/scripts/build-release.mjs:23 |
| `hash` (`APIDACS/scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `tmp` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | fs.writeFileSync, fs.renameSync | fs.writeFileSync@APIDACS/scripts/build-release.mjs:39, fs.renameSync@APIDACS/scripts/build-release.mjs:40 | unassigned | fs.writeFileSync |
| `config` (`APIDACS/scripts/build-release.mjs`) | `READ` | none | none | runtime-pipeline (APIDACS/scripts/build-release.mjs) | none |
| `version` (`APIDACS/scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `maintainerName` (`APIDACS/scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `maintainerEmail` (`APIDACS/scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `bundleId` (`APIDACS/scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `childEnv` (`APIDACS/scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `res` (`APIDACS/scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `releaseReadme` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | fs.writeFileSync | fs.writeFileSync@APIDACS/scripts/build-release.mjs:170 | unassigned | fs.writeFileSync |
| `zip` (`APIDACS/scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `isExec` (`APIDACS/scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `extra` (`APIDACS/scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `buf` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | writeAtomic | writeAtomic@APIDACS/scripts/build-release.mjs:123 | unassigned | writeAtomic |
| `installerDir` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | fs.existsSync, fs.readdirSync, path.join, path.join | fs.existsSync@APIDACS/scripts/build-release.mjs:128, fs.readdirSync@APIDACS/scripts/build-release.mjs:129, path.join@APIDACS/scripts/build-release.mjs:132 | unassigned | fs.existsSync |
| `entry` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | path.join, path.join, path.join | path.join@APIDACS/scripts/build-release.mjs:132, path.join@APIDACS/scripts/build-release.mjs:134, path.join@APIDACS/scripts/build-release.mjs:134 | unassigned | path.join |
| `targetName` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | path.join | path.join@APIDACS/scripts/build-release.mjs:132 | unassigned | path.join |
| `linuxFiles` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | addOptionalIcons | addOptionalIcons@APIDACS/scripts/build-release.mjs:152 | unassigned | addOptionalIcons |
| `hasTar` (`APIDACS/scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `stageParent` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | path.join, fs.rmSync | path.join@APIDACS/scripts/build-release.mjs:157, fs.rmSync@APIDACS/scripts/build-release.mjs:179 | unassigned | path.join |
| `pkgRoot` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | fs.mkdirSync, path.join, path.join | fs.mkdirSync@APIDACS/scripts/build-release.mjs:159, path.join@APIDACS/scripts/build-release.mjs:163, path.join@APIDACS/scripts/build-release.mjs:170 | unassigned | fs.mkdirSync |
| `rel` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | path.join, list.push, path.join, path.join, path.join | path.join@APIDACS/scripts/build-release.mjs:101, list.push@APIDACS/scripts/build-release.mjs:102, path.join@APIDACS/scripts/build-release.mjs:110 | unassigned | path.join |
| `src` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | fs.existsSync, fs.copyFileSync | fs.existsSync@APIDACS/scripts/build-release.mjs:162, fs.copyFileSync@APIDACS/scripts/build-release.mjs:165 | unassigned | fs.existsSync |
| `dest` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | path.dirname, fs.copyFileSync, fs.chmodSync | path.dirname@APIDACS/scripts/build-release.mjs:164, fs.copyFileSync@APIDACS/scripts/build-release.mjs:165, fs.chmodSync@APIDACS/scripts/build-release.mjs:167 | unassigned | path.dirname |
| `tarOut` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | fs.renameSync | fs.renameSync@APIDACS/scripts/build-release.mjs:177 | unassigned | fs.renameSync |
| `tarTmp` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | fs.renameSync | fs.renameSync@APIDACS/scripts/build-release.mjs:177 | unassigned | fs.renameSync |
| `tarRes` (`APIDACS/scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `winFiles` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | addOptionalIcons, buildZipArchive | addOptionalIcons@APIDACS/scripts/build-release.mjs:199, buildZipArchive@APIDACS/scripts/build-release.mjs:203 | unassigned | addOptionalIcons |
| `macFiles` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | addOptionalIcons, buildZipArchive | addOptionalIcons@APIDACS/scripts/build-release.mjs:220, buildZipArchive@APIDACS/scripts/build-release.mjs:224 | unassigned | addOptionalIcons |
| `macBin` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | path.join, macFiles.push | path.join@APIDACS/scripts/build-release.mjs:216, macFiles.push@APIDACS/scripts/build-release.mjs:217 | unassigned | path.join |
| `universalFiles` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | buildZipArchive | buildZipArchive@APIDACS/scripts/build-release.mjs:233 | unassigned | buildZipArchive |
| `artifactFiles` (`APIDACS/scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `checksumLines` (`APIDACS/scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `tableRows` (`APIDACS/scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `full` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | fs.existsSync, fs.readFileSync, sha256File, fs.statSync | fs.existsSync@APIDACS/scripts/build-release.mjs:111, fs.readFileSync@APIDACS/scripts/build-release.mjs:117, sha256File@APIDACS/scripts/build-release.mjs:247 | unassigned | fs.existsSync |
| `digest` (`APIDACS/scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `sizeBytes` (`APIDACS/scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `sizeLabel` (`APIDACS/scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `fname` (`APIDACS/scripts/build-release.mjs`) | `CONSUMED` | path.join | path.join@APIDACS/scripts/build-release.mjs:246 | unassigned | path.join |
| `__dirname` (`APIDACS/scripts/build-sea.mjs`) | `CONSUMED` | path.resolve | path.resolve@APIDACS/scripts/build-sea.mjs:7 | unassigned | path.resolve |
| `rootDir` (`APIDACS/scripts/build-sea.mjs`) | `CONSUMED` | path.join, path.join, path.join, path.join, path.join, path.join | path.join@APIDACS/scripts/build-sea.mjs:8, path.join@APIDACS/scripts/build-sea.mjs:9, path.join@APIDACS/scripts/build-sea.mjs:13 | unassigned | path.join |
| `distCli` (`APIDACS/scripts/build-sea.mjs`) | `CONSUMED` | fs.existsSync | fs.existsSync@APIDACS/scripts/build-sea.mjs:12 | unassigned | fs.existsSync |
| `distExecDir` (`APIDACS/scripts/build-sea.mjs`) | `CONSUMED` | fs.mkdirSync, path.join | fs.mkdirSync@APIDACS/scripts/build-sea.mjs:10, path.join@APIDACS/scripts/build-sea.mjs:39 | unassigned | fs.mkdirSync |
| `buildRes` (`APIDACS/scripts/build-sea.mjs`) | `READ` | none | none | unassigned | none |
| `seaConfigPath` (`APIDACS/scripts/build-sea.mjs`) | `READ` | none | none | runtime-pipeline (APIDACS/scripts/build-sea.mjs) | none |
| `blobRes` (`APIDACS/scripts/build-sea.mjs`) | `READ` | none | none | unassigned | none |
| `targetName` (`APIDACS/scripts/build-sea.mjs`) | `CONSUMED` | path.join | path.join@APIDACS/scripts/build-sea.mjs:39 | unassigned | path.join |
| `targetBin` (`APIDACS/scripts/build-sea.mjs`) | `CONSUMED` | fs.copyFileSync, fs.chmodSync | fs.copyFileSync@APIDACS/scripts/build-sea.mjs:40, fs.chmodSync@APIDACS/scripts/build-sea.mjs:42 | unassigned | fs.copyFileSync |
| `blobPath` (`APIDACS/scripts/build-sea.mjs`) | `READ` | none | none | unassigned | none |
| `postjectArgs` (`APIDACS/scripts/build-sea.mjs`) | `READ` | none | none | unassigned | none |
| `localPostject` (`APIDACS/scripts/build-sea.mjs`) | `TRANSFORMED` | fs.existsSync | fs.existsSync@APIDACS/scripts/build-sea.mjs:64 | unassigned | fs.existsSync |
| `useLocal` (`APIDACS/scripts/build-sea.mjs`) | `READ` | none | none | unassigned | none |
| `injectCmd` (`APIDACS/scripts/build-sea.mjs`) | `CONSUMED` | spawnSync | spawnSync@APIDACS/scripts/build-sea.mjs:68 | unassigned | spawnSync |
| `injectArgs` (`APIDACS/scripts/build-sea.mjs`) | `CONSUMED` | spawnSync | spawnSync@APIDACS/scripts/build-sea.mjs:68 | unassigned | spawnSync |
| `injectRes` (`APIDACS/scripts/build-sea.mjs`) | `READ` | none | none | unassigned | none |
| `PORT` (`APIDACS/server.ts`) | `CONSUMED` | app.listen | app.listen@APIDACS/server.ts:849 | runtime-pipeline (APIDACS/server.ts) | app.listen |
| `WORKSPACE_ROOT` (`APIDACS/server.ts`) | `TRANSFORMED` | path.join, getCrossPlatformArtifactsInfo, loadReleaseConfig, loadReleaseConfig, getCrossPlatformArtifactsInfo, buildCliBundleSync, getCrossPlatformArtifactsInfo, createDistributionZipBuffer, buildInstallersSync, getCrossPlatformArtifactsInfo, path.join, buildInstallersSync, getCrossPlatformArtifactsInfo, path.join, buildReleasePackagesSync, getCrossPlatformArtifactsInfo, path.join, loadReleaseConfig, saveReleaseConfig, getCrossPlatformArtifactsInfo, path.join | path.join@APIDACS/server.ts:42, getCrossPlatformArtifactsInfo@APIDACS/server.ts:153, loadReleaseConfig@APIDACS/server.ts:237 | unassigned | path.join |
| `DEMO_WORKSPACE_ROOT` (`APIDACS/server.ts`) | `CONSUMED` | fs.existsSync, path.join, path.join, path.join, path.join, path.join, path.join | fs.existsSync@APIDACS/server.ts:47, path.join@APIDACS/server.ts:48, path.join@APIDACS/server.ts:50 | unassigned | fs.existsSync |
| `activeTarget` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `root` (`APIDACS/server.ts`) | `CONSUMED` | fn, reg.ensureProject, engine.runFullScanAndLifecycle, generateAllMarkdownDocs, reg.ensureProject, engine.evaluateCompliance, getGitStatus, reg.ensureProject, engine.runFullScanAndLifecycle, generateAllMarkdownDocs, engine.runFullScanAndLifecycle, generateAllMarkdownDocs, reg.ensureProject, reg.ensureProject, reg.ensureProject, engine.verifyFinding, reg.ensureProject, reg.ensureProject, reg.ensureProject, reg.ensureProject, reg.ensureProject, reg.ensureProject, reg.ensureProject, getDocsDir, validateDocumentationConsistency, getDocsDir, generateAllMarkdownDocs, generateAllMarkdownDocs, validateDocumentationConsistency, reg.ensureProject, engine.evaluateCompliance | fn@APIDACS/server.ts:121, reg.ensureProject@APIDACS/server.ts:130, engine.runFullScanAndLifecycle@APIDACS/server.ts:135 | unassigned | fn |
| `reg` (`APIDACS/server.ts`) | `CONSUMED` | fn, generateAllMarkdownDocs, generateAllMarkdownDocs, generateAllMarkdownDocs, validateDocumentationConsistency, generateAllMarkdownDocs, generateAllMarkdownDocs, validateDocumentationConsistency | fn@APIDACS/server.ts:121, generateAllMarkdownDocs@APIDACS/server.ts:136, generateAllMarkdownDocs@APIDACS/server.ts:191 | unassigned | fn |
| `engine` (`APIDACS/server.ts`) | `CONSUMED` | fn | fn@APIDACS/server.ts:121 | unassigned | fn |
| `app` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `payload` (`APIDACS/server.ts`) | `CONSUMED` | res.json | res.json@APIDACS/server.ts:174 | ui-or-service-consumer (APIDACS/server.ts) | res.json |
| `git` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `stateCounts` (`APIDACS/server.ts`) | `READ` | none | none | ui-or-service-consumer (APIDACS/server.ts) | none |
| `classificationCounts` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `f` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `cls` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `scanRes` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `scans` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `scanMode` (`APIDACS/server.ts`) | `READ` | none | none | runtime-pipeline (APIDACS/server.ts) | none |
| `runCompilerCheck` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `mode` (`APIDACS/server.ts`) | `CONSUMED` | includes, reg.setEnforcementMode | includes@APIDACS/server.ts:232, reg.setEnforcementMode@APIDACS/server.ts:240 | runtime-pipeline (APIDACS/server.ts) | includes |
| `detail` (`APIDACS/server.ts`) | `CONSUMED` | res.json | res.json@APIDACS/server.ts:319 | unassigned | res.json |
| `finding` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `investigations` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `evidence` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `plans` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `approvals` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `verifications` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `verificationResults` (`APIDACS/server.ts`) | `READ` | none | none | ui-or-service-consumer (APIDACS/server.ts) | none |
| `regressions` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `closures` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `classification` (`APIDACS/server.ts`) | `CONSUMED` | includes, engine.setDisposition | includes@APIDACS/server.ts:340, engine.setDisposition@APIDACS/server.ts:345 | unassigned | includes |
| `disposition` (`APIDACS/server.ts`) | `CONSUMED` | includes, engine.setDisposition | includes@APIDACS/server.ts:340, engine.setDisposition@APIDACS/server.ts:345 | unassigned | includes |
| `confidence` (`APIDACS/server.ts`) | `CONSUMED` | engine.setDisposition | engine.setDisposition@APIDACS/server.ts:345 | unassigned | engine.setDisposition |
| `proposedChanges` (`APIDACS/server.ts`) | `CONSUMED` | engine.createRemediationPlan | engine.createRemediationPlan@APIDACS/server.ts:357 | unassigned | engine.createRemediationPlan |
| `plan` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `cfg` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `approver` (`APIDACS/server.ts`) | `CONSUMED` | engine.approveRemediationPlan, String | engine.approveRemediationPlan@APIDACS/server.ts:373, String@APIDACS/server.ts:542 | unassigned | engine.approveRemediationPlan |
| `approvalId` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `rationale` (`APIDACS/server.ts`) | `CONSUMED` | engine.setDisposition, engine.closeFinding | engine.setDisposition@APIDACS/server.ts:345, engine.closeFinding@APIDACS/server.ts:394 | unassigned | engine.setDisposition |
| `reason` (`APIDACS/server.ts`) | `CONSUMED` | engine.reopenFinding, String | engine.reopenFinding@APIDACS/server.ts:405, String@APIDACS/server.ts:538 | unassigned | engine.reopenFinding |
| `variables` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `functions` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `rows` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `features` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `graph` (`APIDACS/server.ts`) | `CONSUMED` | res.json | res.json@APIDACS/server.ts:479 | unassigned | res.json |
| `edges` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `impact` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `exceptions` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `id` (`APIDACS/server.ts`) | `TRANSFORMED` | all, all, all, all, all, all, all, all, all, all | all@APIDACS/server.ts:269, all@APIDACS/server.ts:272, all@APIDACS/server.ts:275 | unassigned | all |
| `proj` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `now` (`APIDACS/server.ts`) | `CONSUMED` | stableId, run | stableId@APIDACS/server.ts:525, run@APIDACS/server.ts:543 | unassigned | stableId |
| `exId` (`APIDACS/server.ts`) | `CONSUMED` | run | run@APIDACS/server.ts:533, return@APIDACS/server.ts:547 | unassigned | run |
| `result` (`APIDACS/server.ts`) | `CONSUMED` | res.json | res.json@APIDACS/server.ts:571 | ui-or-service-consumer (APIDACS/server.ts) | res.json |
| `files` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `p` (`APIDACS/server.ts`) | `CONSUMED` | fs.existsSync, fs.statSync | fs.existsSync@APIDACS/server.ts:562, fs.statSync@APIDACS/server.ts:566 | unassigned | fs.existsSync |
| `exists` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `name` (`APIDACS/server.ts`) | `CONSUMED` | path.join, MANDATORY_DOC_FILES.includes, resolveContainedPath | path.join@APIDACS/server.ts:561, MANDATORY_DOC_FILES.includes@APIDACS/server.ts:579, resolveContainedPath@APIDACS/server.ts:586 | unassigned | path.join |
| `content` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `docsDir` (`APIDACS/server.ts`) | `CONSUMED` | path.join, resolveContainedPath | path.join@APIDACS/server.ts:561, resolveContainedPath@APIDACS/server.ts:586 | unassigned | path.join |
| `docs` (`APIDACS/server.ts`) | `CONSUMED` | Object.keys | Object.keys@APIDACS/server.ts:603 | unassigned | Object.keys |
| `validation` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `suite` (`APIDACS/server.ts`) | `CONSUMED` | res.json | res.json@APIDACS/server.ts:614 | unassigned | res.json |
| `buffer` (`APIDACS/server.ts`) | `CONSUMED` | res.send | res.send@APIDACS/server.ts:638 | unassigned | res.send |
| `built` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `info` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `installerDir` (`APIDACS/server.ts`) | `CONSUMED` | resolveContainedPath, resolveContainedPath | resolveContainedPath@APIDACS/server.ts:655, resolveContainedPath@APIDACS/server.ts:675 | unassigned | resolveContainedPath |
| `out` (`APIDACS/server.ts`) | `CONSUMED` | res.json, res.json, res.json, res.json, res.json | res.json@APIDACS/server.ts:224, res.json@APIDACS/server.ts:328, res.json@APIDACS/server.ts:384 | unassigned | res.json |
| `filename` (`APIDACS/server.ts`) | `CONSUMED` | resolveContainedPath | resolveContainedPath@APIDACS/server.ts:698 | unassigned | resolveContainedPath |
| `releaseDir` (`APIDACS/server.ts`) | `CONSUMED` | resolveContainedPath | resolveContainedPath@APIDACS/server.ts:698 | unassigned | resolveContainedPath |
| `target` (`APIDACS/server.ts`) | `CONSUMED` | engine.analyzeChangeImpact, fs.existsSync, fs.readFileSync, fs.existsSync, res.sendFile, res.sendFile, fs.existsSync, fs.statSync, res.sendFile | engine.analyzeChangeImpact@APIDACS/server.ts:494, fs.existsSync@APIDACS/server.ts:587, fs.readFileSync@APIDACS/server.ts:590 | unassigned | engine.analyzeChangeImpact |
| `config` (`APIDACS/server.ts`) | `READ` | none | none | runtime-pipeline (APIDACS/server.ts) | none |
| `geminiApiKeyConfigured` (`APIDACS/server.ts`) | `READ` | none | none | runtime-pipeline (APIDACS/server.ts) | none |
| `signingHintMap` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `updated` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `keyVal` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `message` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `model` (`APIDACS/server.ts`) | `READ` | none | none | runtime-pipeline (APIDACS/server.ts) | none |
| `roleId` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `history` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `includeWorkspaceContext` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `workspaceContext` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `project` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `compliance` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `findings` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `artifacts` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `topFindings` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `delta` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `formatted` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `vite` (`APIDACS/server.ts`) | `READ` | none | none | unassigned | none |
| `distDir` (`APIDACS/server.ts`) | `CONSUMED` | path.join, path.join | path.join@APIDACS/server.ts:834, path.join@APIDACS/server.ts:835 | unassigned | path.join |
| `splashPath` (`APIDACS/server.ts`) | `CONSUMED` | res.sendFile | res.sendFile@APIDACS/server.ts:839 | unassigned | res.sendFile |
| `indexPath` (`APIDACS/server.ts`) | `CONSUMED` | res.sendFile | res.sendFile@APIDACS/server.ts:845 | unassigned | res.sendFile |
| `NAV_ITEMS` (`APIDACS/src/App.tsx`) | `READ` | none | none | ui-or-service-consumer (APIDACS/src/App.tsx) | none |
| `saved` (`APIDACS/src/App.tsx`) | `TRANSFORMED` | none | return@APIDACS/src/App.tsx:43 | unassigned | return@APIDACS/src/App.tsx:43 |
| `root` (`APIDACS/src/App.tsx`) | `READ` | none | none | unassigned | none |
| `loadData` (`APIDACS/src/App.tsx`) | `CONSUMED` | loadData, loadData, loadData, loadData | loadData@APIDACS/src/App.tsx:81, loadData@APIDACS/src/App.tsx:92, loadData@APIDACS/src/App.tsx:104 | ui-or-service-consumer (APIDACS/src/App.tsx) | loadData |
| `ov` (`APIDACS/src/App.tsx`) | `CONSUMED` | setOverview | setOverview@APIDACS/src/App.tsx:71 | unassigned | setOverview |
| `fnd` (`APIDACS/src/App.tsx`) | `READ` | none | none | unassigned | none |
| `currentNavLabel` (`APIDACS/src/App.tsx`) | `PROPAGATED` | none | jsx@APIDACS/src/App.tsx:172 | unassigned | jsx@APIDACS/src/App.tsx:172 |
| `Icon` (`APIDACS/src/App.tsx`) | `UNRESOLVED` | none | none | unassigned | none |
| `active` (`APIDACS/src/App.tsx`) | `READ` | none | none | unassigned | none |
| `DEFAULT_IGNORE_DIRS` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `CODE_EXTENSIONS` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `item` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | walkAst | walkAst@APIDACS/src/apidacs/analyzer.ts:89 | unassigned | walkAst |
| `astNode` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | visitor, Object.keys, walkAst | visitor@APIDACS/src/apidacs/analyzer.ts:95, Object.keys@APIDACS/src/apidacs/analyzer.ts:96, walkAst@APIDACS/src/apidacs/analyzer.ts:100 | unassigned | visitor |
| `key` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `obj` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `prop` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `giPath` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | fs.existsSync, fs.readFileSync | fs.existsSync@APIDACS/src/apidacs/analyzer.ts:155, fs.readFileSync@APIDACS/src/apidacs/analyzer.ts:158 | unassigned | fs.existsSync |
| `parts` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `part` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | DEFAULT_IGNORE_DIRS.has | DEFAULT_IGNORE_DIRS.has@APIDACS/src/apidacs/analyzer.ts:170 | unassigned | DEFAULT_IGNORE_DIRS.has |
| `pat` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `clean` (`APIDACS/src/apidacs/analyzer.ts`) | `TRANSFORMED` | parts.includes | parts.includes@APIDACS/src/apidacs/analyzer.ts:175 | unassigned | parts.includes |
| `gitIgnore` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | isIgnoredByPattern | isIgnoredByPattern@APIDACS/src/apidacs/analyzer.ts:201 | unassigned | isIgnoredByPattern |
| `collected` (`APIDACS/src/apidacs/analyzer.ts`) | `PROPAGATED` | none | return@APIDACS/src/apidacs/analyzer.ts:214 | unassigned | return@APIDACS/src/apidacs/analyzer.ts:214 |
| `entries` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `entry` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fullPath` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | toCanonicalRelativePath, recurse, collected.push | toCanonicalRelativePath@APIDACS/src/apidacs/analyzer.ts:200, recurse@APIDACS/src/apidacs/analyzer.ts:203, collected.push@APIDACS/src/apidacs/analyzer.ts:207 | unassigned | toCanonicalRelativePath |
| `fromDir` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | path.posix.join | path.posix.join@APIDACS/src/apidacs/analyzer.ts:225 | unassigned | path.posix.join |
| `joined` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `candidates` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `cand` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | allRelPaths.has | allRelPaths.has@APIDACS/src/apidacs/analyzer.ts:241, return@APIDACS/src/apidacs/analyzer.ts:241 | unassigned | allRelPaths.has |
| `visited` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `stack` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `pathList` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | ui-or-service-consumer (APIDACS/src/apidacs/analyzer.ts) | none |
| `seenSignatures` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `neighbors` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `next` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | visited.has, dfs, stack.has, pathList.indexOf | visited.has@APIDACS/src/apidacs/analyzer.ts:261, dfs@APIDACS/src/apidacs/analyzer.ts:262, stack.has@APIDACS/src/apidacs/analyzer.ts:263 | unassigned | visited.has |
| `idx` (`APIDACS/src/apidacs/analyzer.ts`) | `TRANSFORMED` | pathList.slice | pathList.slice@APIDACS/src/apidacs/analyzer.ts:266 | unassigned | pathList.slice |
| `sig` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | seenSignatures.has, seenSignatures.add | seenSignatures.has@APIDACS/src/apidacs/analyzer.ts:268, seenSignatures.add@APIDACS/src/apidacs/analyzer.ts:269 | unassigned | seenSignatures.has |
| `node` (`APIDACS/src/apidacs/analyzer.ts`) | `TRANSFORMED` | Array.isArray, visited.add, stack.add, pathList.push, adjacency.get, stack.delete, visited.has, dfs | Array.isArray@APIDACS/src/apidacs/analyzer.ts:87, visited.add@APIDACS/src/apidacs/analyzer.ts:254, stack.add@APIDACS/src/apidacs/analyzer.ts:255 | unassigned | Array.isArray |
| `absRoot` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | loadGitIgnorePatterns, toCanonicalRelativePath, recurse, discoverSourceFiles, toCanonicalRelativePath, resolveImportTarget, path.join, path.join, safeSpawn, toCanonicalRelativePath, path.resolve | loadGitIgnorePatterns@APIDACS/src/apidacs/analyzer.ts:187, toCanonicalRelativePath@APIDACS/src/apidacs/analyzer.ts:200, recurse@APIDACS/src/apidacs/analyzer.ts:213 | unassigned | loadGitIgnorePatterns |
| `now` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile | analyzePythonFile@APIDACS/src/apidacs/analyzer.ts:379 | unassigned | analyzePythonFile |
| `absFiles` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `files` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | dedupe | dedupe@APIDACS/src/apidacs/analyzer.ts:1232 | unassigned | dedupe |
| `variables` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile, dedupe | analyzePythonFile@APIDACS/src/apidacs/analyzer.ts:379, dedupe@APIDACS/src/apidacs/analyzer.ts:1233 | unassigned | analyzePythonFile |
| `functions` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile, dedupe | analyzePythonFile@APIDACS/src/apidacs/analyzer.ts:379, dedupe@APIDACS/src/apidacs/analyzer.ts:1234 | unassigned | analyzePythonFile |
| `types` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile, dedupe | analyzePythonFile@APIDACS/src/apidacs/analyzer.ts:379, dedupe@APIDACS/src/apidacs/analyzer.ts:1235 | unassigned | analyzePythonFile |
| `features` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | dedupe | dedupe@APIDACS/src/apidacs/analyzer.ts:1236 | unassigned | dedupe |
| `edges` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | dedupe | dedupe@APIDACS/src/apidacs/analyzer.ts:1237 | unassigned | dedupe |
| `tests` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile, dedupe | analyzePythonFile@APIDACS/src/apidacs/analyzer.ts:379, dedupe@APIDACS/src/apidacs/analyzer.ts:1238 | unassigned | analyzePythonFile |
| `diagnostics` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile | analyzePythonFile@APIDACS/src/apidacs/analyzer.ts:379 | unassigned | analyzePythonFile |
| `fileContentMap` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `allRelPaths` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | resolveImportTarget | resolveImportTarget@APIDACS/src/apidacs/analyzer.ts:442 | unassigned | resolveImportTarget |
| `absFile` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | toCanonicalRelativePath, fs.readFileSync | toCanonicalRelativePath@APIDACS/src/apidacs/analyzer.ts:309, fs.readFileSync@APIDACS/src/apidacs/analyzer.ts:311 | unassigned | toCanonicalRelativePath |
| `relPath` (`APIDACS/src/apidacs/analyzer.ts`) | `TRANSFORMED` | allRelPaths.add, fileContentMap.set, path.extname, test, stableId, detectLanguage | allRelPaths.add@APIDACS/src/apidacs/analyzer.ts:310, fileContentMap.set@APIDACS/src/apidacs/analyzer.ts:312, path.extname@APIDACS/src/apidacs/analyzer.ts:315 | unassigned | allRelPaths.add |
| `sha256` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `ext` (`APIDACS/src/apidacs/analyzer.ts`) | `TRANSFORMED` | CODE_EXTENSIONS.has | CODE_EXTENSIONS.has@APIDACS/src/apidacs/analyzer.ts:206 | unassigned | CODE_EXTENSIONS.has |
| `isTest` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `isConfig` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (APIDACS/src/apidacs/analyzer.ts) | none |
| `isGenerated` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (APIDACS/src/apidacs/analyzer.ts) | none |
| `exportedSymbolsByFile` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (APIDACS/src/apidacs/analyzer.ts) | none |
| `importedSymbolsByTargetFile` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (APIDACS/src/apidacs/analyzer.ts) | none |
| `backendEndpoints` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `allCallNamesGlobal` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `testCoveredSymbolsGlobal` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fileAdjacency` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | findCycles | findCycles@APIDACS/src/apidacs/analyzer.ts:1173 | unassigned | findCycles |
| `fileRec` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile | analyzePythonFile@APIDACS/src/apidacs/analyzer.ts:379 | unassigned | analyzePythonFile |
| `content` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | fileContentMap.set, hashNormalizedContent, Buffer.byteLength, analyzePythonFile, parse | fileContentMap.set@APIDACS/src/apidacs/analyzer.ts:312, hashNormalizedContent@APIDACS/src/apidacs/analyzer.ts:313, Buffer.byteLength@APIDACS/src/apidacs/analyzer.ts:331 | unassigned | fileContentMap.set |
| `lang` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `lineNum` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `match` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `token` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | stableId | stableId@APIDACS/src/apidacs/analyzer.ts:371 | unassigned | stableId |
| `ast` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | walkAst, walkAst | walkAst@APIDACS/src/apidacs/analyzer.ts:433, walkAst@APIDACS/src/apidacs/analyzer.ts:899 | unassigned | walkAst |
| `fileExports` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | exportedSymbolsByFile.set | exportedSymbolsByFile.set@APIDACS/src/apidacs/analyzer.ts:415 | runtime-pipeline (APIDACS/src/apidacs/analyzer.ts) | exportedSymbolsByFile.set |
| `localVars` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `localFunctions` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `uiBindingsInFile` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fetchEndpointsInFile` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `hasReflectionOrDynamic` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `column` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `source` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `spec` (`APIDACS/src/apidacs/analyzer.ts`) | `TRANSFORMED` | resolveImportTarget, stableId | resolveImportTarget@APIDACS/src/apidacs/analyzer.ts:442, stableId@APIDACS/src/apidacs/analyzer.ts:443 | unassigned | resolveImportTarget |
| `targetFile` (`APIDACS/src/apidacs/analyzer.ts`) | `TRANSFORMED` | stableId, importedSymbolsByTargetFile.has, importedSymbolsByTargetFile.set, importedSymbolsByTargetFile.get, importedSymbolsByTargetFile.get, importedSymbolsByTargetFile.get | stableId@APIDACS/src/apidacs/analyzer.ts:443, importedSymbolsByTargetFile.has@APIDACS/src/apidacs/analyzer.ts:448, importedSymbolsByTargetFile.set@APIDACS/src/apidacs/analyzer.ts:449 | unassigned | stableId |
| `targetId` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `targetLabel` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | stableId | stableId@APIDACS/src/apidacs/analyzer.ts:465 | unassigned | stableId |
| `imported` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (APIDACS/src/apidacs/analyzer.ts) | none |
| `decl` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `d` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `specifiers` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `sp` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `exported` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (APIDACS/src/apidacs/analyzer.ts) | none |
| `idNode` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | extractTypeAnnotation | extractTypeAnnotation@APIDACS/src/apidacs/analyzer.ts:535 | unassigned | extractTypeAnnotation |
| `kind` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `initNode` (`APIDACS/src/apidacs/analyzer.ts`) | `TRANSFORMED` | summarizeAstExpr | summarizeAstExpr@APIDACS/src/apidacs/analyzer.ts:534 | unassigned | summarizeAstExpr |
| `initVal` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `typeAnn` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `isExported` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (APIDACS/src/apidacs/analyzer.ts) | none |
| `rec` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | localVars.set | localVars.set@APIDACS/src/apidacs/analyzer.ts:563 | unassigned | localVars.set |
| `fnNode` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | extractReturnType | extractReturnType@APIDACS/src/apidacs/analyzer.ts:643 | unassigned | extractReturnType |
| `paramNodes` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `bodyIdentifiers` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `callees` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `hasSideEffects` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `params` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `pName` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | bodyIdentifiers.has | bodyIdentifiers.has@APIDACS/src/apidacs/analyzer.ts:620 | unassigned | bodyIdentifiers.has |
| `ignoresConfigParam` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (APIDACS/src/apidacs/analyzer.ts) | none |
| `isFrameworkHook` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fnRec` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | localFunctions.set, functions.push | localFunctions.set@APIDACS/src/apidacs/analyzer.ts:654, functions.push@APIDACS/src/apidacs/analyzer.ts:655 | unassigned | localFunctions.set |
| `callee` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | stableId, stableId | stableId@APIDACS/src/apidacs/analyzer.ts:660, stableId@APIDACS/src/apidacs/analyzer.ts:664 | unassigned | stableId |
| `p` (`APIDACS/src/apidacs/analyzer.ts`) | `TRANSFORMED` | extractTypeAnnotation | extractTypeAnnotation@APIDACS/src/apidacs/analyzer.ts:619 | unassigned | extractTypeAnnotation |
| `typeName` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | stableId, fileExports.has | stableId@APIDACS/src/apidacs/analyzer.ts:731, fileExports.has@APIDACS/src/apidacs/analyzer.ts:737 | unassigned | stableId |
| `kindMap` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `members` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `bodyItems` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | ui-or-service-consumer (APIDACS/src/apidacs/analyzer.ts) | none |
| `mName` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `routeArg` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `method` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fnTarget` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `tag` (`APIDACS/src/apidacs/analyzer.ts`) | `TRANSFORMED` | test | test@APIDACS/src/apidacs/analyzer.ts:783 | unassigned | test |
| `attrs` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `attr` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `attrName` (`APIDACS/src/apidacs/analyzer.ts`) | `TRANSFORMED` | test | test@APIDACS/src/apidacs/analyzer.ts:788 | unassigned | test |
| `valNode` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `handlerName` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `isNoOp` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `calls` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `cArgs` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `cName` (`APIDACS/src/apidacs/analyzer.ts`) | `TRANSFORMED` | callees.push, allCallNamesGlobal.has, allCallNamesGlobal.set, allCallNamesGlobal.get, test, localFunctions.get, test, test | callees.push@APIDACS/src/apidacs/analyzer.ts:601, allCallNamesGlobal.has@APIDACS/src/apidacs/analyzer.ts:602, allCallNamesGlobal.set@APIDACS/src/apidacs/analyzer.ts:602 | unassigned | callees.push |
| `testTitle` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | stableId, stableId | stableId@APIDACS/src/apidacs/analyzer.ts:855, stableId@APIDACS/src/apidacs/analyzer.ts:889 | unassigned | stableId |
| `isSkipped` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `assertionCount` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `usesMocks` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `statementCount` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | ui-or-service-consumer (APIDACS/src/apidacs/analyzer.ts) | none |
| `covered` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `body` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | walkAst | walkAst@APIDACS/src/apidacs/analyzer.ts:801 | unassigned | walkAst |
| `cn` (`APIDACS/src/apidacs/analyzer.ts`) | `TRANSFORMED` | calls.push, test, test, test, covered.push | calls.push@APIDACS/src/apidacs/analyzer.ts:804, test@APIDACS/src/apidacs/analyzer.ts:847, test@APIDACS/src/apidacs/analyzer.ts:848 | unassigned | calls.push |
| `isEmpty` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `sym` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | testCoveredSymbolsGlobal.has, testCoveredSymbolsGlobal.set, testCoveredSymbolsGlobal.get | testCoveredSymbolsGlobal.has@APIDACS/src/apidacs/analyzer.ts:868, testCoveredSymbolsGlobal.set@APIDACS/src/apidacs/analyzer.ts:868, testCoveredSymbolsGlobal.get@APIDACS/src/apidacs/analyzer.ts:869 | unassigned | testCoveredSymbolsGlobal.has |
| `left` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `locStr` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | v.logOnlyReads.push, v.readLocations.push, v.readLocations.push, v.readLocations.push, v.readLocations.push, v.readLocations.push | v.logOnlyReads.push@APIDACS/src/apidacs/analyzer.ts:927, v.readLocations.push@APIDACS/src/apidacs/analyzer.ts:932, v.readLocations.push@APIDACS/src/apidacs/analyzer.ts:938 | unassigned | v.logOnlyReads.push |
| `calleeName` (`APIDACS/src/apidacs/analyzer.ts`) | `TRANSFORMED` | isLoggingCall | isLoggingCall@APIDACS/src/apidacs/analyzer.ts:926 | unassigned | isLoggingCall |
| `hasRealReads` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `hasLogsOnly` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `isPropagated` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `callTarget` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | stableId, stableId | stableId@APIDACS/src/apidacs/analyzer.ts:1038, stableId@APIDACS/src/apidacs/analyzer.ts:1042 | unassigned | stableId |
| `ui` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `endpoints` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `matchedEndpoint` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `status` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `featId` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fn` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `callers` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fileImports` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (APIDACS/src/apidacs/analyzer.ts) | none |
| `isImportedElsewhere` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (APIDACS/src/apidacs/analyzer.ts) | none |
| `feat` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `ep` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | backendEndpoints.has | backendEndpoints.has@APIDACS/src/apidacs/analyzer.ts:1062 | unassigned | backendEndpoints.has |
| `cycles` (`APIDACS/src/apidacs/analyzer.ts`) | `PROPAGATED` | none | return@APIDACS/src/apidacs/analyzer.ts:284 | unassigned | return@APIDACS/src/apidacs/analyzer.ts:284 |
| `cycle` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | cycles.push | cycles.push@APIDACS/src/apidacs/analyzer.ts:270 | unassigned | cycles.push |
| `cycleLabel` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `tscBin` (`APIDACS/src/apidacs/analyzer.ts`) | `TRANSFORMED` | fs.existsSync, fs.existsSync | fs.existsSync@APIDACS/src/apidacs/analyzer.ts:1197, fs.existsSync@APIDACS/src/apidacs/analyzer.ts:1198 | unassigned | fs.existsSync |
| `cmd` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | safeSpawn | safeSpawn@APIDACS/src/apidacs/analyzer.ts:1199 | unassigned | safeSpawn |
| `args` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | safeSpawn | safeSpawn@APIDACS/src/apidacs/analyzer.ts:1199 | unassigned | safeSpawn |
| `res` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `output` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `tsLines` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `lineText` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | test | test@APIDACS/src/apidacs/analyzer.ts:356 | unassigned | test |
| `m` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | extractTypeAnnotation | extractTypeAnnotation@APIDACS/src/apidacs/analyzer.ts:724 | unassigned | extractTypeAnnotation |
| `rel` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | isIgnoredByPattern, stableId | isIgnoredByPattern@APIDACS/src/apidacs/analyzer.ts:201, stableId@APIDACS/src/apidacs/analyzer.ts:1219 | unassigned | isIgnoredByPattern |
| `ta` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `inner` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `rt` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `lines` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `line` (`APIDACS/src/apidacs/analyzer.ts`) | `TRANSFORMED` | String, String, String, String, String, String | String@APIDACS/src/apidacs/analyzer.ts:465, String@APIDACS/src/apidacs/analyzer.ts:538, String@APIDACS/src/apidacs/analyzer.ts:635 | unassigned | String |
| `defMatch` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fnName` (`APIDACS/src/apidacs/analyzer.ts`) | `TRANSFORMED` | test, stableId, fileExports.has, fileExports.has, localFunctions.set, stableId, stableId, stableId | test@APIDACS/src/apidacs/analyzer.ts:630, stableId@APIDACS/src/apidacs/analyzer.ts:635, fileExports.has@APIDACS/src/apidacs/analyzer.ts:641 | unassigned | test |
| `rawParams` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `clsMatch` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `assignMatch` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `varName` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | fileExports.has, stableId, inferIntendedConsumer, localVars.set, test, test, content.split, stableId, stableId | fileExports.has@APIDACS/src/apidacs/analyzer.ts:536, stableId@APIDACS/src/apidacs/analyzer.ts:538, inferIntendedConsumer@APIDACS/src/apidacs/analyzer.ts:556 | unassigned | fileExports.has |
| `occ` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `stage` (`APIDACS/src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `v` (`APIDACS/src/apidacs/analyzer.ts`) | `CONSUMED` | variables.push, variables.push | variables.push@APIDACS/src/apidacs/analyzer.ts:1056, variables.push@APIDACS/src/apidacs/analyzer.ts:1404 | unassigned | variables.push |
| `originalEmitWarning` (`APIDACS/src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `msg` (`APIDACS/src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `positional` (`APIDACS/src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `flags` (`APIDACS/src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `i` (`APIDACS/src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `arg` (`APIDACS/src/apidacs/cli.ts`) | `TRANSFORMED` | positional.push | positional.push@APIDACS/src/apidacs/cli.ts:58 | unassigned | positional.push |
| `eqIdx` (`APIDACS/src/apidacs/cli.ts`) | `TRANSFORMED` | arg.slice | arg.slice@APIDACS/src/apidacs/cli.ts:41 | unassigned | arg.slice |
| `key` (`APIDACS/src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `next` (`APIDACS/src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `asJson` (`APIDACS/src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText | printJsonOrText@APIDACS/src/apidacs/cli.ts:141, printJsonOrText@APIDACS/src/apidacs/cli.ts:149, printJsonOrText@APIDACS/src/apidacs/cli.ts:163 | unassigned | printJsonOrText |
| `projectRoot` (`APIDACS/src/apidacs/cli.ts`) | `CONSUMED` | installGitHooks, startStandaloneServe, registry.ensureProject, engine.runFullScanAndLifecycle, generateAllMarkdownDocs, engine.runFullScanAndLifecycle, generateAllMarkdownDocs, engine.evaluateCompliance, engine.runFullScanAndLifecycle, generateAllMarkdownDocs, engine.runFullScanAndLifecycle, engine.verifyFinding, getGitStatus, engine.evaluateCompliance, validateDocumentationConsistency, generateAllMarkdownDocs, reg.ensureProject, engine.evaluateCompliance | installGitHooks@APIDACS/src/apidacs/cli.ts:162, startStandaloneServe@APIDACS/src/apidacs/cli.ts:173, registry.ensureProject@APIDACS/src/apidacs/cli.ts:178 | unassigned | installGitHooks |
| `cmd` (`APIDACS/src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `sub` (`APIDACS/src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `arg2` (`APIDACS/src/apidacs/cli.ts`) | `TRANSFORMED` | all, all, all, all, engine.setDisposition, engine.closeFinding, engine.reopenFinding, engine.investigateFinding, all, engine.createRemediationPlan, engine.approveRemediationPlan, get, engine.verifyFinding, includes, includes, engine.analyzeChangeImpact | all@APIDACS/src/apidacs/cli.ts:291, all@APIDACS/src/apidacs/cli.ts:292, all@APIDACS/src/apidacs/cli.ts:295 | unassigned | all |
| `plat` (`APIDACS/src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `lines` (`APIDACS/src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `port` (`APIDACS/src/apidacs/cli.ts`) | `CONSUMED` | startStandaloneServe, server.listen | startStandaloneServe@APIDACS/src/apidacs/cli.ts:173, server.listen@APIDACS/src/apidacs/cli.ts:563 | runtime-pipeline (APIDACS/src/apidacs/cli.ts) | startStandaloneServe |
| `registry` (`APIDACS/src/apidacs/cli.ts`) | `CONSUMED` | generateAllMarkdownDocs, generateAllMarkdownDocs, generateAllMarkdownDocs, validateDocumentationConsistency, generateAllMarkdownDocs | generateAllMarkdownDocs@APIDACS/src/apidacs/cli.ts:188, generateAllMarkdownDocs@APIDACS/src/apidacs/cli.ts:214, generateAllMarkdownDocs@APIDACS/src/apidacs/cli.ts:247 | unassigned | generateAllMarkdownDocs |
| `project` (`APIDACS/src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `scanRes` (`APIDACS/src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `dest` (`APIDACS/src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `byState` (`APIDACS/src/apidacs/cli.ts`) | `CONSUMED` | Object.entries | Object.entries@APIDACS/src/apidacs/cli.ts:264 | ui-or-service-consumer (APIDACS/src/apidacs/cli.ts) | Object.entries |
| `summary` (`APIDACS/src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText | printJsonOrText@APIDACS/src/apidacs/cli.ts:262 | unassigned | printJsonOrText |
| `inv` (`APIDACS/src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `hist` (`APIDACS/src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText | printJsonOrText@APIDACS/src/apidacs/cli.ts:305 | unassigned | printJsonOrText |
| `cls` (`APIDACS/src/apidacs/cli.ts`) | `CONSUMED` | engine.setDisposition | engine.setDisposition@APIDACS/src/apidacs/cli.ts:315 | unassigned | engine.setDisposition |
| `disp` (`APIDACS/src/apidacs/cli.ts`) | `CONSUMED` | engine.setDisposition | engine.setDisposition@APIDACS/src/apidacs/cli.ts:315 | unassigned | engine.setDisposition |
| `conf` (`APIDACS/src/apidacs/cli.ts`) | `CONSUMED` | engine.setDisposition | engine.setDisposition@APIDACS/src/apidacs/cli.ts:315 | unassigned | engine.setDisposition |
| `rat` (`APIDACS/src/apidacs/cli.ts`) | `CONSUMED` | engine.setDisposition | engine.setDisposition@APIDACS/src/apidacs/cli.ts:315 | unassigned | engine.setDisposition |
| `f` (`APIDACS/src/apidacs/cli.ts`) | `CONSUMED` | engine.analyzeChangeImpact | engine.analyzeChangeImpact@APIDACS/src/apidacs/cli.ts:482 | unassigned | engine.analyzeChangeImpact |
| `reason` (`APIDACS/src/apidacs/cli.ts`) | `CONSUMED` | engine.reopenFinding | engine.reopenFinding@APIDACS/src/apidacs/cli.ts:337 | unassigned | engine.reopenFinding |
| `r` (`APIDACS/src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `ev` (`APIDACS/src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, JSON.stringify | printJsonOrText@APIDACS/src/apidacs/cli.ts:373, JSON.stringify@APIDACS/src/apidacs/cli.ts:373 | unassigned | printJsonOrText |
| `apprId` (`APIDACS/src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `plans` (`APIDACS/src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, JSON.stringify | printJsonOrText@APIDACS/src/apidacs/cli.ts:402, JSON.stringify@APIDACS/src/apidacs/cli.ts:402 | unassigned | printJsonOrText |
| `plan` (`APIDACS/src/apidacs/cli.ts`) | `TRANSFORMED` | printJsonOrText, printJsonOrText, JSON.stringify | printJsonOrText@APIDACS/src/apidacs/cli.ts:385, printJsonOrText@APIDACS/src/apidacs/cli.ts:407, JSON.stringify@APIDACS/src/apidacs/cli.ts:407 | unassigned | printJsonOrText |
| `res` (`APIDACS/src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText | printJsonOrText@APIDACS/src/apidacs/cli.ts:149, printJsonOrText@APIDACS/src/apidacs/cli.ts:163, printJsonOrText@APIDACS/src/apidacs/cli.ts:332 | unassigned | printJsonOrText |
| `rows` (`APIDACS/src/apidacs/cli.ts`) | `TRANSFORMED` | printJsonOrText | printJsonOrText@APIDACS/src/apidacs/cli.ts:449 | unassigned | printJsonOrText |
| `edges` (`APIDACS/src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `cycles` (`APIDACS/src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, JSON.stringify | printJsonOrText@APIDACS/src/apidacs/cli.ts:461, JSON.stringify@APIDACS/src/apidacs/cli.ts:462 | unassigned | printJsonOrText |
| `filtered` (`APIDACS/src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText | printJsonOrText@APIDACS/src/apidacs/cli.ts:366, printJsonOrText@APIDACS/src/apidacs/cli.ts:423, printJsonOrText@APIDACS/src/apidacs/cli.ts:432 | unassigned | printJsonOrText |
| `imp` (`APIDACS/src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, JSON.stringify, printJsonOrText, JSON.stringify | printJsonOrText@APIDACS/src/apidacs/cli.ts:323, JSON.stringify@APIDACS/src/apidacs/cli.ts:323, printJsonOrText@APIDACS/src/apidacs/cli.ts:478 | unassigned | printJsonOrText |
| `git` (`APIDACS/src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `impacts` (`APIDACS/src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, JSON.stringify | printJsonOrText@APIDACS/src/apidacs/cli.ts:483, JSON.stringify@APIDACS/src/apidacs/cli.ts:484 | unassigned | printJsonOrText |
| `tests` (`APIDACS/src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, JSON.stringify | printJsonOrText@APIDACS/src/apidacs/cli.ts:491, JSON.stringify@APIDACS/src/apidacs/cli.ts:491 | unassigned | printJsonOrText |
| `list` (`APIDACS/src/apidacs/cli.ts`) | `TRANSFORMED` | printJsonOrText, printJsonOrText | printJsonOrText@APIDACS/src/apidacs/cli.ts:271, printJsonOrText@APIDACS/src/apidacs/cli.ts:497 | ui-or-service-consumer (APIDACS/src/apidacs/cli.ts) | printJsonOrText |
| `val` (`APIDACS/src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, printJsonOrText | printJsonOrText@APIDACS/src/apidacs/cli.ts:235, printJsonOrText@APIDACS/src/apidacs/cli.ts:515 | unassigned | printJsonOrText |
| `docs` (`APIDACS/src/apidacs/cli.ts`) | `CONSUMED` | Object.keys, Object.keys | Object.keys@APIDACS/src/apidacs/cli.ts:523, Object.keys@APIDACS/src/apidacs/cli.ts:524 | unassigned | Object.keys |
| `server` (`APIDACS/src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `reg` (`APIDACS/src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `engine` (`APIDACS/src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `proj` (`APIDACS/src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `comp` (`APIDACS/src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, JSON.stringify | printJsonOrText@APIDACS/src/apidacs/cli.ts:508, JSON.stringify@APIDACS/src/apidacs/cli.ts:551 | unassigned | printJsonOrText |
| `findings` (`APIDACS/src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `MANDATORY_DOC_FILES` (`APIDACS/src/apidacs/docs.ts`) | `PROPAGATED` | none | none | unassigned | module-export |
| `project` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `lastScan` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `scanStamp` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `files` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `vars` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `fns` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `types` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `features` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `edges` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `findings` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `tests` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `exceptions` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `history` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `plans` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `openFindings` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `closedFindings` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `docs` (`APIDACS/src/apidacs/docs.ts`) | `PROPAGATED` | none | return@APIDACS/src/apidacs/docs.ts:299 | unassigned | return@APIDACS/src/apidacs/docs.ts:299 |
| `reads` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `logs` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `members` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `params` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `callers` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `callees` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `calls` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `dests` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `tempExpected` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `driftedFiles` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `missingFiles` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `filePath` (`APIDACS/src/apidacs/docs.ts`) | `CONSUMED` | fs.existsSync, fs.readFileSync | fs.existsSync@APIDACS/src/apidacs/docs.ts:313, fs.readFileSync@APIDACS/src/apidacs/docs.ts:317 | unassigned | fs.existsSync |
| `actual` (`APIDACS/src/apidacs/docs.ts`) | `CONSUMED` | hashNormalizedContent | hashNormalizedContent@APIDACS/src/apidacs/docs.ts:318 | unassigned | hashNormalizedContent |
| `docsDir` (`APIDACS/src/apidacs/docs.ts`) | `CONSUMED` | ensureDir, path.join, path.join, path.join, path.join | ensureDir@APIDACS/src/apidacs/docs.ts:35, path.join@APIDACS/src/apidacs/docs.ts:296, path.join@APIDACS/src/apidacs/docs.ts:312 | unassigned | ensureDir |
| `backup` (`APIDACS/src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `name` (`APIDACS/src/apidacs/docs.ts`) | `CONSUMED` | path.join, path.join, missingFiles.push, driftedFiles.push, path.join, backup.set, path.join | path.join@APIDACS/src/apidacs/docs.ts:296, path.join@APIDACS/src/apidacs/docs.ts:312, missingFiles.push@APIDACS/src/apidacs/docs.ts:314 | unassigned | path.join |
| `generated` (`APIDACS/src/apidacs/docs.ts`) | `PROPAGATED` | none | return@APIDACS/src/apidacs/docs.ts:351 | runtime-pipeline (APIDACS/src/apidacs/docs.ts) | return@APIDACS/src/apidacs/docs.ts:351 |
| `p` (`APIDACS/src/apidacs/docs.ts`) | `CONSUMED` | fs.existsSync, fs.readFileSync, fs.existsSync, fs.unlinkSync, fs.writeFileSync | fs.existsSync@APIDACS/src/apidacs/docs.ts:339, fs.readFileSync@APIDACS/src/apidacs/docs.ts:339, fs.existsSync@APIDACS/src/apidacs/docs.ts:346 | unassigned | fs.existsSync |
| `GEMINI_CHAT_MODELS` (`APIDACS/src/apidacs/gemini-chat.ts`) | `PROPAGATED` | none | none | runtime-pipeline (APIDACS/src/apidacs/gemini-chat.ts) | module-export |
| `GEMINI_ROLE_PRESETS` (`APIDACS/src/apidacs/gemini-chat.ts`) | `PROPAGATED` | none | none | unassigned | module-export |
| `ALLOWED_MODELS` (`APIDACS/src/apidacs/gemini-chat.ts`) | `READ` | none | none | runtime-pipeline (APIDACS/src/apidacs/gemini-chat.ts) | none |
| `ROLE_MAP` (`APIDACS/src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `apiKey` (`APIDACS/src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `preset` (`APIDACS/src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `raw` (`APIDACS/src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `ai` (`APIDACS/src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `systemInstruction` (`APIDACS/src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `sanitizedHistory` (`APIDACS/src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `chat` (`APIDACS/src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `stream` (`APIDACS/src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `chunk` (`APIDACS/src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `c` (`APIDACS/src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `revCheck` (`APIDACS/src/apidacs/git.ts`) | `READ` | none | none | unassigned | none |
| `branchRes` (`APIDACS/src/apidacs/git.ts`) | `READ` | none | none | unassigned | none |
| `shaRes` (`APIDACS/src/apidacs/git.ts`) | `READ` | none | none | unassigned | none |
| `statusRes` (`APIDACS/src/apidacs/git.ts`) | `READ` | none | none | unassigned | none |
| `changedFiles` (`APIDACS/src/apidacs/git.ts`) | `READ` | none | none | unassigned | none |
| `absRoot` (`APIDACS/src/apidacs/git.ts`) | `CONSUMED` | safeSpawn, safeSpawn, safeSpawn, safeSpawn, path.join | safeSpawn@APIDACS/src/apidacs/git.ts:15, safeSpawn@APIDACS/src/apidacs/git.ts:26, safeSpawn@APIDACS/src/apidacs/git.ts:27 | unassigned | safeSpawn |
| `gitDir` (`APIDACS/src/apidacs/git.ts`) | `CONSUMED` | fs.existsSync, path.join | fs.existsSync@APIDACS/src/apidacs/git.ts:50, path.join@APIDACS/src/apidacs/git.ts:53 | unassigned | fs.existsSync |
| `hooksDir` (`APIDACS/src/apidacs/git.ts`) | `CONSUMED` | ensureDir, path.join, path.join | ensureDir@APIDACS/src/apidacs/git.ts:54, path.join@APIDACS/src/apidacs/git.ts:56, path.join@APIDACS/src/apidacs/git.ts:57 | unassigned | ensureDir |
| `preCommitPath` (`APIDACS/src/apidacs/git.ts`) | `CONSUMED` | fs.writeFileSync | fs.writeFileSync@APIDACS/src/apidacs/git.ts:90 | unassigned | fs.writeFileSync |
| `prePushPath` (`APIDACS/src/apidacs/git.ts`) | `CONSUMED` | fs.writeFileSync | fs.writeFileSync@APIDACS/src/apidacs/git.ts:91 | unassigned | fs.writeFileSync |
| `hookRunner` (`APIDACS/src/apidacs/git.ts`) | `READ` | none | none | unassigned | none |
| `preCommitContent` (`APIDACS/src/apidacs/git.ts`) | `CONSUMED` | fs.writeFileSync | fs.writeFileSync@APIDACS/src/apidacs/git.ts:90 | unassigned | fs.writeFileSync |
| `prePushContent` (`APIDACS/src/apidacs/git.ts`) | `CONSUMED` | fs.writeFileSync | fs.writeFileSync@APIDACS/src/apidacs/git.ts:91 | unassigned | fs.writeFileSync |
| `git` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `scanMode` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | stableId, run | stableId@APIDACS/src/apidacs/lifecycle.ts:56, run@APIDACS/src/apidacs/lifecycle.ts:98 | runtime-pipeline (APIDACS/src/apidacs/lifecycle.ts) | stableId |
| `actor` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, evaluateEvidenceFreshness, registry.recordAuditEvent, investigateFinding, registry.transitionFindingState, registry.transitionFindingState, run, registry.transitionFindingState, run, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, run, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState | registry.transitionFindingState@APIDACS/src/apidacs/lifecycle.ts:166, registry.transitionFindingState@APIDACS/src/apidacs/lifecycle.ts:174, registry.transitionFindingState@APIDACS/src/apidacs/lifecycle.ts:213 | unassigned | registry.transitionFindingState |
| `scanId` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | run, run, insertObservation, run, insertObservation, registry.recordAuditEvent, stableId, run | run@APIDACS/src/apidacs/lifecycle.ts:96, run@APIDACS/src/apidacs/lifecycle.ts:143, insertObservation@APIDACS/src/apidacs/lifecycle.ts:162 | unassigned | run |
| `analysis` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | evaluateEvidenceFreshness | evaluateEvidenceFreshness@APIDACS/src/apidacs/lifecycle.ts:249 | unassigned | evaluateEvidenceFreshness |
| `isInitialBaseline` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `newFindingsCount` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `reconciledFindingsCount` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `reopenedFindingsCount` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `staleMarkedCount` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `notObservedCount` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `queuedForInvestigation` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `observedFindingIds` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `diag` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | reconcileDiagnostic, insertObservation, insertObservation | reconcileDiagnostic@APIDACS/src/apidacs/lifecycle.ts:112, insertObservation@APIDACS/src/apidacs/lifecycle.ts:162, insertObservation@APIDACS/src/apidacs/lifecycle.ts:204 | unassigned | reconcileDiagnostic |
| `existing` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `findingId` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | run, stableId, run, insertObservation, registry.transitionFindingState, registry.transitionFindingState, observedFindingIds.add, queuedForInvestigation.push, stableId, run, get, registry.transitionFindingState, get, stableId, run, run, run, run, run, run, run, registry.transitionFindingState, get, stableId, run, stableId, run, run, registry.transitionFindingState, registry.transitionFindingState, get, get, get, stableId, registry.transitionFindingState, get, registry.transitionFindingState, registry.transitionFindingState, get, registry.transitionFindingState, get, stableId, stableId, run, run, get, registry.transitionFindingState, get, get, get, get, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, get, stableId, run, registry.transitionFindingState, run, registry.transitionFindingState, registry.transitionFindingState | run@APIDACS/src/apidacs/lifecycle.ts:124, stableId@APIDACS/src/apidacs/lifecycle.ts:153, run@APIDACS/src/apidacs/lifecycle.ts:154 | unassigned | run |
| `allOpenRows` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `investigatedCount` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `byFp` (`APIDACS/src/apidacs/lifecycle.ts`) | `PROPAGATED` | none | return@APIDACS/src/apidacs/lifecycle.ts:290 | unassigned | return@APIDACS/src/apidacs/lifecycle.ts:290 |
| `byStruct` (`APIDACS/src/apidacs/lifecycle.ts`) | `PROPAGATED` | none | return@APIDACS/src/apidacs/lifecycle.ts:295 | unassigned | return@APIDACS/src/apidacs/lifecycle.ts:295 |
| `obsId` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | run | run@APIDACS/src/apidacs/lifecycle.ts:307 | unassigned | run |
| `fileHashByPath` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `deps` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `staleSet` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `d` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `latestHash` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `fid` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | investigateFinding, run, get, registry.transitionFindingState | investigateFinding@APIDACS/src/apidacs/lifecycle.ts:263, run@APIDACS/src/apidacs/lifecycle.ts:355, get@APIDACS/src/apidacs/lifecycle.ts:358 | unassigned | investigateFinding |
| `row` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `currentState` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | ui-or-service-consumer (APIDACS/src/apidacs/lifecycle.ts) | none |
| `projectId` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | get, get, all, get, get, get, all, all, all, all, all, all | get@APIDACS/src/apidacs/lifecycle.ts:289, get@APIDACS/src/apidacs/lifecycle.ts:294, all@APIDACS/src/apidacs/lifecycle.ts:337 | unassigned | get |
| `ruleId` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `prevCount` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `cycleNumber` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | String, run | String@APIDACS/src/apidacs/lifecycle.ts:412, run@APIDACS/src/apidacs/lifecycle.ts:545 | unassigned | String |
| `invId` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | run, stableId, run, stableId, run, stableId, run, stableId, stableId | run@APIDACS/src/apidacs/lifecycle.ts:543, stableId@APIDACS/src/apidacs/lifecycle.ts:562, run@APIDACS/src/apidacs/lifecycle.ts:573 | unassigned | run |
| `fileRow` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `varRow` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `fnRow` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `relatedEdges` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `directRefs` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | JSON.stringify | JSON.stringify@APIDACS/src/apidacs/lifecycle.ts:551 | unassigned | JSON.stringify |
| `indirectRefs` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | JSON.stringify | JSON.stringify@APIDACS/src/apidacs/lifecycle.ts:552 | unassigned | JSON.stringify |
| `reads` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `assigns` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `logs` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `calls` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `callers` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `callees` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `edge` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `confidence` (`APIDACS/src/apidacs/lifecycle.ts`) | `TRANSFORMED` | run, run, run, run, run | run@APIDACS/src/apidacs/lifecycle.ts:582, run@APIDACS/src/apidacs/lifecycle.ts:617, run@APIDACS/src/apidacs/lifecycle.ts:632 | unassigned | run |
| `impactCategory` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | run, run | run@APIDACS/src/apidacs/lifecycle.ts:605, run@APIDACS/src/apidacs/lifecycle.ts:632 | unassigned | run |
| `rationale` (`APIDACS/src/apidacs/lifecycle.ts`) | `TRANSFORMED` | run, run, run, run, registry.transitionFindingState, run, run, registry.transitionFindingState, registry.transitionFindingState | run@APIDACS/src/apidacs/lifecycle.ts:557, run@APIDACS/src/apidacs/lifecycle.ts:608, run@APIDACS/src/apidacs/lifecycle.ts:617 | unassigned | run |
| `actualBehavior` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | run | run@APIDACS/src/apidacs/lifecycle.ts:556 | unassigned | run |
| `isExported` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | runtime-pipeline (APIDACS/src/apidacs/lifecycle.ts) | none |
| `dataLifecycleSummary` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | run | run@APIDACS/src/apidacs/lifecycle.ts:553 | ui-or-service-consumer (APIDACS/src/apidacs/lifecycle.ts) | run |
| `evId1` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | run | run@APIDACS/src/apidacs/lifecycle.ts:571 | unassigned | run |
| `revCount` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `planId` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | get, stableId, run, run | get@APIDACS/src/apidacs/lifecycle.ts:809, stableId@APIDACS/src/apidacs/lifecycle.ts:814, run@APIDACS/src/apidacs/lifecycle.ts:825 | unassigned | get |
| `filePath` (`APIDACS/src/apidacs/lifecycle.ts`) | `TRANSFORMED` | get, get, get, all, run, stableId, run | get@APIDACS/src/apidacs/lifecycle.ts:417, get@APIDACS/src/apidacs/lifecycle.ts:422, get@APIDACS/src/apidacs/lifecycle.ts:428 | unassigned | get |
| `symbol` (`APIDACS/src/apidacs/lifecycle.ts`) | `TRANSFORMED` | get, get, run | get@APIDACS/src/apidacs/lifecycle.ts:422, get@APIDACS/src/apidacs/lifecycle.ts:428, run@APIDACS/src/apidacs/lifecycle.ts:592 | unassigned | get |
| `testsList` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | ui-or-service-consumer (APIDACS/src/apidacs/lifecycle.ts) | none |
| `state` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | ui-or-service-consumer (APIDACS/src/apidacs/lifecycle.ts) | none |
| `plan` (`APIDACS/src/apidacs/lifecycle.ts`) | `PROPAGATED` | none | return@APIDACS/src/apidacs/lifecycle.ts:805 | unassigned | return@APIDACS/src/apidacs/lifecycle.ts:805 |
| `approvalId` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | run | run@APIDACS/src/apidacs/lifecycle.ts:824, return@APIDACS/src/apidacs/lifecycle.ts:846 | unassigned | run |
| `current` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `scanRes` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `refreshed` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `notObservedNow` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `isNoChangeDisposition` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `staticPassed` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `reopenedCount` (`APIDACS/src/apidacs/lifecycle.ts`) | `TRANSFORMED` | run | run@APIDACS/src/apidacs/lifecycle.ts:964 | unassigned | run |
| `regressionPassed` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `overallPassed` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `runId` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | stableId, run, stableId, run, run | stableId@APIDACS/src/apidacs/lifecycle.ts:918, run@APIDACS/src/apidacs/lifecycle.ts:927, stableId@APIDACS/src/apidacs/lifecycle.ts:941 | unassigned | stableId |
| `regId` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | run | run@APIDACS/src/apidacs/lifecycle.ts:960 | unassigned | run |
| `cur` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `f` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `disposition` (`APIDACS/src/apidacs/lifecycle.ts`) | `TRANSFORMED` | run, run, run, run, includes, run | run@APIDACS/src/apidacs/lifecycle.ts:624, run@APIDACS/src/apidacs/lifecycle.ts:632, run@APIDACS/src/apidacs/lifecycle.ts:680 | unassigned | run |
| `classification` (`APIDACS/src/apidacs/lifecycle.ts`) | `TRANSFORMED` | run, run, run, run, run | run@APIDACS/src/apidacs/lifecycle.ts:617, run@APIDACS/src/apidacs/lifecycle.ts:632, run@APIDACS/src/apidacs/lifecycle.ts:673 | unassigned | run |
| `inv` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `isNoChange` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `ver` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `reg` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `appr` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `curState` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | ui-or-service-consumer (APIDACS/src/apidacs/lifecycle.ts) | none |
| `refreshedState` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | ui-or-service-consumer (APIDACS/src/apidacs/lifecycle.ts) | none |
| `closureId` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | run | run@APIDACS/src/apidacs/lifecycle.ts:1113 | unassigned | run |
| `finalRationale` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | run, registry.transitionFindingState | run@APIDACS/src/apidacs/lifecycle.ts:1118, registry.transitionFindingState@APIDACS/src/apidacs/lifecycle.ts:1135 | unassigned | run |
| `immutableHash` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | run | run@APIDACS/src/apidacs/lifecycle.ts:1127 | unassigned | run |
| `upstream` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `downstream` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `features` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `tests` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `hasUnknown` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `totalRefs` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `severity` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `project` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `mode` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | runtime-pipeline (APIDACS/src/apidacs/lifecycle.ts) | none |
| `consistency` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `now` (`APIDACS/src/apidacs/lifecycle.ts`) | `CONSUMED` | stableId, run, run, run, run, run, insertObservation, run, insertObservation, stableId, run, run, run, run, run, run, stableId, run, stableId, run, stableId, stableId, run, stableId, run, run, run, run, stableId, run | stableId@APIDACS/src/apidacs/lifecycle.ts:56, run@APIDACS/src/apidacs/lifecycle.ts:101, run@APIDACS/src/apidacs/lifecycle.ts:102 | unassigned | stableId |
| `totalFiles` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `totalVariables` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `totalFunctions` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `totalTypes` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `totalFeatures` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `totalEdges` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `openFindings` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `newRegressions` (`APIDACS/src/apidacs/lifecycle.ts`) | `TRANSFORMED` | run | run@APIDACS/src/apidacs/lifecycle.ts:963 | unassigned | run |
| `staleFindings` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `cyclesDetected` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `blockingFindings` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `unresolvedCount` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `blockingReasons` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `warnings` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `reviewRequiredReasons` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `incompleteReasons` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `decision` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `exitCode` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `rows` (`APIDACS/src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `sumsPath` (`APIDACS/src/apidacs/packager.ts`) | `CONSUMED` | fs.existsSync, fs.readFileSync | fs.existsSync@APIDACS/src/apidacs/packager.ts:64, fs.readFileSync@APIDACS/src/apidacs/packager.ts:65 | unassigned | fs.existsSync |
| `map` (`APIDACS/src/apidacs/packager.ts`) | `PROPAGATED` | none | return@APIDACS/src/apidacs/packager.ts:64, return@APIDACS/src/apidacs/packager.ts:72 | unassigned | return@APIDACS/src/apidacs/packager.ts:64 |
| `lines` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `line` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `match` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `cfg` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `cliBundlePath` (`APIDACS/src/apidacs/packager.ts`) | `CONSUMED` | fs.existsSync, fs.statSync | fs.existsSync@APIDACS/src/apidacs/packager.ts:79, fs.statSync@APIDACS/src/apidacs/packager.ts:80 | unassigned | fs.existsSync |
| `cliExists` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `cliSize` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `seaName` (`APIDACS/src/apidacs/packager.ts`) | `CONSUMED` | path.join | path.join@APIDACS/src/apidacs/packager.ts:88 | unassigned | path.join |
| `nativeSeaBinaryPath` (`APIDACS/src/apidacs/packager.ts`) | `CONSUMED` | fs.existsSync, fs.statSync | fs.existsSync@APIDACS/src/apidacs/packager.ts:89, fs.statSync@APIDACS/src/apidacs/packager.ts:90 | unassigned | fs.existsSync |
| `seaExists` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `seaSize` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `universalZipPath` (`APIDACS/src/apidacs/packager.ts`) | `CONSUMED` | fs.existsSync, fs.statSync | fs.existsSync@APIDACS/src/apidacs/packager.ts:93, fs.statSync@APIDACS/src/apidacs/packager.ts:94 | unassigned | fs.existsSync |
| `universalZipExists` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `universalZipSizeBytes` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `installerDir` (`APIDACS/src/apidacs/packager.ts`) | `CONSUMED` | fs.existsSync, fs.readdirSync, path.join | fs.existsSync@APIDACS/src/apidacs/packager.ts:99, fs.readdirSync@APIDACS/src/apidacs/packager.ts:101, path.join@APIDACS/src/apidacs/packager.ts:107 | unassigned | fs.existsSync |
| `debPackageName` (`APIDACS/src/apidacs/packager.ts`) | `TRANSFORMED` | Boolean | Boolean@APIDACS/src/apidacs/packager.ts:151 | unassigned | Boolean |
| `debPackageSizeBytes` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `debFiles` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `iconsDir` (`APIDACS/src/apidacs/packager.ts`) | `CONSUMED` | path.join, path.join, path.join | path.join@APIDACS/src/apidacs/packager.ts:113, path.join@APIDACS/src/apidacs/packager.ts:114, path.join@APIDACS/src/apidacs/packager.ts:115 | unassigned | path.join |
| `iconsPresent` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `releaseDir` (`APIDACS/src/apidacs/packager.ts`) | `CONSUMED` | path.join, fs.existsSync, readSha256Sums, fs.readdirSync, path.join, path.join, path.join | path.join@APIDACS/src/apidacs/packager.ts:62, fs.existsSync@APIDACS/src/apidacs/packager.ts:119, readSha256Sums@APIDACS/src/apidacs/packager.ts:120 | unassigned | path.join |
| `releaseDirExists` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `shaMap` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `releaseArtifacts` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `filename` (`APIDACS/src/apidacs/packager.ts`) | `TRANSFORMED` | path.join, detectArtifactPlatform | path.join@APIDACS/src/apidacs/packager.ts:125, detectArtifactPlatform@APIDACS/src/apidacs/packager.ts:134 | unassigned | path.join |
| `stat` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `digest` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `outDir` (`APIDACS/src/apidacs/packager.ts`) | `CONSUMED` | ensureDir, path.join | ensureDir@APIDACS/src/apidacs/packager.ts:196, path.join@APIDACS/src/apidacs/packager.ts:197 | unassigned | ensureDir |
| `outFile` (`APIDACS/src/apidacs/packager.ts`) | `CONSUMED` | fs.existsSync, fs.statSync | fs.existsSync@APIDACS/src/apidacs/packager.ts:209, fs.statSync@APIDACS/src/apidacs/packager.ts:209 | unassigned | fs.existsSync |
| `sizeBytes` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `scriptPath` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `res` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `absRoot` (`APIDACS/src/apidacs/packager.ts`) | `CONSUMED` | loadReleaseConfig, path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join, safeSpawn, path.join, safeSpawn, path.join, safeSpawn, path.join, buildCliBundleSync, path.join | loadReleaseConfig@APIDACS/src/apidacs/packager.ts:77, path.join@APIDACS/src/apidacs/packager.ts:78, path.join@APIDACS/src/apidacs/packager.ts:88 | unassigned | loadReleaseConfig |
| `cliPath` (`APIDACS/src/apidacs/packager.ts`) | `CONSUMED` | fs.existsSync, fs.readFileSync | fs.existsSync@APIDACS/src/apidacs/packager.ts:236, fs.readFileSync@APIDACS/src/apidacs/packager.ts:244 | unassigned | fs.existsSync |
| `built` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `zip` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `filesToInclude` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `rel` (`APIDACS/src/apidacs/packager.ts`) | `CONSUMED` | path.join, zip.file | path.join@APIDACS/src/apidacs/packager.ts:276, zip.file@APIDACS/src/apidacs/packager.ts:282 | unassigned | path.join |
| `full` (`APIDACS/src/apidacs/packager.ts`) | `CONSUMED` | fs.statSync, fs.readFileSync, fs.existsSync, fs.readFileSync | fs.statSync@APIDACS/src/apidacs/packager.ts:126, fs.readFileSync@APIDACS/src/apidacs/packager.ts:130, fs.existsSync@APIDACS/src/apidacs/packager.ts:277 | unassigned | fs.statSync |
| `isExec` (`APIDACS/src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `platform` (`APIDACS/src/apidacs/platform.ts`) | `READ` | none | none | unassigned | none |
| `absRoot` (`APIDACS/src/apidacs/platform.ts`) | `CONSUMED` | path.relative | path.relative@APIDACS/src/apidacs/platform.ts:39 | unassigned | path.relative |
| `absTarget` (`APIDACS/src/apidacs/platform.ts`) | `CONSUMED` | path.relative | path.relative@APIDACS/src/apidacs/platform.ts:39 | unassigned | path.relative |
| `rel` (`APIDACS/src/apidacs/platform.ts`) | `READ` | none | none | unassigned | none |
| `absBase` (`APIDACS/src/apidacs/platform.ts`) | `TRANSFORMED` | path.resolve | path.resolve@APIDACS/src/apidacs/platform.ts:48 | unassigned | path.resolve |
| `resolved` (`APIDACS/src/apidacs/platform.ts`) | `TRANSFORMED` | none | return@APIDACS/src/apidacs/platform.ts:52 | unassigned | return@APIDACS/src/apidacs/platform.ts:52 |
| `normalized` (`APIDACS/src/apidacs/platform.ts`) | `CONSUMED` | update | update@APIDACS/src/apidacs/platform.ts:61 | unassigned | update |
| `digest` (`APIDACS/src/apidacs/platform.ts`) | `READ` | none | none | unassigned | none |
| `result` (`APIDACS/src/apidacs/platform.ts`) | `READ` | none | none | ui-or-service-consumer (APIDACS/src/apidacs/platform.ts) | none |
| `SCHEMA_VERSION` (`APIDACS/src/apidacs/registry.ts`) | `CONSUMED` | get, run | get@APIDACS/src/apidacs/registry.ts:540, run@APIDACS/src/apidacs/registry.ts:544 | unassigned | get |
| `resolvedRoot` (`APIDACS/src/apidacs/registry.ts`) | `CONSUMED` | path.join | path.join@APIDACS/src/apidacs/registry.ts:31 | unassigned | path.join |
| `apidacsDir` (`APIDACS/src/apidacs/registry.ts`) | `CONSUMED` | ensureDir, path.join | ensureDir@APIDACS/src/apidacs/registry.ts:32, path.join@APIDACS/src/apidacs/registry.ts:33 | unassigned | ensureDir |
| `result` (`APIDACS/src/apidacs/registry.ts`) | `PROPAGATED` | none | return@APIDACS/src/apidacs/registry.ts:50 | ui-or-service-consumer (APIDACS/src/apidacs/registry.ts) | return@APIDACS/src/apidacs/registry.ts:50 |
| `dir` (`APIDACS/src/apidacs/registry.ts`) | `CONSUMED` | path.join | path.join@APIDACS/src/apidacs/registry.ts:63 | unassigned | path.join |
| `backupDir` (`APIDACS/src/apidacs/registry.ts`) | `CONSUMED` | ensureDir, path.join | ensureDir@APIDACS/src/apidacs/registry.ts:64, path.join@APIDACS/src/apidacs/registry.ts:68 | unassigned | ensureDir |
| `stamp` (`APIDACS/src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `target` (`APIDACS/src/apidacs/registry.ts`) | `CONSUMED` | fs.copyFileSync | fs.copyFileSync@APIDACS/src/apidacs/registry.ts:70, return@APIDACS/src/apidacs/registry.ts:71 | unassigned | fs.copyFileSync |
| `existing` (`APIDACS/src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `absRoot` (`APIDACS/src/apidacs/registry.ts`) | `CONSUMED` | path.basename, run | path.basename@APIDACS/src/apidacs/registry.ts:563, run@APIDACS/src/apidacs/registry.ts:568 | unassigned | path.basename |
| `projName` (`APIDACS/src/apidacs/registry.ts`) | `CONSUMED` | run | run@APIDACS/src/apidacs/registry.ts:568 | unassigned | run |
| `id` (`APIDACS/src/apidacs/registry.ts`) | `CONSUMED` | get, run, run | get@APIDACS/src/apidacs/registry.ts:552, run@APIDACS/src/apidacs/registry.ts:568, run@APIDACS/src/apidacs/registry.ts:599 | unassigned | get |
| `row` (`APIDACS/src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `current` (`APIDACS/src/apidacs/registry.ts`) | `TRANSFORMED` | stableId, run | stableId@APIDACS/src/apidacs/registry.ts:626, run@APIDACS/src/apidacs/registry.ts:633 | unassigned | stableId |
| `allowed` (`APIDACS/src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `now` (`APIDACS/src/apidacs/registry.ts`) | `CONSUMED` | run, run, run, stableId, run | run@APIDACS/src/apidacs/registry.ts:568, run@APIDACS/src/apidacs/registry.ts:568, run@APIDACS/src/apidacs/registry.ts:582 | unassigned | run |
| `histId` (`APIDACS/src/apidacs/registry.ts`) | `CONSUMED` | run | run@APIDACS/src/apidacs/registry.ts:633 | unassigned | run |
| `insertFile` (`APIDACS/src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `f` (`APIDACS/src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `insertVar` (`APIDACS/src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `v` (`APIDACS/src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `insertFn` (`APIDACS/src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `fn` (`APIDACS/src/apidacs/registry.ts`) | `CONSUMED` | fn | fn@APIDACS/src/apidacs/registry.ts:48 | unassigned | fn |
| `insertType` (`APIDACS/src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `t` (`APIDACS/src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `insertFeat` (`APIDACS/src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `feat` (`APIDACS/src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `insertEdge` (`APIDACS/src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `e` (`APIDACS/src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `insertTest` (`APIDACS/src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `tst` (`APIDACS/src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `issues` (`APIDACS/src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `fkErrors` (`APIDACS/src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `dupIds` (`APIDACS/src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `closedWithoutRecord` (`APIDACS/src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `missingFiles` (`APIDACS/src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `VALID_SIGNING_PROFILES` (`APIDACS/src/apidacs/release-config.ts`) | `READ` | none | none | unassigned | none |
| `DEFAULT_RELEASE_CONFIG` (`APIDACS/src/apidacs/release-config.ts`) | `CONSUMED` | validateAndNormalizeReleaseConfig | validateAndNormalizeReleaseConfig@APIDACS/src/apidacs/release-config.ts:109 | runtime-pipeline (APIDACS/src/apidacs/release-config.ts) | validateAndNormalizeReleaseConfig |
| `cleaned` (`APIDACS/src/apidacs/release-config.ts`) | `READ` | none | none | unassigned | none |
| `versionRaw` (`APIDACS/src/apidacs/release-config.ts`) | `CONSUMED` | test | test@APIDACS/src/apidacs/release-config.ts:57 | unassigned | test |
| `maintainerName` (`APIDACS/src/apidacs/release-config.ts`) | `READ` | none | none | unassigned | none |
| `maintainerEmail` (`APIDACS/src/apidacs/release-config.ts`) | `CONSUMED` | test | test@APIDACS/src/apidacs/release-config.ts:63 | unassigned | test |
| `bundleId` (`APIDACS/src/apidacs/release-config.ts`) | `CONSUMED` | test | test@APIDACS/src/apidacs/release-config.ts:68 | unassigned | test |
| `repository` (`APIDACS/src/apidacs/release-config.ts`) | `TRANSFORMED` | test | test@APIDACS/src/apidacs/release-config.ts:78 | unassigned | test |
| `defaultOperator` (`APIDACS/src/apidacs/release-config.ts`) | `READ` | none | none | unassigned | none |
| `defaultApprover` (`APIDACS/src/apidacs/release-config.ts`) | `READ` | none | none | unassigned | none |
| `signingProfile` (`APIDACS/src/apidacs/release-config.ts`) | `READ` | none | none | unassigned | none |
| `parsed` (`APIDACS/src/apidacs/release-config.ts`) | `CONSUMED` | validateAndNormalizeReleaseConfig | validateAndNormalizeReleaseConfig@APIDACS/src/apidacs/release-config.ts:109 | unassigned | validateAndNormalizeReleaseConfig |
| `current` (`APIDACS/src/apidacs/release-config.ts`) | `CONSUMED` | validateAndNormalizeReleaseConfig | validateAndNormalizeReleaseConfig@APIDACS/src/apidacs/release-config.ts:120 | unassigned | validateAndNormalizeReleaseConfig |
| `normalized` (`APIDACS/src/apidacs/release-config.ts`) | `CONSUMED` | JSON.stringify | JSON.stringify@APIDACS/src/apidacs/release-config.ts:123, return@APIDACS/src/apidacs/release-config.ts:124 | unassigned | JSON.stringify |
| `filePath` (`APIDACS/src/apidacs/release-config.ts`) | `CONSUMED` | fs.existsSync, fs.readFileSync, path.dirname, fs.writeFileSync | fs.existsSync@APIDACS/src/apidacs/release-config.ts:104, fs.readFileSync@APIDACS/src/apidacs/release-config.ts:108, path.dirname@APIDACS/src/apidacs/release-config.ts:122 | unassigned | fs.existsSync |
| `dir` (`APIDACS/src/apidacs/selftest.ts`) | `CONSUMED` | path.join, fn, fs.rmSync, engine.runFullScanAndLifecycle, reg.ensureProject, path.join, engine.runFullScanAndLifecycle, reg.ensureProject, engine.runFullScanAndLifecycle, reg.ensureProject, engine.runFullScanAndLifecycle, reg.ensureProject, engine.runFullScanAndLifecycle, engine.runFullScanAndLifecycle, engine.runFullScanAndLifecycle, reg.ensureProject, engine.runFullScanAndLifecycle, reg.ensureProject, engine.runFullScanAndLifecycle, reg.ensureProject, engine.runFullScanAndLifecycle, path.join, engine.runFullScanAndLifecycle, engine.runFullScanAndLifecycle, path.join, engine.verifyFinding, path.join, engine.runFullScanAndLifecycle, engine.runFullScanAndLifecycle, path.join, engine.runFullScanAndLifecycle, path.join, engine.runFullScanAndLifecycle, engine.runFullScanAndLifecycle, generateAllMarkdownDocs, validateDocumentationConsistency, getDocsDir, validateDocumentationConsistency, engine.runFullScanAndLifecycle, path.join, engine.runFullScanAndLifecycle, engine.evaluateCompliance, engine.evaluateCompliance, engine.runFullScanAndLifecycle | path.join@APIDACS/src/apidacs/selftest.ts:32, fn@APIDACS/src/apidacs/selftest.ts:36, fs.rmSync@APIDACS/src/apidacs/selftest.ts:38 | unassigned | path.join |
| `target` (`APIDACS/src/apidacs/selftest.ts`) | `CONSUMED` | path.dirname, fs.writeFileSync | path.dirname@APIDACS/src/apidacs/selftest.ts:33, fs.writeFileSync@APIDACS/src/apidacs/selftest.ts:34 | unassigned | path.dirname |
| `results` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | ui-or-service-consumer (APIDACS/src/apidacs/selftest.ts) | none |
| `start` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `details` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `sourceAfter` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `found` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `res` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `broken` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `skipF` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `emptyAssertF` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `findings` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `dynF` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `first` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `firstFindings` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `second` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `secondFindings` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `blockedWithoutApproval` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `plan` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `ver` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `closure` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `reopened` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `fid` (`APIDACS/src/apidacs/selftest.ts`) | `TRANSFORMED` | engine.closeFinding, engine.createRemediationPlan, engine.verifyFinding, engine.closeFinding | engine.closeFinding@APIDACS/src/apidacs/selftest.ts:339, engine.createRemediationPlan@APIDACS/src/apidacs/selftest.ts:346, engine.verifyFinding@APIDACS/src/apidacs/selftest.ts:353 | unassigned | engine.closeFinding |
| `s2` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `s3` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `after` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `check1` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `check2` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `strictEval` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `auditEval` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `msg` (`APIDACS/src/apidacs/selftest.ts`) | `PROPAGATED` | none | return@APIDACS/src/apidacs/selftest.ts:89, return@APIDACS/src/apidacs/selftest.ts:115, return@APIDACS/src/apidacs/selftest.ts:139 | unassigned | return@APIDACS/src/apidacs/selftest.ts:89 |
| `reg` (`APIDACS/src/apidacs/selftest.ts`) | `CONSUMED` | generateAllMarkdownDocs, validateDocumentationConsistency, validateDocumentationConsistency | generateAllMarkdownDocs@APIDACS/src/apidacs/selftest.ts:423, validateDocumentationConsistency@APIDACS/src/apidacs/selftest.ts:424, validateDocumentationConsistency@APIDACS/src/apidacs/selftest.ts:429 | unassigned | generateAllMarkdownDocs |
| `engine` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `s1` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `beforeCount` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `rolledBack` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `afterCount` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `passed` (`APIDACS/src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `VALID_STATE_TRANSITIONS` (`APIDACS/src/apidacs/types.ts`) | `PROPAGATED` | none | none | ui-or-service-consumer (APIDACS/src/apidacs/types.ts) | module-export |
| `res` (`APIDACS/src/components/AcceptanceView.tsx`) | `READ` | none | none | unassigned | none |
| `data` (`APIDACS/src/components/AcceptanceView.tsx`) | `CONSUMED` | setSuite | setSuite@APIDACS/src/components/AcceptanceView.tsx:14 | ui-or-service-consumer (APIDACS/src/components/AcceptanceView.tsx) | setSuite |
| `res` (`APIDACS/src/components/ArchitectureView.tsx`) | `READ` | none | none | unassigned | none |
| `data` (`APIDACS/src/components/ArchitectureView.tsx`) | `READ` | none | none | ui-or-service-consumer (APIDACS/src/components/ArchitectureView.tsx) | none |
| `q` (`APIDACS/src/components/ArchitectureView.tsx`) | `CONSUMED` | includes, includes, includes, includes, includes, includes, includes, includes, includes | includes@APIDACS/src/components/ArchitectureView.tsx:150, includes@APIDACS/src/components/ArchitectureView.tsx:150, includes@APIDACS/src/components/ArchitectureView.tsx:193 | unassigned | includes |
| `STARTER_PROMPTS` (`APIDACS/src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `threadEndRef` (`APIDACS/src/components/ChatView.tsx`) | `PROPAGATED` | none | jsx@APIDACS/src/components/ChatView.tsx:327 | unassigned | jsx@APIDACS/src/components/ChatView.tsx:327 |
| `activeRole` (`APIDACS/src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `activeModel` (`APIDACS/src/components/ChatView.tsx`) | `READ` | none | none | runtime-pipeline (APIDACS/src/components/ChatView.tsx) | none |
| `trimmed` (`APIDACS/src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `userTurn` (`APIDACS/src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `assistantId` (`APIDACS/src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `placeholderTurn` (`APIDACS/src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `historyForApi` (`APIDACS/src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `response` (`APIDACS/src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `errPayload` (`APIDACS/src/components/ChatView.tsx`) | `READ` | none | none | ui-or-service-consumer (APIDACS/src/components/ChatView.tsx) | none |
| `reader` (`APIDACS/src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `decoder` (`APIDACS/src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `buffer` (`APIDACS/src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `events` (`APIDACS/src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `evt` (`APIDACS/src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `line` (`APIDACS/src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `payloadStr` (`APIDACS/src/components/ChatView.tsx`) | `CONSUMED` | JSON.parse | JSON.parse@APIDACS/src/components/ChatView.tsx:122 | ui-or-service-consumer (APIDACS/src/components/ChatView.tsx) | JSON.parse |
| `parsed` (`APIDACS/src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `msg` (`APIDACS/src/components/ChatView.tsx`) | `CONSUMED` | setErrorMsg | setErrorMsg@APIDACS/src/components/ChatView.tsx:135 | unassigned | setErrorMsg |
| `nextRole` (`APIDACS/src/components/ChatView.tsx`) | `TRANSFORMED` | setSelectedRoleId | setSelectedRoleId@APIDACS/src/components/ChatView.tsx:197 | unassigned | setSelectedRoleId |
| `roleMeta` (`APIDACS/src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `res` (`APIDACS/src/components/DocsView.tsx`) | `READ` | none | none | unassigned | none |
| `data` (`APIDACS/src/components/DocsView.tsx`) | `READ` | none | none | ui-or-service-consumer (APIDACS/src/components/DocsView.tsx) | none |
| `CLI_REFERENCE` (`APIDACS/src/components/ExecutablesView.tsx`) | `READ` | none | none | unassigned | none |
| `res` (`APIDACS/src/components/ExecutablesView.tsx`) | `READ` | none | none | unassigned | none |
| `data` (`APIDACS/src/components/ExecutablesView.tsx`) | `READ` | none | none | ui-or-service-consumer (APIDACS/src/components/ExecutablesView.tsx) | none |
| `filtered` (`APIDACS/src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `q` (`APIDACS/src/components/FindingsView.tsx`) | `CONSUMED` | includes, includes, includes, includes | includes@APIDACS/src/components/FindingsView.tsx:43, includes@APIDACS/src/components/FindingsView.tsx:44, includes@APIDACS/src/components/FindingsView.tsx:45 | unassigned | includes |
| `res` (`APIDACS/src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `data` (`APIDACS/src/components/FindingsView.tsx`) | `CONSUMED` | setDetail | setDetail@APIDACS/src/components/FindingsView.tsx:65 | ui-or-service-consumer (APIDACS/src/components/FindingsView.tsx) | setDetail |
| `isSelected` (`APIDACS/src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `tone` (`APIDACS/src/components/OverviewView.tsx`) | `READ` | none | none | unassigned | none |
| `metrics` (`APIDACS/src/components/OverviewView.tsx`) | `READ` | none | none | unassigned | none |
| `distDir` (`APIDACS/vite.config.ts`) | `CONSUMED` | path.resolve, fs.existsSync | path.resolve@APIDACS/vite.config.ts:24, fs.existsSync@APIDACS/vite.config.ts:25 | unassigned | path.resolve |
| `srcAssets` (`APIDACS/vite.config.ts`) | `CONSUMED` | fs.existsSync, fs.cpSync | fs.existsSync@APIDACS/vite.config.ts:25, fs.cpSync@APIDACS/vite.config.ts:26 | unassigned | fs.existsSync |
| `distAssets` (`APIDACS/vite.config.ts`) | `CONSUMED` | fs.cpSync | fs.cpSync@APIDACS/vite.config.ts:26 | unassigned | fs.cpSync |
