import React from 'react'

const StatsCard = ({title , value}) => {
  return (
    <div className="bg-white shadow rounded-lg p-5 w-48">
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-3xl font-bold text-blue-600">{value}</p>
    </div>
  ) 
}

export default StatsCard