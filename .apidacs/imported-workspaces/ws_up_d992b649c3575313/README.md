# WhisperSense

High-sensitivity Android audio amplification, whisper detection, forensic acoustic timeline, and live transcription platform.

## Core Capabilities

- **Low-Latency PCM Audio Capture (`audio/`)**: Uses `AudioRecord` at 16 / 24 / 44.1 / 48 kHz with `UNPROCESSED` / `VOICE_RECOGNITION` / `MIC` / `VOICE_COMMUNICATION` presets, multi-mic selection (built-in, wired, USB, Bluetooth), hot-plug disconnect recovery, and individual bypass controls for Android hardware AGC, Noise Suppressor, and Acoustic Echo Canceler.
- **Multi-Stage DSP Enhancement (`dsp/`)**:
  - Stage A: Input RMS, peak, average energy, adaptive noise floor, dynamic range, SNR, and clipping percentage.
  - Stage B: Anti-pumping asymmetric Automatic Gain Control (AGC).
  - Stage C: Manual gain (`0..+42 dB`) + soft-knee brickwall limiter.
  - Stage D: Soft-knee Dynamic Range Compressor + downward noise gate.
  - Spectral domain: FFT overlap-add spectral subtraction & Wiener filtering with high-frequency consonant preservation (`1.8–6.5 kHz`), de-reverberation tail attenuation, HPF/LPF/Notch biquad filters, and 5-band speech/whisper EQ.
- **Whisper & Low-Energy Speech Detection (`detection/`)**: Analyzes spectral flatness, zero-crossing rate, high-frequency consonant ratio, formant energy, breathiness, and syllabic temporal modulation with temporal hysteresis.
- **Live Transcription & Offline Reprocessing (`transcription/`)**: Integrates Android `SpeechRecognizer` (preferring `createOnDeviceSpeechRecognizer` on API 31+ and enhanced PCM stream piping via `EXTRA_AUDIO_SOURCE` on API 33+), never fabricates confidence scores or guessed words, and preserves undeciphered speech-like events for later inspection.
- **Forensic Audio Timeline & Session Reconstruction (`recording/`, `data/`)**: Circular pre-event / post-event ring buffers (default 5s / 5s), immutable original WAV vs derived enhanced WAV files, Room persistence, independent Original/Amplified/Enhanced playback with speed & looping, TXT/SRT/JSON/WAV export, and offline reprocessing without re-recording.

## Build & Test Instructions

```bash
./gradlew :app:assembleDebug
./gradlew :app:testDebugUnitTest
```

## Explicit Limitations & Hardware Notes

- **Direct PCM Stream Piping**: Android's `RecognizerIntent.EXTRA_AUDIO_SOURCE` requires Android 13 (API 33+). On API 24–32 devices, WhisperSense still captures, amplifies, detects, and logs all whisper/speech events and WAV clips, while live stream-piped ASR requires API 33+.
- **Digital Amplification Physics**: Digital gain cannot recover acoustic information below the microphone hardware's physical noise floor.
- **Relative dBFS Metering**: All level meters report relative digital full-scale (`dBFS`), not calibrated physical sound pressure levels (`dB SPL`).
