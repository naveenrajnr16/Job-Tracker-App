import React from 'react'
import StatsCard from '../components/StatsCard';
import JobCard from '../components/JobCard';

const Dashboard = ({ jobs, deleteJob }) => {

  const totalJob = jobs.length;
  const appliedJob = jobs.filter(j=> j.status === "Applied").length;
  const interviewJob = jobs.filter(j=> j.status === "Interview").length;
  return (
    <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

        <div className="flex gap-4 mb-8">
          <StatsCard title="Total Application" value={totalJob}/>
          <StatsCard title="Applied" value={appliedJob}/>
          <StatsCard title="Interviwe" value={interviewJob}/>
        </div>

        <hr />

        <h2 className="text-xl font-semibold mb-4">Recent Applications</h2>

        <div>
          {jobs.map(job =>(
            <JobCard key={job.id} job={job} deleteJob={deleteJob}/>
          )
          )}
        </div>
    </div>
  )
}

export default Dashboard