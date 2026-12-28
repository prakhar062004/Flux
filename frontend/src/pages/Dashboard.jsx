
import DashboardLayout from '../layouts/DashboardLayout'

import StatCard from '../components/StatCard'
import ResourceChart from '../components/ResourceChart'
import CostChart from '../components/CostChart'
import RecommendationCard from '../components/RecommendationCard'

function Dashboard() {
  return (
    <DashboardLayout>

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Dashboard Overview
        </h1>

        <p className="text-slate-400">
          Monitor your AWS infrastructure and optimize cloud costs.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard
          title="Total AWS Resources"
          value="--"
          description="Waiting for first scan"
        />

        <StatCard
          title="Potential Monthly Savings"
          value="--"
          description="No cost analysis available"
        />

        <StatCard
          title="Optimization Findings"
          value="--"
          description="No findings available"
        />

        <StatCard
          title="Last Scan"
          value="Not scanned"
          description="Connect an AWS account to begin"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">
        <ResourceChart />
        <CostChart />
      </div>

      <div className="mt-10">
        <div className="flex items-center justify-between mb-6">
          <div>
             <h2 className="text-2xl font-bold tracking-tight text-slate-800">
              Top Recommendations
              </h2>

              <p className="mt-1 text-sm text-slate-500">
               Opportunities to optimize your AWS infrastructure.
               </p>
              </div>

          <span className="text-sm text-blue-400">
            Sample data
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <RecommendationCard
            title="Unattached EBS Volume"
            description="An EBS volume is not attached to any EC2 instance. Review whether it is still required."
            severity="High"
            savings="Not yet calculated"
          />

          <RecommendationCard
            title="Unused Elastic IP"
            description="An Elastic IP address may not be associated with a running instance."
            severity="Medium"
            savings="Not yet calculated"
          />

          <RecommendationCard
            title="Underutilized EC2"
            description="An EC2 instance may have consistently low CPU utilization. Review CloudWatch metrics."
            severity="Low"
            savings="Not yet calculated"
          />
        </div>
      </div>

    </DashboardLayout>
  )
}

export default Dashboard
