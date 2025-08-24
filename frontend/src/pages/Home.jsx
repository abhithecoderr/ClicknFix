import { useState, useEffect } from "react";
import { getComplaint } from "../services/complaintService";
import { Button } from "../components/Button";
import ComplaintForm from "../components/ComplaintForm";
import { useNavigate } from "react-router-dom";
import ComplaintBox from "../components/ComplaintBox";

function Home() {
  const [openForm, setOpenForm] = useState(false);
  const [complaints, setComplaints] = useState([]);
  const navigate = useNavigate();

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
      <div className="flex flex-col justify-center mt-20 gap-10 items-center">
        <Button setOpenForm={setOpenForm} />
        {openForm && <ComplaintForm onClose={() => setOpenForm(false)} />}
      </div>

      {/* Posts Container */}
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 mt-20 pb-20">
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
            {complaints.map((complaint) => (
              <ComplaintBox key={complaint._id} complaint={complaint} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Home;
