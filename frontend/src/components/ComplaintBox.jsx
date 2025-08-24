import { useNavigate } from "react-router-dom";

// Helper: Format date like "Oct 4, 2024 • 3:45 PM"
const formatDateTime = (dateString) => {
  const options = {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  };
  return new Date(dateString)
    .toLocaleDateString("en-US", options)
    .replace(",", " •");
};

export default function ComplaintBox({ complaint, disableTownLink = false }) {
  const navigate = useNavigate();

  return (
    <div
      className="bg-gradient-to-br from-emerald-900/20 to-emerald-950/40 border border-emerald-700/40 rounded-2xl overflow-hidden hover:from-emerald-800/30 hover:to-emerald-900/50 hover:border-emerald-600/60 transition-all duration-300 hover:scale-[1.02] shadow-xl hover:shadow-2xl group cursor-pointer"
      onClick={() => navigate(`/complaint/${complaint._id}`)}
    >
      {/* Image */}
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={complaint.imageUrl}
          alt={complaint.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none"></div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-5">
        <h3 className="text-xl font-bold text-white leading-tight mb-4 line-clamp-2">
          {complaint.title}
        </h3>

        {/* Location Info */}
        <div className="flex items-start gap-3">
          <div className="w-5 h-5 mt-0.5 flex-shrink-0">
            <svg
              className="w-5 h-5 text-emerald-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-base font-medium leading-snug">
              {complaint.location}
            </p>
            <p className="text-sm mt-2">
              {disableTownLink ? (
                <span className="text-emerald-200 font-semibold">
                  {complaint.address?.town || "Unknown Town"}
                </span>
              ) : (
                <span
                  className="text-emerald-200 font-semibold hover:underline cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent card click
                    navigate(`/town/${complaint.townRef}`);
                  }}
                >
                  {complaint.address?.town || "Unknown Town"}
                </span>
              )}
              {complaint.address?.state && (
                <span className="text-gray-300">
                  , {complaint.address.state}
                </span>
              )}
              {complaint.address?.pincode && (
                <span className="text-gray-300">
                  {" "}
                  • {complaint.address.pincode}
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Date */}
        <div className="flex items-center gap-3 pt-3 border-t border-emerald-700/30">
          <div className="w-5 h-5 flex-shrink-0">
            <svg
              className="w-5 h-5 text-emerald-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <span className="text-gray-300 text-sm">
            Reported {formatDateTime(complaint.createdAt)}
          </span>
        </div>
      </div>
    </div>
  );
}