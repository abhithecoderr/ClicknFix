import { useState } from "react";
import Navbar from "./components/Navbar";
import ComplaintForm from "./components/ComplaintForm";
import { useEffect } from "react";
import { getComplaint } from "./services/complaint";
import { Button } from "./components/Button";

function App() {
  const [openForm, setOpenForm] = useState(false);
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    async function fetchComplaints() {
      const complaintArray = await getComplaint();
      setComplaints(complaintArray);
    }
    fetchComplaints();
  }, []);

  return (
    <>
      <Navbar />

      <div className="flex flex-col justify-center mt-20 gap-10  items-center ">
        <h3 className="font-bold text-2xl"> Welcome to click and fix</h3>
        <Button setOpenForm={setOpenForm} />

        {openForm && <ComplaintForm onClose={() => setOpenForm(false)} />}
      </div>

      {/* Posts Container */}
      <div className=" mx-auto px-4 sm:px-6 lg:px-4 mt-10 pb-20">
        {complaints.length === 0 ? (
          <p className="text-center text-gray-400 text-lg">
            No complaints yet. Be the first to report!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:min-h-80">
            {complaints.map((comp) => (
              <div
                key={comp._id}
                className="bg-emerald-950/40 border border-emerald-800 rounded-lg overflow-hidden hover:bg-emerald-900/50 transition-all duration-150"
              >
                {/* Full-width Image */}
                <div className="relative">
                  <img
                    src={comp.imageUrl}
                    alt={comp.title}
                    className="w-full h-auto max-h-80 object-contain object-center bg-black/10 drop-shadow-sm"
                    loading="lazy"
                  />
                </div>

                {/* Padded Text Content */}
                <div className="p-5 space-y-3">
                  <h3 className="text-lg font-bold text-emerald-200">
                    {comp.title}
                  </h3>

                  {comp.description && (
                    <p className="text-gray-300 text-sm leading-relaxed line-clamp-3">
                      {comp.description}
                    </p>
                  )}

                  <p className="text-xs text-emerald-300 flex items-center gap-1">
                    📍 {comp.location}
                  </p>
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
