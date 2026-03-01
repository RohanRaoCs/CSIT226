import { Link } from "react-router";
import { AlertCircle, Clock, MapPin, ArrowRight, Navigation } from "lucide-react";

export function CheckInGuidance() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Check-In Guidance</h1>
        <p className="text-gray-600">Find your check-in desk and complete the process efficiently.</p>
      </div>

      {/* Instruction Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-blue-900">
            <p className="font-medium mb-1">Important Information</p>
            <p className="text-sm text-blue-700 leading-relaxed">
              Please proceed to the check-in desk with your booking reference and travel documents. 
              Family check-in desks are available for passengers traveling with children.
            </p>
          </div>
        </div>
      </div>

      {/* Check-in Information Panel */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Check-In Details</h2>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-3 gap-6 mb-8">
            <div>
              <div className="text-sm text-gray-500 mb-2">Check-In Desk</div>
              <div className="text-2xl font-bold text-blue-600">Zone C, Desk 12-18</div>
            </div>

            <div>
              <div className="text-sm text-gray-500 mb-2">Airline</div>
              <div className="text-2xl font-bold text-gray-900">British Airways</div>
            </div>

            <div>
              <div className="text-sm text-gray-500 mb-2">Estimated Wait Time</div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-green-600" />
                <div className="text-2xl font-bold text-green-600">8 mins</div>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="mb-6">
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg border-2 border-gray-300 relative overflow-hidden" style={{ height: '400px' }}>
              {/* Cross pattern */}
              <svg className="absolute inset-0 w-full h-full opacity-20">
                <line x1="0" y1="0" x2="100%" y2="100%" stroke="#374151" strokeWidth="2" />
                <line x1="100%" y1="0" x2="0" y2="100%" stroke="#374151" strokeWidth="2" />
              </svg>
              
              {/* Map placeholder content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <div className="text-lg font-medium text-gray-600">Terminal 3 Layout</div>
                  <div className="text-sm text-gray-500 mt-2">Interactive map showing route to Check-In Zone C</div>
                </div>
              </div>

              {/* Overlays */}
              <div className="absolute top-4 left-4 bg-white px-4 py-2 rounded-lg shadow-lg border border-gray-200">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-medium">You are here</span>
                </div>
              </div>
              
              <div className="absolute top-4 right-4 bg-white px-4 py-2 rounded-lg shadow-lg border border-gray-200">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="font-medium">Check-In Zone C</span>
                </div>
              </div>

              <div className="absolute bottom-4 left-4 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Navigation className="w-4 h-4" />
                  <span>Walking time: 3 minutes</span>
                </div>
              </div>
            </div>
          </div>

          {/* Route Information */}
          <div className="flex items-center justify-between bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <Navigation className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-medium text-gray-900">Optimized Family Route</div>
                <div className="text-sm text-gray-600">Includes accessible paths and rest areas</div>
              </div>
            </div>
            <div className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium">
              Priority Access Available
            </div>
          </div>
        </div>
      </div>

      {/* Primary Action */}
      <div className="flex justify-end">
        <Link 
          to="/security"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium shadow-lg transition-colors"
        >
          Check-In Complete
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
}
