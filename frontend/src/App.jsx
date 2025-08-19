// App.jsx
import { useState } from "react";
import { useEffect } from "react";
import { getComplaint } from "./services/complaint";
import { Button } from "./components/Button";
import Navbar from "./components/Navbar";
import ComplaintForm from "./components/ComplaintForm";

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

function App() {
  const [openForm, setOpenForm] = useState(false);
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    async function fetchComplaints() {
      try {
        const complaintArray = await getComplaint();
        setComplaints(Array.isArray(complaintArray) ? complaintArray : []);
      } catch (err) {
        console.error("Failed to load complaints:", err);
        setComplaints([]);
      }
    }
    fetchComplaints();
  }, []);

  return (
    <>
      <Navbar />

      <div className="flex flex-col justify-center mt-20 gap-10 items-center">
        <h3 className="font-bold text-2xl">Welcome to Click and Fix</h3>
        <Button setOpenForm={setOpenForm} />

        {openForm && <ComplaintForm onClose={() => setOpenForm(false)} />}
      </div>

      {/* Posts Container */}
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 mt-12 pb-20">
        {complaints.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-900/20 flex items-center justify-center">
              <svg
                className="w-8 h-8 text-emerald-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h4 className="text-xl font-semibold text-emerald-200 mb-2">
              No complaints yet
            </h4>
            <p className="text-gray-400">
              Be the first to report an issue in your community!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            {complaints.map((comp) => (
              <div
                key={comp._id}
                className="bg-gradient-to-br from-emerald-900/20 to-emerald-950/40 border border-emerald-700/40 rounded-2xl overflow-hidden hover:from-emerald-800/30 hover:to-emerald-900/50 hover:border-emerald-600/60 transition-all duration-300 hover:transform hover:scale-[1.02] shadow-xl hover:shadow-2xl group cursor-pointer"
              >
                {/* Image */}
                <div className="relative overflow-hidden h-56">
                  <img
                    src={comp.imageUrl}
                    alt={comp.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-5">
                  {/* Title */}
                  <div>
                    <h3 className="text-xl font-bold text-white line-clamp-2 leading-tight mb-2">
                      {comp.title}
                    </h3>

                    {/* Description */}
                    {comp.description && (
                      <p className="text-gray-300 text-base leading-relaxed line-clamp-2">
                        {comp.description}
                      </p>
                    )}
                  </div>

                  {/* Location Info */}
                  <div className="space-y-3">
                    {/* Primary Location */}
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
                        <p className=" text-base font-medium leading-snug">
                          {comp.location}
                        </p>
                        <p className="text-sm mt-2">
                          <span className="text-emerald-200 font-semibold">
                            {comp.address?.town || "Unknown Town"}
                          </span>
                          {comp.address?.state && (
                            <span className="text-gray-300">
                              , {comp.address.state}
                            </span>
                          )}
                          {comp.address?.pincode && (
                            <span className="text-gray-300">
                              {" "}
                              • {comp.address.pincode}
                            </span>
                          )}
                        </p>
                      </div>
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
                      Reported {formatDateTime(comp.createdAt)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default App;
