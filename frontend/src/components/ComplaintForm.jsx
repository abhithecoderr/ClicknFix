// ComplaintForm.jsx
import React, { useState } from "react";
import { postComplaint } from "../services/complaintService";
import CameraCapture from "./CameraCapture";
import { sendToCloudinary } from "../services/cloudinaryService";

// List of issue types (must match backend enum)
const ISSUE_TYPES = [
  "Garbage Dump",
  "Pothole",
  "Clogged drain",
  "Water Logging",
  "Street Light Out"
];

export default function ComplaintForm({ onClose }) {
  const [step, setStep] = useState(1);

  // Extended data state to include full address
  const [data, setData] = useState({
    issueType: "",
    imageUrl: "",
    description: "",
    location: "", // e.g. "Near bus stop"
    address: {
      state: "",
      town: "",
      pincode: "",
    },
  });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handlePhotoCapture = async (file) => {
    if (!file) {
      if (data.imageUrl && data.imageUrl.startsWith("blob:")) {
        URL.revokeObjectURL(data.imageUrl);
      }
      setData((prev) => ({ ...prev, imageUrl: "", imageFile: null }));
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    setData((prev) => ({ ...prev, imageUrl: previewUrl, imageFile: file }));

    try {
      const cloudinaryUrl = await sendToCloudinary(file);
      setData((prev) => ({ ...prev, imageUrl: cloudinaryUrl }));
    } catch (err) {
      console.error("Upload failed:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate required fields
    const { state, town, pincode } = data.address;
    if (!state || !town || !pincode) {
      alert("Please fill in all address fields: State, Town, and Pincode.");
      return;
    }

    // Prepare payload to match backend schema
    const payload = {
      title: data.issueType, // or customize title
      description: data.description,
      issueType: data.issueType,
      imageUrl: data.imageUrl,
      location: data.location, // landmark or detailed location
      address: {
        state,
        town,
        pincode,
      },
      // townRef will be set on backend based on town+pincode
    };

    try {
      await postComplaint(payload);
      alert("✅ Complaint submitted successfully!");
      onClose();
    } catch (err) {
      console.error("Submission error:", err);
      alert("❌ Failed to submit complaint. Please try again.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-emerald-950 border border-emerald-800 rounded-xl w-full max-w-lg overflow-hidden shadow-2xl relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-full
                     bg-emerald-900 hover:bg-emerald-800 text-emerald-200 text-xl font-bold
                     transition-colors duration-200 z-10"
          aria-label="Close form"
        >
          ×
        </button>

        {/* Progress Bar */}
        <div className="flex bg-emerald-900/50">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1 flex-1 ${
                s <= step ? "bg-emerald-500" : "bg-emerald-900"
              } transition-colors duration-200`}
            />
          ))}
        </div>

        <form
          onSubmit={step === 3 ? handleSubmit : (e) => e.preventDefault()}
          className="p-6 space-y-6"
        >
          {/* Step 1: Select Issue Type */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-emerald-200">
                Select Issue Type
              </h2>
              <select
                value={data.issueType}
                onChange={(e) =>
                  setData({ ...data, issueType: e.target.value })
                }
                className="w-full px-4 py-3 bg-white/10 border border-emerald-700 rounded-lg text-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              >
                <option value="" disabled>
                  Select an issue
                </option>
                {ISSUE_TYPES.map((type) => (
                  <option key={type} value={type} className="bg-emerald-900">
                    {type}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Step 2: Capture Image */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-emerald-200">
                📸 Capture the Issue
              </h2>
              <p className="text-sm text-gray-300">
                Take a photo of the problem using your camera.
              </p>

              <CameraCapture
                onCapture={handlePhotoCapture}
                label="Take a photo of the issue"
              />

              {data.imageUrl && (
                <div className="mt-3 p-2 bg-white/5 border border-emerald-800 rounded text-sm text-gray-300">
                  ✅ Photo captured and uploaded!
                </div>
              )}
            </div>
          )}

          {/* Step 3: Add Details + Address */}
          {step === 3 && (
            <div className="space-y-5">
              <h2 className="text-xl font-bold text-emerald-200">
                Add Details & Location
              </h2>

              {/* Summary Box */}
              <div className="bg-white/5 border border-emerald-800/50 rounded-lg p-4 space-y-2 text-sm">
                <p>
                  <span className="text-emerald-300 font-medium">Issue:</span>{" "}
                  <span className="text-gray-200">{data.issueType}</span>
                </p>
                {data.imageUrl && (
                  <p>
                    <span className="text-emerald-300 font-medium">Image:</span>{" "}
                    <span className="text-gray-300">📸 Captured</span>
                  </p>
                )}
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Description (optional)
                </label>
                <textarea
                  value={data.description}
                  onChange={(e) =>
                    setData({ ...data, description: e.target.value })
                  }
                  rows="3"
                  placeholder="Add more details like time observed, severity, etc."
                  className="w-full px-3 py-2 bg-white/10 border border-emerald-700 rounded-lg text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              {/* Detailed Location */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Specific Location <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={data.location}
                  onChange={(e) =>
                    setData({ ...data, location: e.target.value })
                  }
                  placeholder="e.g. Opposite Raj Mansion, Near School Gate"
                  className="w-full px-3 py-2 bg-white/10 border border-emerald-700 rounded-lg text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  required
                />
              </div>

              {/* State */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  State <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={data.address.state}
                  onChange={(e) =>
                    setData((prev) => ({
                      ...prev,
                      address: { ...prev.address, state: e.target.value },
                    }))
                  }
                  placeholder="e.g. Maharashtra"
                  className="w-full px-3 py-2 bg-white/10 border border-emerald-700 rounded-lg text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  required
                />
              </div>

              {/* Town */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Town / City / Area <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={data.address.town}
                  onChange={(e) =>
                    setData((prev) => ({
                      ...prev,
                      address: { ...prev.address, town: e.target.value },
                    }))
                  }
                  placeholder="e.g. Pune, Gandhinagar, Koramangala"
                  className="w-full px-3 py-2 bg-white/10 border border-emerald-700 rounded-lg text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  required
                />
              </div>

              {/* Pincode */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Pincode <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={data.address.pincode}
                  onChange={(e) =>
                    setData((prev) => ({
                      ...prev,
                      address: { ...prev.address, pincode: e.target.value },
                    }))
                  }
                  placeholder="e.g. 411001"
                  className="w-full px-3 py-2 bg-white/10 border border-emerald-700 rounded-lg text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  required
                  pattern="\d{6}"
                  title="Pincode must be 6 digits"
                />
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-2">
            {step > 1 ? (
              <button
                type="button"
                onClick={prevStep}
                className="px-5 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm font-medium transition"
              >
                Back
              </button>
            ) : (
              <div></div>
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={nextStep}
                disabled={!data.issueType && step === 1}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg text-sm font-medium transition"
              >
                Next
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 bg-gray-600 hover:bg-gray-500 rounded text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={
                    !data.location ||
                    !data.imageUrl ||
                    !data.address.state ||
                    !data.address.town ||
                    !data.address.pincode
                  }
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg text-sm font-medium transition"
                >
                  Submit
                </button>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
