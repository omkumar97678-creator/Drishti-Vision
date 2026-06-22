/**
 * Captures microphone audio → resamples to 16kHz PCM16 → base64 chunk output.
 */

let audioContext: AudioContext | null = null;
let scriptProcessor: ScriptProcessorNode | null = null;
let mediaStream: MediaStream | null = null;
let mediaStreamSource: MediaStreamAudioSourceNode | null = null;

function floatTo16BitPCM(input: Float32Array): ArrayBuffer {
  const buffer = new ArrayBuffer(input.length * 2);
  const view = new DataView(buffer);
  for (let i = 0; i < input.length; i++) {
    const s = Math.max(-1, Math.min(1, input[i]));
    view.setInt16(i * 2, s < 0 ? s * 0x8000 : s * 0x7FFF, true); // true for little endian
  }
  return buffer;
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export async function startMicStream(
  onAudioChunk: (base64Chunk: string) => void,
  onError: (err: any) => void
) {
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error('Microphone mediaDevices API not supported in this browser context.');
    }
    
    mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    
    // Create AudioContext specifically constrained to 16000 Hz for input stream
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    audioContext = new AudioCtx({ sampleRate: 16000 });
    
    mediaStreamSource = audioContext.createMediaStreamSource(mediaStream);
    
    // Create script processor with standard 4096 buffer size, 1 input, 1 output channel
    scriptProcessor = audioContext.createScriptProcessor(4096, 1, 1);
    
    scriptProcessor.onaudioprocess = (e) => {
      const channelData = e.inputBuffer.getChannelData(0);
      const pcm16Buffer = floatTo16BitPCM(channelData);
      const base64Str = arrayBufferToBase64(pcm16Buffer);
      onAudioChunk(base64Str);
    };
    
    mediaStreamSource.connect(scriptProcessor);
    scriptProcessor.connect(audioContext.destination);
    
    console.log('[Drishti] Microphone active. Recording at 16000Hz 16-bit PCM.');
  } catch (err) {
    console.error('[Drishti] Microphone failed:', err);
    onError(err);
  }
}

export function stopMicStream() {
  if (scriptProcessor) {
    scriptProcessor.disconnect();
    scriptProcessor.onaudioprocess = null;
    scriptProcessor = null;
  }
  if (mediaStreamSource) {
    mediaStreamSource.disconnect();
    mediaStreamSource = null;
  }
  if (audioContext) {
    if (audioContext.state !== 'closed') {
      audioContext.close();
    }
    audioContext = null;
  }
  if (mediaStream) {
    mediaStream.getTracks().forEach(track => track.stop());
    mediaStream = null;
  }
  console.log('[Drishti] Microphone stream disconnected.');
}

export function muteMicStream(muted: boolean) {
  if (mediaStream) {
    mediaStream.getAudioTracks().forEach(track => {
      track.enabled = !muted;
    });
    console.log(`[Drishti] Voice capture track active state: ${!muted}`);
  }
}
