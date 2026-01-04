import React, { useState , useEffect } from 'react'
import sampleJobs from './data/sampleJobs'
import Dashboard from './pages/Dashboard';
import Navbar from './components/Navbar';
import { Routes,Route } from 'react-router-dom';
import Applications from './pages/Applications';
import AddJob from './pages/AddJob';
import Analytics from './pages/Analytics';

const App = () => {

  const [jobs, setJobs] = useState(() =>{
    try{
      const storedJobs = localStorage.getItem("jobs");
      return storedJobs ? JSON.parse(storedJobs) : sampleJobs;
    }catch (error) {
      console.error("Invalid jobs in localStorage. Resetting.",error);
      localStorage.removeItem("jobs");
      return sampleJobs;
    }
  });

  useEffect(() => {
    localStorage.setItem("jobs",JSON.stringify(jobs));
  }, [jobs]);

  const addJob = (newJob) => {
    setJobs((jobs)=> [...jobs,newJob])
  }

  const deleteJob = (id) =>{
    setJobs((jobs) => jobs.filter((job)=> job.id !== id));
  };

  const updateJob = (id, newStatus) => {
    setJobs((jobs) => jobs.map((j) => j.id === id ? {...j,status:newStatus} : j))
  }


  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Dashboard jobs={jobs} deleteJob={deleteJob}/>}/>
        <Route path='/Application' element={<Applications jobs={jobs} deleteJob={deleteJob} updateJob = {updateJob}/>}/>
        <Route path='/AddJob' element={<AddJob addJob={addJob}/>}/>
        <Route path='/Analytics' element={<Analytics jobs = {jobs}/>}/>
      </Routes>
    </div>
  )
}

export default App