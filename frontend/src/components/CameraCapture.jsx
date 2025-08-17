// CameraCapture.js
import React, { useState, useRef, useEffect } from 'react';

const CameraCapture = ({ onCapture, label = "📸 Capture the Issue" }) => {
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [photo, setPhoto] = useState(null);
  const [error, setError] = useState('');
  const [isMobile, setIsMobile] = useState(false);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null); // To keep track of active stream

  // Detect if user is on mobile (for better camera UX)
  useEffect(() => {
    const mobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );
    setIsMobile(mobile);
  }, []);

  // Handle opening the camera
  const openCamera = () => {
    setError('');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setError('❌ Camera API not supported in this browser.');
      return;
    }
    setIsCameraOpen(true); // This will trigger video element to render
  };

  // Start camera stream after video element is rendered
  useEffect(() => {
    if (!isCameraOpen) return;

    let stream = null;

    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: isMobile ? 'environment' : 'user' }, // rear on mobile, front on laptop
        });

        // Assign stream only if video element exists
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          streamRef.current = stream;
        }
      } catch (err) {
        let message = '';
        if (err.name === 'NotAllowedError') {
          message = '❌ Camera access denied. Please allow camera access in your browser.';
        } else if (err.name === 'NotFoundError') {
          message = '❌ No camera found on this device.';
        } else if (err.name === 'NotReadableError') {
          message = '❌ Camera is being used by another app (Zoom, Teams, etc.). Close it and retry.';
        } else {
          message = `❌ Camera error: ${err.message}`;
        }
        setError(message);
        setIsCameraOpen(false); // Go back to button
      }
    };

    startCamera();

    // Cleanup on unmount or closing
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
    };
  }, [isCameraOpen, isMobile]);

  // Take photo from video stream
  const takePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    const { videoWidth, videoHeight } = video;
    canvas.width = videoWidth;
    canvas.height = videoHeight;

    context.drawImage(video, 0, 0, videoWidth, videoHeight);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.8); // Base64 string

    setPhoto(dataUrl);
    setIsCameraOpen(false); // Close camera view

    if (onCapture) onCapture(dataUrl);
  };

  // Retake photo
  const retakePhoto = () => {
    setPhoto(null);
    if (onCapture) onCapture(null);
  };

  // Handle file upload fallback
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      setPhoto(result);
      if (onCapture) onCapture(result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="camera-capture space-y-3">
      <h3 className="text-lg font-medium text-gray-200">{label}</h3>

      {error && (
        <div className="p-3 bg-red-900/30 border border-red-700 text-red-200 text-sm rounded">
          {error}
        </div>
      )}

      {/* Step 1: Open Camera or Upload */}
      {!isCameraOpen && !photo && (
        <div className="space-y-3">
          <button
            type="button"
            onClick={openCamera}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-medium transition"
          >
            🎥 Open Camera
          </button>

          <div className="text-center text-sm text-gray-400">— or —</div>

          <label className="block w-full py-2.5 text-center bg-gray-700 hover:bg-gray-600 text-gray-100 rounded-lg cursor-pointer transition text-sm">
            📎 Choose from Gallery
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              capture="environment" // Opens camera on mobile
              className="sr-only"
            />
          </label>
        </div>
      )}

      {/* Step 2: Live Camera View */}
      {isCameraOpen && (
        <div className="space-y-3">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            style={{
              width: '100%',
              maxHeight: '400px',
              borderRadius: '8px',
              backgroundColor: '#000',
              display: 'block',
            }}
          />
          <button
            type="button"
            onClick={takePhoto}
            className="w-full py-3 bg-red-600 hover:bg-red-500 text-white rounded-lg font-medium"
          >
            📸 Capture Photo
          </button>
        </div>
      )}

      {/* Step 3: Photo Preview */}
      {photo && (
        <div className="space-y-3">
          <img
            src={photo}
            alt="Captured issue"
            style={{
              width: '100%',
              maxHeight: '400px',
              objectFit: 'contain',
              borderRadius: '8px',
              border: '1px solid #444',
            }}
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={retakePhoto}
              className="flex-1 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded text-sm"
            >
              🔄 Retake
            </button>
          </div>
        </div>
      )}

      {/* Hidden Canvas */}
      <canvas ref={canvasRef} style={{ display: 'none' }} />
    </div>
  );
};

export default CameraCapture;