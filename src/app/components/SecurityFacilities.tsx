import { Link } from "react-router";
import { QrCode, Clock, MapPin, Baby, ArrowRight, Sparkles } from "lucide-react";

export function SecurityFacilities() {
  const facilities = [
    { name: "Family Restrooms", type: "Toilets & Baby Change", distance: "50m ahead", available: true },
    { name: "Baby Care Room", type: "Private feeding & changing", distance: "Terminal 3, Gate A", available: true },
    { name: "Kids Play Area", type: "Pre-security play zone", distance: "Near Gate B entrance", available: true },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Security & Facilities</h1>
        <p className="text-gray-600">Access fast-track security and find nearby family facilities.</p>
      </div>

      {/* Fast-Track Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <h2 className="text-lg font-semibold text-gray-900">Fast-Track Access</h2>
          </div>
        </div>
        
        <div className="p-6">
          <div className="flex gap-8 items-start">
            {/* QR Code */}
            <div className="flex-shrink-0">
              <div className="w-48 h-48 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl border-2 border-purple-300 flex items-center justify-center relative overflow-hidden">
                {/* Cross pattern */}
                <svg className="absolute inset-0 w-full h-full opacity-20">
                  <line x1="0" y1="0" x2="100%" y2="100%" stroke="#9333ea" strokeWidth="2" />
                  <line x1="100%" y1="0" x2="0" y2="100%" stroke="#9333ea" strokeWidth="2" />
                </svg>
                
                <div className="text-center z-10">
                  <QrCode className="w-20 h-20 text-purple-600 mx-auto mb-2" />
                  <div className="text-sm font-medium text-purple-700">Fast-Track QR Code</div>
                </div>
              </div>
              <div className="mt-3 text-center">
                <div className="text-xs text-gray-500">Scan at security</div>
              </div>
            </div>

            {/* Access Information */}
            <div className="flex-1 space-y-6">
              <div>
                <div className="text-sm text-gray-500 mb-2">Access Status</div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <div className="text-xl font-semibold text-green-700">Active - Family Fast Track</div>
                </div>
                <div className="text-sm text-gray-600 mt-1">Valid for 4 passengers</div>
              </div>

              <div>
                <div className="text-sm text-gray-500 mb-2">Security Lane</div>
                <div className="text-xl font-semibold text-gray-900">Fast-Track Lane 2</div>
                <div className="text-sm text-gray-600 mt-1">Priority lane for families and special assistance</div>
              </div>

              <div>
                <div className="text-sm text-gray-500 mb-2">Estimated Wait Time</div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-green-600" />
                  <div className="text-xl font-semibold text-green-600">5 minutes</div>
                </div>
                <div className="text-sm text-gray-600 mt-1">Current queue status: Low</div>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <div className="text-sm text-purple-900 font-medium mb-1">Family Fast-Track Benefits</div>
                <ul className="text-sm text-purple-700 space-y-1">
                  <li>• Dedicated family security lane</li>
                  <li>• Assistance with strollers and car seats</li>
                  <li>• Skip the standard queue</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Facilities List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Nearby Family Facilities</h2>
        </div>
        
        <div className="p-6">
          <div className="space-y-3">
            {facilities.map((facility, index) => (
              <div 
                key={index}
                className="flex items-center justify-between bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg p-4 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Baby className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{facility.name}</div>
                    <div className="text-sm text-gray-600">{facility.type}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{facility.distance}</span>
                  </div>
                  {facility.available && (
                    <div className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                      Available
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Suggestion Banner */}
      <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 rounded-xl p-6">
        <div className="flex items-start gap-3">
          <Baby className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <div className="font-medium text-amber-900 mb-1">Helpful Suggestion</div>
            <div className="text-sm text-amber-800 leading-relaxed">
              Consider visiting the baby care facilities before proceeding through security. 
              All facilities shown above are located before the security checkpoint and won't delay your journey.
            </div>
          </div>
        </div>
      </div>

      {/* Primary Action */}
      <div className="flex justify-end">
        <Link 
          to="/airside"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium shadow-lg transition-colors"
        >
          Proceed to Security
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
}
