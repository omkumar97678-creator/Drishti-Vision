/**
 * Screen capture utility for Drishti.
 * Handles viewport frame captures and converting them to sequential JPEG chunks.
 */

let screenStream: MediaStream | null = null;
let captureInterval: any = null;
let videoElement: HTMLVideoElement | null = null;
const canvas = typeof document !== 'undefined' ? document.createElement('canvas') : null;

export async function startScreenCapture(
  onFrame: (base64Frame: string) => void,
  onStatusChange: (isSharing: boolean) => void
) {
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
      throw new Error('getDisplayMedia is not supported in this browser or iframe context.');
    }

    screenStream = await navigator.mediaDevices.getDisplayMedia({
      video: {
        width: { ideal: 1280 },
        height: { ideal: 720 },
        frameRate: { ideal: 1 }
      },
      audio: false
    });

    const videoTrack = screenStream.getVideoTracks()[0];
    if (videoTrack) {
      videoTrack.onended = () => {
        console.log('[Drishti] Viewport capture session ended.');
        stopScreenCapture();
        onStatusChange(false);
      };
    }

    // Setup offscreen receiver video elements
    if (!videoElement && typeof document !== 'undefined') {
      videoElement = document.createElement('video');
      videoElement.autoplay = true;
      videoElement.playsInline = true;
      videoElement.style.display = 'none';
      document.body.appendChild(videoElement);
    }

    if (videoElement) {
      videoElement.srcObject = screenStream;
    }

    captureInterval = setInterval(() => {
      if (!videoElement || !canvas || videoElement.videoWidth === 0) return;

      canvas.width = videoElement.videoWidth;
      canvas.height = videoElement.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoElement, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.6);
        const base64Data = dataUrl.split(',')[1];
        if (base64Data) {
          onFrame(base64Data);
        }
      }
    }, 2000);

    onStatusChange(true);
    console.log('[Drishti] Screen share capturing started @ 0.5 FPS (1 frame / 2s).');
  } catch (err) {
    console.error('[Drishti] Screen capture failed to start:', err);
    throw err;
  }
}

export function stopScreenCapture() {
  if (captureInterval) {
    clearInterval(captureInterval);
    captureInterval = null;
  }
  if (screenStream) {
    screenStream.getTracks().forEach(track => track.stop());
    screenStream = null;
  }
  if (videoElement) {
    videoElement.srcObject = null;
    videoElement.remove();
    videoElement = null;
  }
  console.log('[Drishti] Viewport tracking stopped.');
}

export function isScreenSharing(): boolean {
  return screenStream !== null && screenStream.active;
}
