# WhisperSense Roadmap & Verification Notes

## Completed Milestones
- [x] P0: `AudioRecord` capture engine, device hot-plug manager, hardware effect bypass, immutable original WAV recording, and `ListeningForegroundService`.
- [x] P1: Multi-stage amplification (Input analysis, adaptive AGC, manual gain, soft-knee compressor, brickwall limiter).
- [x] P2: Whisper-sensitive VAD and acoustic feature classifier (spectral flatness, ZCR, HF consonant ratio, formant/modulation).
- [x] P3: Overlap-add spectral subtraction, Wiener filter, de-reverb, biquad HPF/LPF/Notch, 5-band EQ, and Natural/Enhanced/Extreme modes.
- [x] P4: Live transcription adapter with API 31+ on-device ASR preference, API 33+ enhanced PCM stream piping, and uncertainty preservation.
- [x] P5: Room session & forensic event timeline, circular pre/post-roll buffers, independent Original/Amplified/Enhanced playback, and WAV/TXT/SRT/JSON export.
- [x] P6: Live FFT spectrum, rolling spectrogram, telemetry history scrubber, and synchronized session reconstruction viewer.
- [x] P7: Unit and Robolectric validation test suite covering DSP immutability, anti-clipping, whisper detection, circular buffers, WAV roundtrips, WER/CER, and DB persistence.

## Future Enhancements
- [ ] Optional user-imported local Whisper GGUF/ONNX/Vosk model weights via Storage Access Framework (`OpenDocumentTree`) + JNI inference bridge for offline transcription on API 24–32 devices.
- [ ] Acoustic speaker diarization embedding pipeline for multi-speaker separation in offline reprocessing.
- [ ] Hardware SPL reference calibration offset entry for users with an external reference SPL meter.
