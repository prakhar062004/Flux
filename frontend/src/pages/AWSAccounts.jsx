
import DashboardLayout from '../layouts/DashboardLayout'

function AWSAccounts() {
  return (
    <DashboardLayout>

      {/* Page Heading */}
      <div className="mb-8">
        <div className="mb-2 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-violet-500" />
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-600">
            Cloud Infrastructure
          </p>
        </div>

        <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-slate-800">
          AWS Accounts
        </h1>

        <p className="text-sm text-slate-500">
          Connect and manage your AWS cloud infrastructure securely.
        </p>
      </div>

      {/* Account Overview Cards */}
      <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-3">

        <div className="flux-card p-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Connected Accounts
            </p>
            <span className="text-xl">☁</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-800">0</h2>
          <p className="mt-2 text-xs text-slate-400">
            No AWS accounts connected
          </p>
        </div>

        <div className="flux-card p-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Active Regions
            </p>
            <span className="text-xl">🌐</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-800">0</h2>
          <p className="mt-2 text-xs text-slate-400">
            Waiting for AWS connection
          </p>
        </div>

        <div className="flux-card p-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Last Connection
            </p>
            <span className="text-xl">◷</span>
          </div>
          <h2 className="text-xl font-bold text-slate-800">
            Not connected
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            No connection activity yet
          </p>
        </div>

      </div>

      {/* Main Connection Section */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* Connect AWS Card */}
        <div className="flux-card relative overflow-hidden p-7 xl:col-span-2">

          {/* Decorative Background */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-violet-100/70 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-cyan-100/70 blur-3xl" />

          <div className="relative z-10">

            <div className="mb-6 flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-100 bg-gradient-to-br from-orange-50 to-amber-100 text-3xl shadow-sm">
                ☁
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  Connect your AWS Account
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Bring your cloud infrastructure into Flux.
                </p>
              </div>

            </div>

            <p className="mb-7 max-w-2xl text-sm leading-7 text-slate-600">
              Connect your AWS account to discover unused resources,
              analyze infrastructure utilization and identify potential
              cloud cost optimization opportunities.
            </p>

            {/* Connection Steps */}
            <div className="mb-7 grid grid-cols-1 gap-4 md:grid-cols-3">

              <div className="rounded-xl border border-violet-100 bg-violet-50/70 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <span className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 text-sm font-bold text-white">
                  1
                </span>
                <h3 className="mb-1 text-sm font-semibold text-slate-800">
                  Create IAM Role
                </h3>
                <p className="text-xs leading-relaxed text-slate-500">
                  Configure a secure role in your AWS account.
                </p>
              </div>

              <div className="rounded-xl border border-cyan-100 bg-cyan-50/70 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <span className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-600 text-sm font-bold text-white">
                  2
                </span>
                <h3 className="mb-1 text-sm font-semibold text-slate-800">
                  Verify Access
                </h3>
                <p className="text-xs leading-relaxed text-slate-500">
                  Flux will verify the role permissions.
                </p>
              </div>

              <div className="rounded-xl border border-teal-100 bg-teal-50/70 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <span className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-sm font-bold text-white">
                  3
                </span>
                <h3 className="mb-1 text-sm font-semibold text-slate-800">
                  Start Scanning
                </h3>
                <p className="text-xs leading-relaxed text-slate-500">
                  Discover resources and optimization opportunities.
                </p>
              </div>

            </div>

            {/* Connect Button */}
            <button
              type="button"
              disabled
              className="flux-button cursor-not-allowed rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white opacity-70 shadow-lg shadow-violet-500/20"
            >
              Connect AWS Account →
            </button>

            <p className="mt-3 text-xs text-slate-400">
              AWS connection functionality will be enabled after backend integration.
            </p>

          </div>
        </div>

        {/* Security Information */}
        <div className="flux-card p-6">

          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-xl">
              🛡️
            </div>
            <div>
              <h2 className="font-bold text-slate-800">
                Security First
              </h2>
              <p className="text-xs text-slate-400">
                Designed for secure access
              </p>
            </div>
          </div>

          <div className="space-y-5">

            <div>
              <h3 className="mb-1 text-sm font-semibold text-slate-700">
                Read-only permissions
              </h3>
              <p className="text-xs leading-relaxed text-slate-500">
                Flux will inspect resources without modifying or deleting them.
              </p>
            </div>

            <div className="border-t border-slate-100 pt-4">
              <h3 className="mb-1 text-sm font-semibold text-slate-700">
                IAM Role Authentication
              </h3>
              <p className="text-xs leading-relaxed text-slate-500">
                Secure cross-account access using AWS STS AssumeRole.
              </p>
            </div>

            <div className="border-t border-slate-100 pt-4">
              <h3 className="mb-1 text-sm font-semibold text-slate-700">
                No Permanent Access Keys
              </h3>
              <p className="text-xs leading-relaxed text-slate-500">
                The planned integration will use temporary credentials instead of storing permanent AWS keys.
              </p>
            </div>

          </div>

          <div className="mt-6 rounded-xl border border-emerald-100 bg-emerald-50 p-4">
            <div className="mb-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-bold text-emerald-700">
                Security Approach
              </span>
            </div>
            <p className="text-xs leading-relaxed text-emerald-700">
              Human-reviewed recommendations. Flux will never automatically delete your AWS resources.
            </p>
          </div>

        </div>

      </div>

    </DashboardLayout>
  )
}

export default AWSAccounts
