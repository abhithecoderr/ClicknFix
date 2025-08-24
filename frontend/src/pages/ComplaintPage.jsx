// src/pages/ComplaintPage.jsx
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getComplaintById } from "../services/complaintService";
import { formatDateTime } from "../utils/formatDateTime";

export default function Complaint() {
  
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadComplaint = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await getComplaintById(id);
        setComplaint(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) loadComplaint();
  }, [id]);

  const goBack = () => navigate(-1);

  if (loading) return <Loading />;
  if (error) return <Error message={error} onBack={goBack} />;
  if (!complaint)
    return <Error message="Complaint not found" onBack={goBack} />;

  return (
    <>
      <div className="max-w-3xl mx-auto p-6 text-white">
        <Link to={"/"}>
          <button className="mb-6 text-emerald-400 hover:underline flex gap-1">
            ← Back
          </button>
        </Link>
        {/* Image */}
        <div className="relative aspect-video overflow-hidden rounded-xl mb-6">
          <img
            src={complaint.imageUrl}
            alt={complaint.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-white mb-4">
          {complaint.title}
        </h1>

        {/* Description */}
        {complaint.description && (
          <p className="text-gray-300 text-lg mb-6 leading-relaxed">
            {complaint.description}
          </p>
        )}

        {/* Info Grid - Emerald-themed transparent boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {/* Issue Type */}

          {/* Town */}
          <div className="bg-emerald-900/20 border border-emerald-800/40 rounded-lg p-4">
            <h3 className="text-emerald-300 text-sm font-medium mb-1">Town</h3>
            <p className="text-white">
              {complaint.address?.town || "Not specified"}
            </p>
          </div>

          {/* State */}
          <div className="bg-emerald-900/20 border border-emerald-800/40 rounded-lg p-4">
            <h3 className="text-emerald-300 text-sm font-medium mb-1">State</h3>
            <p className="text-white">
              {complaint.address?.state || "Not specified"}
            </p>
          </div>

          {/* Pincode */}
          <div className="bg-emerald-900/20 border border-emerald-800/40 rounded-lg p-4">
            <h3 className="text-emerald-300 text-sm font-medium mb-1">
              Pincode
            </h3>
            <p className="text-white">
              {complaint.address?.pincode || "Not specified"}
            </p>
          </div>

          {/* Full Location (optional for context) */}
          <div className="bg-emerald-900/20 border border-emerald-800/40 rounded-lg p-4 sm:col-span-1 lg:col-span-2">
            <h3 className="text-emerald-300 text-sm font-medium mb-1">
              Location
            </h3>
            <p className="text-white">{complaint.location}</p>
          </div>

          {/* Status */}
          <div className="bg-emerald-900/20 border border-emerald-800/40 rounded-lg p-4">
            <h3 className="text-emerald-300 text-sm font-medium mb-1">
              Status
            </h3>
            <span
              className={`text-sm font-semibold px-2 py-1 rounded-full ${
                complaint.status === "Resolved"
                  ? "bg-green-900/50 text-green-200"
                  : complaint.status === "In Progress"
                  ? "bg-emerald-900/50 text-emerald-200"
                  : "bg-gray-800/50 text-gray-200"
              }`}
            >
              {complaint.status}
            </span>
          </div>
        </div>

        {/* Reported Date */}
        <div className="text-gray-400 text-sm mt-4">
          Reported on {formatDateTime(complaint.createdAt)}
        </div>
      </div>
    </>
  );
}

// ✅ Loading Component
function Loading() {
  return (
    <div className="text-center py-10">
      <p className="text-gray-400">Loading complaint details...</p>
    </div>
  );
}

// ✅ Error Component
function Error({ message, onBack }) {
  return (
    <div className="text-center py-10">
      <p className="text-red-400 mb-4">{message}</p>
      <button onClick={onBack} className="text-emerald-400 hover:underline">
        ← Back to list
      </button>
    </div>
  );
}
