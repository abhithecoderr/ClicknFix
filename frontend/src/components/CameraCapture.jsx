// CameraCapture.js
import React, { useState, useRef, useEffect } from "react";

const CameraCapture = ({ onCapture, label = "📸 Capture the Issue" }) => {
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [photo, setPhoto] = useState(null); // Object URL for preview
  const [error, setError] = useState("");

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  // Detect mobile for rear camera preference
  const isMobile =
    /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );

  // Stop camera stream
  const stopStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  // Open camera
  const openCamera = () => {
    setError("");
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setError("❌ Camera API not supported in this browser.");
      return;
    }
    setIsCameraOpen(true);
  };

  // Start camera stream
  useEffect(() => {
    if (!isCameraOpen) return;

    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: isMobile ? "environment" : "user",
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          streamRef.current = stream;
        }
      } catch (err) {
        let message = "❌ Camera error";
        if (err.name === "NotAllowedError") {
          message = "❌ Camera access denied. Please allow camera access.";
        } else if (err.name === "NotFoundError") {
          message = "❌ No camera found on this device.";
        } else if (err.name === "NotReadableError") {
          message = "❌ Camera is in use by another app. Close it and retry.";
        }
        setError(message);
        setIsCameraOpen(false);
      }
    };

    startCamera();

    return () => stopStream();
  }, [isCameraOpen, isMobile]);

  // Take photo with fixed 16:9 output and single compression
  const takePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d");
    const OUTPUT_WIDTH = 960;
    const OUTPUT_HEIGHT = 540;

    canvas.width = OUTPUT_WIDTH;
    canvas.height = OUTPUT_HEIGHT;

    // Letterbox: black background
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, OUTPUT_WIDTH, OUTPUT_HEIGHT);

    const videoAspect = video.videoWidth / video.videoHeight;
    const outputAspect = OUTPUT_WIDTH / OUTPUT_HEIGHT;

    let drawWidth, drawHeight, offsetX, offsetY;

    if (videoAspect > outputAspect) {
      // Fit height, center horizontally
      drawHeight = OUTPUT_HEIGHT;
      drawWidth = OUTPUT_HEIGHT * videoAspect;
      offsetX = (OUTPUT_WIDTH - drawWidth) / 2;
      offsetY = 0;
    } else {
      // Fit width, center vertically
      drawWidth = OUTPUT_WIDTH;
      drawHeight = OUTPUT_WIDTH / videoAspect;
      offsetX = 0;
      offsetY = (OUTPUT_HEIGHT - drawHeight) / 2;
    }

    ctx.drawImage(video, offsetX, offsetY, drawWidth, drawHeight);

    // ✅ Single, fast compression pass
    canvas.toBlob(
      (blob) => {
        if (!blob) return;

        const photoUrl = URL.createObjectURL(blob);
        setPhoto(photoUrl);
        setIsCameraOpen(false);

        const file = new File([blob], `capture-${Date.now()}.jpg`, {
          type: "image/jpeg",
        });

        if (onCapture) onCapture(file);
      },
      "image/jpeg",
      0.7 // Balanced quality: ~100–160KB
    );
  };

  // Retake photo (cleanup old preview URL)
  const retakePhoto = () => {
    if (photo) {
      URL.revokeObjectURL(photo);
    }
    setPhoto(null);
    if (onCapture) onCapture(null);
  };

  // Handle file upload fallback with same resizing
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const [width, height] = [960, 540];
        canvas.width = width;
        canvas.height = height;

        ctx.fillStyle = "#000";
        ctx.fillRect(0, 0, width, height);

        const aspect = img.width / img.height;
        let drawWidth, drawHeight, offsetX, offsetY;

        if (aspect > 16 / 9) {
          drawWidth = width;
          drawHeight = width / aspect;
          offsetX = (width - drawWidth) / 2;
          offsetY = 0;
        } else {
          drawHeight = height;
          drawWidth = height * aspect;
          offsetX = 0;
          offsetY = (height - drawHeight) / 2;
        }

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);

        canvas.toBlob(
          (blob) => {
            const compressedFile = new File([blob], file.name, {
              type: "image/jpeg",
            });
            const photoUrl = URL.createObjectURL(blob);
            setPhoto(photoUrl);
            if (onCapture) onCapture(compressedFile);
          },
          "image/jpeg",
          0.7
        );
      };
      img.src = event.target.result;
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

          <label className="block w-full">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <div className="w-full py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-medium text-center cursor-pointer transition">
              📁 Upload Photo
            </div>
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
              width: "100%",
              maxHeight: "400px",
              borderRadius: "8px",
              backgroundColor: "#000",
              display: "block",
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
              width: "100%",
              maxHeight: "400px",
              objectFit: "contain",
              borderRadius: "8px",
              border: "1px solid #444",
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
      <canvas ref={canvasRef} style={{ display: "none" }} />
    </div>
  );
};

export default CameraCapture;
