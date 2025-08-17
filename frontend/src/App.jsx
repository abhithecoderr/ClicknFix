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
                className="bg-emerald-950/40 border border-emerald-800 rounded-lg p-5 text-gray-100 hover:bg-emerald-900/50 transition-all duration-150"
              >
                <img src={comp.imageUrl} className="w-full"/>
                <h3 className="text-lg font-bold text-emerald-200 mb-2">
                  {comp.title}
                </h3>

                {comp.description && (
                  <p className="text-gray-300 text-sm mb-3 leading-relaxed">
                    {comp.description}
                  </p>
                )}

                <p className="text-xs text-emerald-300 flex items-center gap-1">
                  📍 {comp.location}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default App;
