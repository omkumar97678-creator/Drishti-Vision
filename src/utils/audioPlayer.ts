/**
 * Decodes and queues 24kHz PCM16 audio chunks for gapless high-fidelity playback.
 */

let audioCtx24: AudioContext | null = null;
let nextStartTime = 0;

export function initAudioPlayer() {
  if (!audioCtx24 || audioCtx24.state === 'closed') {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    audioCtx24 = new AudioCtx({ sampleRate: 24000 });
    nextStartTime = 0;
    console.log('[Drishti] Audio player primed at 24000Hz.');
  }
}

function base64ToAudioBuffer(ctx: AudioContext, base64: string): AudioBuffer {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }

  // 16-bit PCM equates to 2 bytes per sample
  const numSamples = len / 2;
  const samples = new Int16Array(bytes.buffer, bytes.byteOffset, numSamples);

  // Build a single-channel (mono) buffer at 24000Hz
  const audioBuffer = ctx.createBuffer(1, numSamples, 24000);
  const channelData = audioBuffer.getChannelData(0);

  for (let i = 0; i < numSamples; i++) {
    channelData[i] = samples[i] / 32768.0; // Normalize float value range
  }

  return audioBuffer;
}

export function playAudioChunk(base64Audio: string) {
  try {
    if (!audioCtx24) {
      initAudioPlayer();
    }

    if (audioCtx24 && audioCtx24.state === 'suspended') {
      audioCtx24.resume();
    }

    const buffer = base64ToAudioBuffer(audioCtx24!, base64Audio);
    const sourceNode = audioCtx24!.createBufferSource();
    sourceNode.buffer = buffer;
    sourceNode.connect(audioCtx24!.destination);

    const currentTime = audioCtx24!.currentTime;

    // Synchronize play queue schedule index safely
    if (nextStartTime < currentTime) {
      nextStartTime = currentTime;
    }

    sourceNode.start(nextStartTime);
    nextStartTime += buffer.duration;
  } catch (err) {
    console.error('[Drishti] Playback chunk ingestion error:', err);
  }
}

export function stopAudioPlayback() {
  if (audioCtx24) {
    if (audioCtx24.state !== 'closed') {
      audioCtx24.close();
    }
    audioCtx24 = null;
  }
  nextStartTime = 0;
  console.log('[Drishti] Audio playback stopped and synchronized timeline reset.');
}
