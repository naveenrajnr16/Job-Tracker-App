import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddJob = ({addJob}) => {

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");

  const navigate = useNavigate();

  function handelSubmit(e){
    e.preventDefault();

    if(!company || !role){
      alert("Enter the values first");
      return
    };

    const newJob = {
      id: Date.now(),
      company,
      role,
      status
    }

    addJob(newJob);

    setCompany("");
    setRole("");
    setStatus("Applied");

    navigate("/Application")

  }

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Add Job</h1>

      <form onSubmit={handelSubmit} className="space-y-4">
        <div>
          <label>Company:</label>
          <input className="w-full border p-2 rounded" type="text" value={company} onChange={(e) => setCompany(e.target.value)} />
        </div>

        <div>
          <label>Role:</label>
          <input className="w-full border p-2 rounded" type="text" value={role} onChange={(e) => setRole(e.target.value)}/>
        </div>

        <div>
          <label>Status:</label>
          <select className="w-full border p-2 rounded" value={status} onChange={(e)=> setStatus(e.target.value)}>
            <option>Applied</option>
            <option>Interview</option>
            <option>Offer</option>
            <option>Rejected</option>
          </select>
        </div>

        <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700" type="submit">Add</button>
      </form>
    </div>
  );
};

export default AddJob;
