# Module, File, and Element Dependencies

Total edges: 7

| Type | Source | Target | Location | Confidence |
|---|---|---|---|---|
| `FILE_IMPORT` | `src/SettingsPanel.tsx` | `src/audioConfig.ts` | `src/SettingsPanel.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/moduleA.ts` | `src/moduleB.ts` | `src/moduleA.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/moduleB.ts` | `src/moduleA.ts` | `src/moduleB.ts:1` | `CONFIRMED` |
| `FUNCTION_CALL` | `SettingsPanel()` | `logSampleRate()` | `src/SettingsPanel.tsx:3` | `CONFIRMED` |
| `FUNCTION_CALL` | `logSampleRate()` | `console.log()` | `src/audioConfig.ts:5` | `CONFIRMED` |
| `FUNCTION_CALL` | `helperA()` | `helperB()` | `src/moduleA.ts:2` | `CONFIRMED` |
| `FUNCTION_CALL` | `helperB()` | `helperA()` | `src/moduleB.ts:2` | `CONFIRMED` |
