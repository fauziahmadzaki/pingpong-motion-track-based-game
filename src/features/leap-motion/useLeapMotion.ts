import { useState, useEffect} from 'react';

export interface HandData {
  id: number;
  type: 'left' | 'right';
  confidence: number;
  palm: {
    position: { x: number; y: number; z: number };
    velocity: { x: number; y: number; z: number };
    normal: { x: number; y: number; z: number };
  };
  grab_strength: number;
  pinch_strength: number;
  pinch_distance: number;
  fingers: any[];
}

export interface FrameData {
  frame_id: number;
  timestamp: number;
  hands_count: number;
  hands: HandData[];
}

export const leapState = {
  isConnected: false,
  latestFrame: null as FrameData | null,
};

let eventSource: EventSource | null = null;

export const initLeapMotion = (sseUrl = 'http://localhost:5000/api/stream') => {
  if (eventSource) return;

  eventSource = new EventSource(sseUrl);

  eventSource.onopen = () => {
    console.log('SSE connection established');
    leapState.isConnected = true;
  };

  eventSource.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      if (data.heartbeat) return;
      leapState.latestFrame = data;
    } catch (error) {
      console.error('Error parsing SSE data:', error);
    }
  };

  eventSource.onerror = (error) => {
    console.error('SSE Error:', error);
    leapState.isConnected = false;
  };
};

export const useLeapMotion = () => {
  // We use a simple interval or state just to trigger re-renders for the connection status
  const [isConnected, setIsConnected] = useState(leapState.isConnected);

  useEffect(() => {
    initLeapMotion();
    const interval = setInterval(() => {
      if (isConnected !== leapState.isConnected) {
        setIsConnected(leapState.isConnected);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [isConnected]);

  return {
    isConnected,
    get latestFrame() { return leapState.latestFrame; }
  };
};
