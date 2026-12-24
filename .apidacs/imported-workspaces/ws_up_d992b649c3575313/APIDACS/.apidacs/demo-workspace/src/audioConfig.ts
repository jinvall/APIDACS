// Controlled Synthetic Project Fixture for APIDACS Lifecycle Exploration
export const defaultSampleRate = 44100;
export let userSelectedSampleRate = 96000;

export function logSampleRate() {
  console.log('Selected sample rate:', userSelectedSampleRate);
}

export function initAudioEngine(requestedConfig: { sampleRate: number }) {
  // Disconnected data flow: ignores requestedConfig and uses hardcoded 44100
  return 44100;
}
