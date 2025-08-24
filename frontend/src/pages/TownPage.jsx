// src/pages/Town.jsx
import { Link, useParams } from "react-router-dom";
import { useEffect, useState, useMemo } from "react";
import { getTownById } from "../services/townService";
import { formatDateTime } from "../utils/formatDateTime";
import ComplaintBox from "../components/ComplaintBox";
import Filter from "../components/Filter";

const formatIssueType = (type) => {
  return type
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export default function Town() {
  const { id } = useParams();
  const [town, setTown] = useState(null);
  const [complaints, setComplaints] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Filter states
  const [selectedIssueType, setSelectedIssueType] = useState("");
  const [selectedSortBy, setSelectedSortBy] = useState(""); 

  useEffect(() => {
    const fetchTown = async () => {
      setLoading(true);
      try {
        const data = await getTownById(id);
        setTown(data.town);
        setComplaints(data.complaints);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchTown();
  }, [id]);

  // Filter and sort complaints based on selected filters
  const filteredComplaints = useMemo(() => {
    if (!complaints) return [];
    
    // Start with all complaints
    let result = [...complaints];
    
    // Apply issue type filter if selected
    if (selectedIssueType) {
      result = result.filter(complaint => 
        complaint.issueType.toLowerCase() === selectedIssueType.toLowerCase()
      );
    }
    
    // Apply sorting
    result.sort((a, b) => {
      const dateA = new Date(a.createdAt);
      const dateB = new Date(b.createdAt);
      
      // Sort by oldest if selected, otherwise sort by newest (default)
      if (selectedSortBy === "oldest") {
        return dateA - dateB;
      } else {
        return dateB - dateA; // newest first (default)
      }
    });
    
    return result;
  }, [complaints, selectedIssueType, selectedSortBy]);

  // Loading
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-emerald-100">
        <svg
          className="animate-spin w-14 h-14 text-emerald-400"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
        <p className="mt-6 text-lg text-emerald-200">Loading town data...</p>
      </div>
    );
  }

  // Error
  if (error || !town) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-emerald-950 px-4">
        <svg
          className="w-12 h-12 text-amber-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <p className="text-amber-300 mt-4 mb-5 text-lg">
          {error || "Town not found."}
        </p>
        <button
          onClick={() => window.history.back()}
          className="text-emerald-400 hover:text-emerald-300 transition"
        >
          ← Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen  text-emerald-100">
      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Back Button */}
        <Link to={"/"}>
          <button className="mb-8 flex items-center gap-2  hover:text-emerald-200 transition-colors group">
            <svg
              className="w-5 h-5 group-hover:-translate-x-1 transition"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            <span className="text-md font-medium">Back</span>
          </button>{" "}
        </Link>

        {/* Cover & Title */}
        <div className="relative mb-8">
          {town.coverImageUrl ? (
            <div className="relative aspect-[16/6] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={town.coverImageUrl}
                alt={`${town.name} cover`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-emerald-900/20"></div>
              <h1 className="absolute bottom-8 left-8 text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
                {town.name}
              </h1>
            </div>
          ) : (
            <h1 className="text-2xl md:text-4xl font-bold text-emerald-200 mb-4">
              {town.name}
            </h1>
          )}
        </div>

        {/* Stats Card - Emerald Focus */}
        <div className="bg-gradient-to-br from-emerald-900/40 to-emerald-950/30 border border-emerald-600/40 rounded-2xl p-6 mb-8 shadow-xl backdrop-blur-sm">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {/* Total */}
            <div>
              <p className="text-emerald-300 text-sm font-semibold uppercase tracking-wide">
                Total Issues
              </p>
              <p className="text-white text-3xl font-extrabold mt-1">
                {town.totalComplaints}
              </p>
            </div>

            {/* Pending */}
            <div>
              <p className="text-amber-300 text-sm font-semibold uppercase tracking-wide">
                Pending
              </p>
              <p className="text-amber-300 text-3xl font-extrabold mt-1">
                {town.unresolvedComplaints}
              </p>
            </div>

            {/* Resolved */}
            <div>
              <p className="text-green-300 text-sm font-semibold uppercase tracking-wide">
                Resolved
              </p>
              <p className="text-green-300 text-3xl font-extrabold mt-1">
                {town.resolvedComplaints}
              </p>
            </div>
          </div>
        </div>

        {/* Details & Issues Card */}
        <div className="bg-emerald-900/30 border border-emerald-600/40 rounded-2xl p-6 md:p-8 shadow-lg backdrop-blur-sm">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <svg
              className="w-7 h-7 text-emerald-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
            Town Details & Issues
          </h2>

          {/* Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <div>
              <p className="text-emerald-300 text-xs font-semibold uppercase tracking-wide">
                State
              </p>
              <p className="text-white text-base font-medium mt-1">
                {town.state}
              </p>
            </div>
            <div>
              <p className="text-emerald-300 text-xs font-semibold uppercase tracking-wide">
                Pincode
              </p>
              <p className="text-white text-base font-medium mt-1">
                {town.pincode}
              </p>
            </div>
          </div>

          <h3 className="text-xl font-semibold text-white mb-5">
            Reported Issues
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {Object.entries(town.issueStats).map(([type, count]) => (
              <div
                key={type}
                className="flex justify-between items-center p-4 bg-emerald-900/40 border border-emerald-700/40 rounded-lg hover:bg-emerald-800/50 transition-all duration-200 group"
              >
                <span className="text-emerald-50 text-sm font-medium capitalize group-hover:text-white">
                  {formatIssueType(type)}
                </span>
                <span className="text-emerald-300 font-bold text-lg">
                  {count}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Filters Section */}
        <div className="flex justify-end mb-4 px-4 mt-16">
          <div className="flex gap-6">
            <Filter
              label="Issue type"
              placeholder="Any"
              options={[
                "Garbage Dump",
                "Pothole",
                "Clogged drain",
                "Water Logging",
                "Street Light Out",
              ]}
              onOptionChange={setSelectedIssueType}
            />
            <Filter
              label="Sort by"
              placeholder="Newest"
              options={["Oldest"]}
              onOptionChange={(value) => setSelectedSortBy(value || "")}
            />
          </div>
        </div>

        {/* Posts Section */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-3 gap-8 px-4 mt-12 pb-20">
          {filteredComplaints.length > 0 ? (
            filteredComplaints.map((complaint) => (
              <div key={complaint._id || complaint.id} className="w-full">
                <ComplaintBox complaint={complaint} disableTownLink={true} />
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-emerald-200 text-lg">
                No complaints match your filters
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}