
import DashboardLayout from '../layouts/DashboardLayout'
import RecommendationCard from '../components/RecommendationCard'

function Recommendations() {
  return (
    <DashboardLayout>

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Recommendations
        </h1>

        <p className="text-slate-400">
          Review potential AWS cost optimization opportunities.
        </p>
      </div>

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white">
          Optimization Findings
        </h2>

        <span className="text-sm text-blue-400">
          Sample data
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        <RecommendationCard
          title="Unattached EBS Volume"
          description="An EBS volume is not attached to any EC2 instance. Check whether it is still needed."
          severity="High"
          savings="Not yet calculated"
        />

        <RecommendationCard
          title="Unused Elastic IP"
          description="An Elastic IP address may not be associated with a running EC2 instance."
          severity="Medium"
          savings="Not yet calculated"
        />

        <RecommendationCard
          title="Underutilized EC2 Instance"
          description="An EC2 instance may have consistently low CPU utilization. Review CloudWatch metrics."
          severity="Low"
          savings="Not yet calculated"
        />

        <RecommendationCard
          title="Old EBS Snapshot"
          description="An older EBS snapshot may no longer be required. Review its retention requirements."
          severity="Medium"
          savings="Not yet calculated"
        />

      </div>

    </DashboardLayout>
  )
}

export default Recommendations
