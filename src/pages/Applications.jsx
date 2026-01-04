import { useState } from "react";
import JobCard from "../components/JobCard";

const Applications = ({ jobs, deleteJob, updateJob }) => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.role.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || job.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Applications</h1>

      {/* Search & Filter Bar */}
      <div className="bg-white shadow rounded-lg p-4 mb-6 flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Search by company or role"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option>All</option>
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>
      </div>

      {/* Empty State */}
      {jobs.length === 0 && (
        <p className="text-gray-500 text-center">
          No applications yet.
        </p>
      )}

      {filteredJobs.length === 0 && jobs.length > 0 && (
        <p className="text-gray-500 text-center">
          No matching applications found.
        </p>
      )}

      {/* Job List */}
      <div>
        {filteredJobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            deleteJob={deleteJob}
            updateJob={updateJob}
          />
        ))}
      </div>
    </div>
  );
};

export default Applications;
