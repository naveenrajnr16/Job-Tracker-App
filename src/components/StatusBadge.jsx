import React from 'react'

const StatusBadge = ({ status }) => {
    const getColor = () => {

        switch(status){
            case "Applied":
                return "orange"
            case "Interview":
                return "blue"
            case "Offer":
                return "green"
            case "Rejected":
                return "red"
            default:
                return "gray"
        }

    };

  return (
    <span style={{color: getColor(), fontWeight: "bold"}}>
        {status}
    </span>
  )
}

export default StatusBadge