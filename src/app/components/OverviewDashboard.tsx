import { Link } from "react-router";
import { Plane, MapPin, Clock, Building, ArrowRight, CheckCircle2 } from "lucide-react";

export function OverviewDashboard() {
  const journeySteps = [
    { id: 1, label: "Arrival at Airport", time: "14:30", status: "completed" },
    { id: 2, label: "Check-In", time: "14:45", status: "current" },
    { id: 3, label: "Security Screening", time: "15:15", status: "upcoming" },
    { id: 4, label: "Airside & Refreshments", time: "15:45", status: "upcoming" },
    { id: 5, label: "Gate Arrival", time: "16:30", status: "upcoming" },
    { id: 6, label: "Boarding", time: "16:50", status: "upcoming" },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Journey Overview</h1>
        <p className="text-gray-600">Welcome to familyflight. Here's your complete journey at a glance.</p>
      </div>

      {/* Status Banner */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="w-8 h-8" />
          <div>
            <div className="text-lg font-semibold">Ready for Departure</div>
            <div className="text-green-100">All systems are go! Your family journey is planned and ready.</div>
          </div>
        </div>
      </div>

      {/* Flight Details Panel */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Flight Details</h2>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Plane className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">Flight Number</div>
                <div className="text-lg font-semibold text-gray-900">BA2491</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">Destination</div>
                <div className="text-lg font-semibold text-gray-900">Barcelona (BCN)</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">Departure Time</div>
                <div className="text-lg font-semibold text-gray-900">17:10</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Building className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">Terminal</div>
                <div className="text-lg font-semibold text-gray-900">Terminal 3</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Journey Timeline */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Journey Timeline</h2>
        </div>
        
        <div className="p-6">
          <div className="space-y-4">
            {journeySteps.map((step, index) => (
              <div key={step.id} className="flex items-center gap-4">
                <div className={`
                  w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-semibold
                  ${step.status === 'completed' ? 'bg-green-500 text-white' : 
                    step.status === 'current' ? 'bg-blue-500 text-white animate-pulse' : 
                    'bg-gray-200 text-gray-600'}
                `}>
                  {step.status === 'completed' ? <CheckCircle2 className="w-5 h-5" /> : step.id}
                </div>
                
                <div className="flex-1">
                  <div className={`font-medium ${
                    step.status === 'current' ? 'text-blue-700' : 'text-gray-900'
                  }`}>
                    {step.label}
                  </div>
                  <div className="text-sm text-gray-500">Scheduled: {step.time}</div>
                </div>

                {step.status === 'current' && (
                  <div className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                    Current
                  </div>
                )}
                
                {index < journeySteps.length - 1 && (
                  <div className="hidden md:block">
                    <ArrowRight className="w-5 h-5 text-gray-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Primary Action */}
      <div className="flex justify-end">
        <Link 
          to="/check-in"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium shadow-lg transition-colors"
        >
          Begin Journey
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
}
