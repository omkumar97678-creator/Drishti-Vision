import { useState, useEffect, useRef } from 'react';
import { SessionStatus } from '../types';
import { SYSTEM_PROMPT } from '../constants/systemPrompt';
import { startMicStream, stopMicStream, muteMicStream } from '../utils/audioStreamer';
import { initAudioPlayer, playAudioChunk, stopAudioPlayback } from '../utils/audioPlayer';
import { startScreenCapture, stopScreenCapture } from '../utils/screenCapture';

/**
 * Main hook to coordinate the Drishti Real-Time Gemini Live session.
 * Connects directly from browser UI to Google API endpoint via Bidirectional WebSocket channels.
 */
export function useGeminiSession(onResponseText?: (text: string) => void) {
  const [status, setStatus] = useState<SessionStatus>('OFFLINE');
  const [isMuted, setIsMuted] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [lastResponse, setLastResponse] = useState('');

  const wsRef = useRef<WebSocket | null>(null);
  const accumulatedTextRef = useRef('');
  const isMutedRef = useRef(isMuted);

  // Sync isMuted value to bypass closure snapshot issues
  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    return () => {
      cleanup();
    };
  }, []);

  const cleanup = () => {
    stopMicStream();
    stopScreenCapture();
    stopAudioPlayback();
    if (wsRef.current) {
      if (wsRef.current.readyState === WebSocket.OPEN || wsRef.current.readyState === WebSocket.CONNECTING) {
        wsRef.current.close();
      }
      wsRef.current = null;
    }
  };

  const startSession = () => {
    const apiKey = (import.meta as any).env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      alert('[Drishti] Error: VITE_GEMINI_API_KEY environment parameter is missing. Please select Settings > Secrets in AI Studio and configure VITE_GEMINI_API_KEY with your auth token.');
      setStatus('OFFLINE');
      return;
    }

    setStatus('CONNECTING');
    initAudioPlayer();
    setLastResponse('');
    accumulatedTextRef.current = '';

    try {
      // Connect to Google Generative Language WebSocket Live interface endpoint
      const wsUrl = `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1alpha.GenerativeService.BidiGenerateContent?key=${apiKey}`;
      console.log('[Drishti] Opening live websocket tunnel connection to server.');
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        console.log('[Drishti] Tunnel ready. Handshaking configuration parameter structures...');
        setStatus('READY');

        // Prime the assistant's voice personality model
        const setupMsg = {
          setup: {
            model: 'models/gemini-3.1-flash-live-preview',
            generationConfig: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: {
                    voiceName: 'Zephyr'
                  }
                }
              }
            },
            systemInstruction: {
              parts: [{ text: SYSTEM_PROMPT }]
            }
          }
        };
        ws.send(JSON.stringify(setupMsg));

        // Start microphone streaming loop immediately after connection primes
        startMicStream(
          (base64Chunk) => {
            if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN && !isMutedRef.current) {
              const audioInput = {
                realtimeInput: {
                  mediaChunks: [
                    {
                      mimeType: 'audio/pcm;rate=16000',
                      data: base64Chunk
                    }
                  ]
                }
              };
              wsRef.current.send(JSON.stringify(audioInput));
            }
          },
          (err) => {
            console.error('[Drishti] Audio capture error:', err);
            setStatus('OFFLINE');
            cleanup();
          }
        );
      };

      ws.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);

          // Render voice data chunk to play queue
          const audioChunk = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
          if (audioChunk) {
            setStatus('SPEAKING'); // Speak state trigger
            playAudioChunk(audioChunk);
          }

          // Gather text parts
          const textParts = message.serverContent?.modelTurn?.parts;
          if (textParts) {
            for (const part of textParts) {
              if (part.text) {
                accumulatedTextRef.current += part.text;
                setLastResponse(accumulatedTextRef.current);
              }
            }
          }

          // Complete response turn trigger
          if (message.serverContent?.turnComplete) {
            console.log('[Drishti] Turn complete:', accumulatedTextRef.current);
            if (onResponseText && accumulatedTextRef.current) {
              onResponseText(accumulatedTextRef.current);
            }
            accumulatedTextRef.current = '';
            setStatus('LISTENING'); // Fallback to waiting and listening
          }
        } catch (err) {
          console.error('[Drishti] Incoming stream parse failure:', err);
        }
      };

      ws.onerror = (err) => {
        console.error('[Drishti] Raw Socket error connection state:', err);
        setStatus('OFFLINE');
        cleanup();
      };

      ws.onclose = () => {
        console.log('[Drishti] Live connection socket closed by upstream host.');
        setStatus('OFFLINE');
        cleanup();
      };

    } catch (err) {
      console.error('[Drishti] Active connection script failure:', err);
      setStatus('OFFLINE');
      cleanup();
    }
  };

  const endSession = () => {
    console.log('[Drishti] Disconnecting Live Session...');
    cleanup();
    setStatus('OFFLINE');
  };

  const toggleMute = () => {
    setIsMuted((prev) => {
      const nextMuted = !prev;
      muteMicStream(nextMuted);
      return nextMuted;
    });
  };

  const toggleScreenShare = () => {
    if (isScreenSharing) {
      stopScreenCapture();
      setIsScreenSharing(false);
    } else {
      startScreenCapture(
        (base64Frame) => {
          if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
            const videoInput = {
              realtimeInput: {
                mediaChunks: [
                  {
                    mimeType: 'image/jpeg',
                    data: base64Frame
                  }
                ]
              }
            };
            wsRef.current.send(JSON.stringify(videoInput));
            console.log('[Drishti] Dispatched image frame.');
          }
        },
        (isSharing) => {
          setIsScreenSharing(isSharing);
        }
      ).catch((err) => {
        console.warn('[Drishti] User declined viewport selection.', err);
        setIsScreenSharing(false);
      });
    }
  };

  return {
    status,
    isMuted,
    isScreenSharing,
    lastResponse,
    startSession,
    endSession,
    toggleMute,
    toggleScreenShare
  };
}
