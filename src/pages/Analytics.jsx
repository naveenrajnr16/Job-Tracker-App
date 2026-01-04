const Analytics = ({ jobs }) => {

    const total = jobs.length;

    const applied = jobs.filter((j) => j.status === "Applied").length;
    const interview = jobs.filter((j) => j.status === "Interview").length;
    const offer = jobs.filter((j) => j.status === "Offer").length;
    const rejected = jobs.filter((j) => j.status === "Rejected").length;

    const successRate = total === 0 ? 0 : Math.round((offer / total) * 100)

    return (
        <div className="max-w-6xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-6">
                Analytics
            </h1>

            <div className="bg-white shadow rounded-lg p-5">
                <p className="text-sm text-gray-500">Total Applications</p>
                <p className="text-3xl font-bold text-blue-600">{total}</p>
            </div>

            <div className="bg-white shadow rounded-lg p-5">
                <p className="text-sm text-gray-500">Applied</p>
                <p className="text-3xl font-bold text-yellow-500">{applied}</p>
            </div>
            <div className="bg-white shadow rounded-lg p-5">
                <p className="text-sm text-gray-500">Interviews</p>
                <p className="text-3xl font-bold text-purple-600">{interview}</p>
            </div>
            <div className="bg-white shadow rounded-lg p-5">
                <p className="text-sm text-gray-500">Offers</p>
                <p className="text-3xl font-bold text-green-600">{offer}</p>
            </div>
            <div className="bg-white shadow rounded-lg p-5">
                <p className="text-sm text-gray-500">Rejected</p>
                <p className="text-3xl font-bold text-red-600">{rejected}</p>
            </div>



            {/* Success Rate Card */}
            <div className="bg-white shadow rounded-lg p-6 max-w-sm">
                <h3 className="text-lg font-semibold mb-2">Success Rate</h3>
                <p className="text-4xl font-bold text-green-600">
                    {successRate}%
                </p>
                <p className="text-sm text-gray-500 mt-1">
                    Based on offers vs total applications
                </p>
            </div>
        </div>
    );

}

export default Analytics;