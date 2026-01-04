import React from 'react'
import StatusBadge from './StatusBadge'

const JobCard = ({ job, deleteJob, updateJob }) => {
  return (
    <div className="bg-white shadow rounded-lg p-4 mb-4 flex justify-between items-center">
      <div>
        <h3 className="font-semibold">{job.company}</h3>
        <p className="text-sm text-gray-600">{job.role} <StatusBadge status={job.status} /></p>
      </div>

      <div className="flex items-center gap-3">
        <select className="border rounded px-2 py-1 text-sm" value={job.status} onChange={(e) => updateJob(job.id, e.target.value)}>
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Offer">Offer</option>
        <option value="Rejected">Rejected</option>
      </select>
        <button className="text-red-500 hover:text-red-700 text-sm" onClick={() => deleteJob(job.id)}>Delete</button></div>

    </div>
  )
}

export default JobCard