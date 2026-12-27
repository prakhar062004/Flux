
import DashboardLayout from '../layouts/DashboardLayout'

function AWSAccounts() {
  return (
    <DashboardLayout>

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          AWS Accounts
        </h1>

        <p className="text-slate-400">
          Connect and manage your AWS cloud accounts.
        </p>
      </div>

      <div className="max-w-2xl bg-slate-900 border border-slate-800 rounded-xl p-8">

        <div className="mb-6">
          <h2 className="text-xl font-semibold text-white mb-2">
            Connect an AWS Account
          </h2>

          <p className="text-slate-400 text-sm">
            Connect your AWS account to allow Flux to scan resources
            and identify potential cost optimization opportunities.
          </p>
        </div>

        <div className="bg-slate-800/60 border border-slate-700 rounded-lg p-5 mb-6">
          <p className="text-sm font-medium text-white mb-2">
            Secure connection
          </p>

          <p className="text-sm text-slate-400">
            Flux will use an IAM cross-account role with read-only
            permissions. Permanent AWS access keys will not be required.
          </p>
        </div>

        <button
          type="button"
          disabled
          className="bg-blue-600 text-white px-6 py-3 rounded-lg opacity-60 cursor-not-allowed"
        >
          AWS Connection Coming Soon
        </button>

      </div>

    </DashboardLayout>
  )
}

export default AWSAccounts
