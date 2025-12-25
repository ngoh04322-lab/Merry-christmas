
import React, { useEffect, useRef } from 'react';
import { GestureState } from '../types';

// Load MediaPipe from CDN
const HANDS_URL = 'https://cdn.jsdelivr.net/npm/@mediapipe/hands';
const CAMERA_URL = 'https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils';

interface HandTrackerProps {
  onGestureChange: (gesture: GestureState) => void;
  onReady: () => void;
  setCameraActive: (active: boolean) => void;
}

export const HandTracker: React.FC<HandTrackerProps> = ({ onGestureChange, onReady, setCameraActive }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let hands: any;
    let camera: any;

    const loadMediaPipe = async () => {
      // Inject scripts manually for this standalone environment
      const scriptHands = document.createElement('script');
      scriptHands.src = `${HANDS_URL}/hands.js`;
      document.head.appendChild(scriptHands);

      const scriptCamera = document.createElement('script');
      scriptCamera.src = `${CAMERA_URL}/camera_utils.js`;
      document.head.appendChild(scriptCamera);

      await new Promise((resolve) => {
        scriptCamera.onload = () => {
          scriptHands.onload = resolve;
        };
      });

      // @ts-ignore
      hands = new window.Hands({
        locateFile: (file: string) => `${HANDS_URL}/${file}`,
      });

      hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5,
      });

      hands.onResults((results: any) => {
        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
          const landmarks = results.multiHandLandmarks[0];
          
          // Basic Gesture Detection
          // Check if fingers are extended (Open Palm) or curled (Fist)
          const isFist = detectFist(landmarks);
          const isOpen = detectOpenPalm(landmarks);

          if (isFist) onGestureChange('FIST');
          else if (isOpen) onGestureChange('OPEN_PALM');
          else onGestureChange('IDLE');
        } else {
          onGestureChange('IDLE');
        }
      });

      if (videoRef.current) {
        // @ts-ignore
        camera = new window.Camera(videoRef.current, {
          onFrame: async () => {
            await hands.send({ image: videoRef.current! });
          },
          width: 640,
          height: 480,
        });
        camera.start();
        setCameraActive(true);
        onReady();
      }
    };

    const detectFist = (landmarks: any[]) => {
      // Logic: distance between fingertips and palm base is small
      const tips = [8, 12, 16, 20]; // Index, Middle, Ring, Pinky
      const wrist = landmarks[0];
      let totalDist = 0;
      tips.forEach(t => {
        const dist = Math.sqrt(
            Math.pow(landmarks[t].x - wrist.x, 2) + 
            Math.pow(landmarks[t].y - wrist.y, 2)
        );
        totalDist += dist;
      });
      return totalDist < 0.6; // Threshold for fist
    };

    const detectOpenPalm = (landmarks: any[]) => {
       // Logic: vertical height of fingers
       return landmarks[8].y < landmarks[6].y && 
              landmarks[12].y < landmarks[10].y && 
              landmarks[16].y < landmarks[14].y;
    };

    loadMediaPipe();

    return () => {
      if (camera) camera.stop();
      if (hands) hands.close();
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className="hidden"
      autoPlay
      playsInline
    />
  );
};
