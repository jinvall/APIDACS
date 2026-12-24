import { logSampleRate } from './audioConfig';

export function SettingsPanel() {
  const unusedPanelFlag = true;
  return (
    <div>
      <button onClick={() => logSampleRate()}>Apply Audio Settings</button>
      <button onClick={() => {}}>Reset Defaults</button>
    </div>
  );
}
