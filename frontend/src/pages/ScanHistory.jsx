
import DashboardLayout from '../layouts/DashboardLayout'

function ScanHistory() {
  const scans = []

  return (
    <DashboardLayout>

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Scan History
        </h1>

        <p className="text-slate-400">
          Track previous AWS infrastructure scans.
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">

        <div className="p-6 border-b border-slate-800">
          <h2 className="text-xl font-semibold text-white">
            Previous Scans
          </h2>
        </div>

        {scans.length === 0 ? (
          <div className="p-12 text-center">
            <h3 className="text-lg font-semibold text-white mb-2">
              No scans available
            </h3>

            <p className="text-slate-400 text-sm">
              Connect your AWS account and run your first scan.
              Your scan history will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-800 text-slate-300">
                <tr>
                  <th className="p-4">Scan ID</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Resources</th>
                  <th className="p-4">Findings</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {scans.map((scan) => (
                  <tr key={scan.id} className="border-t border-slate-800">
                    <td className="p-4">{scan.id}</td>
                    <td className="p-4">{scan.date}</td>
                    <td className="p-4">{scan.resources}</td>
                    <td className="p-4">{scan.findings}</td>
                    <td className="p-4">{scan.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>

    </DashboardLayout>
  )
}

export default ScanHistory
