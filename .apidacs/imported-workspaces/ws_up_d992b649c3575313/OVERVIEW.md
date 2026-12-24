# WhisperSense Architecture Overview

## Module Breakdown

1. **`audio/`**:
   - `AudioCaptureEngine`: Dedicated `THREAD_PRIORITY_AUDIO` capture loop pushing chunks into a bounded `Channel(capacity = 64, DROP_OLDEST)` so capture never blocks under DSP/ASR load.
   - `MicrophoneDeviceManager`: Monitors `AudioDeviceCallback` for built-in, wired, USB, and Bluetooth input devices and queries supported sample rates.
   - `AudioBufferManager`: Lock-protected `CircularPcmRingBuffer` maintaining configurable pre-event (default 5s) raw and enhanced PCM16 history.
   - `AudioLevelAnalyzer`: Computes RMS, peak, energy EMA, asymmetric noise floor, dynamic range, SNR, and clipping %.

2. **`dsp/`**:
   - `FftProcessor`: Radix-2 Cooley-Tukey FFT/IFFT with Hann windowing.
   - `BiquadFilter` & `AudioEqualizer`: HPF, LPF, Notch (50/60 Hz), and 5-band speech/whisper EQ.
   - `NoiseReducer`: Overlap-add spectral subtraction + decision-directed Wiener filter + de-reverberation with consonant-band protection.
   - `AutomaticGainControl`, `DynamicCompressor`, `GainController`: Multi-stage adaptive amplification and soft-knee brickwall limiting.
   - `WhisperEnhancementEngine`: Runs `Natural`, `Enhanced`, and `Extreme Sensitivity` pipelines while keeping `originalPcm` strictly immutable.

3. **`detection/`**:
   - `VoiceActivityDetector` & `WhisperDetector` & `SpeechClassifier`: Low-energy acoustic event classifier distinguishing normal speech, quiet speech, whispered speech, very faint whispers, breathing, background noise, and uncertain vocal activity.
   - `CalibrationAccumulator`: 3-second ambient profiling for floor-aware max gain and gate defaults.

4. **`transcription/`**:
   - `AndroidSpeechRecognizerAdapter` & `TranscriptionEngine`: Continuous live transcription and offline WAV clip reprocessing, paired with `TimestampManager`, `LanguageManager`, and `TranscriptAccuracyEvaluator` (WER/CER).

5. **`recording/` & `data/` & `service/`**:
   - `EventClipRecorder`: Captures pre-roll + event + post-roll into separate `_orig.wav` and `_enh.wav` files, merging overlapping activity seamlessly.
   - `WhisperDatabase` (Room) & `SettingsDataStore` (Preferences DataStore): Local-only persistence with zero automatic uploads.
   - `ListeningForegroundService`: Explicit `microphone` foreground service with persistent notification and Stop action.
