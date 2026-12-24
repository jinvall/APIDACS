# End-to-End Data Flow Map

## Variable Propagation Chains

| Variable | Stage | Passed To Calls | Destinations | Intended Consumer | Actual Consumer |
|---|---|---|---|---|---|
| `unusedPanelFlag` (`src/SettingsPanel.tsx`) | `UNRESOLVED` | none | none | unassigned | none |
| `defaultSampleRate` (`src/audioConfig.ts`) | `PROPAGATED` | none | none | runtime-pipeline (src/audioConfig.ts) | module-export |
| `userSelectedSampleRate` (`src/audioConfig.ts`) | `DISCONNECTED` | none | none | runtime-pipeline (src/audioConfig.ts) | logging-only |
