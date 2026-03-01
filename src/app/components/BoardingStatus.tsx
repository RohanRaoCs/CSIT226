import { AlertCircle, Clock, MapPin, Users, QrCode } from "lucide-react";

export function BoardingStatus() {
  const passengers = [
    { id: 1, name: "Adult 1", seat: "12A", type: "adult" },
    { id: 2, name: "Adult 2", seat: "12B", type: "adult" },
    { id: 3, name: "Child 1", seat: "12C", type: "child" },
    { id: 4, name: "Child 2", seat: "12D", type: "child" },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Boarding Status</h1>
        <p className="text-gray-600">Your boarding passes are ready. Monitor boarding status below.</p>
      </div>

      {/* Priority Alert */}
      <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-lg font-semibold mb-1">Family Priority Boarding</div>
            <div className="text-purple-100">
              You're eligible for priority boarding! Please proceed to the gate when Group 1 is called.
            </div>
          </div>
        </div>
      </div>

      {/* Boarding Information */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Boarding Information</h2>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <MapPin className="w-6 h-6" />
                <div className="text-sm text-blue-100">Departure Gate</div>
              </div>
              <div className="text-5xl font-bold">B24</div>
            </div>

            <div className="bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <Clock className="w-6 h-6" />
                <div className="text-sm text-orange-100">Boarding Starts In</div>
              </div>
              <div className="text-5xl font-bold">22:15</div>
              <div className="text-orange-100 text-sm mt-2">Minutes : Seconds</div>
            </div>
          </div>

          <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <div className="text-sm font-medium text-green-900">
                Status: Gate Open • Now Boarding Group 1 (Priority & Families)
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Boarding Passes Panel */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-600" />
              <h2 className="text-lg font-semibold text-gray-900">Boarding Passes</h2>
            </div>
            <div className="text-sm text-gray-600">All passes ready</div>
          </div>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {passengers.map((passenger) => (
              <div 
                key={passenger.id}
                className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 rounded-xl p-5 hover:border-blue-300 transition-colors"
              >
                <div className="flex flex-col items-center text-center">
                  {/* QR Code */}
                  <div className="w-32 h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg border-2 border-blue-300 flex items-center justify-center mb-4 relative overflow-hidden">
                    {/* Cross pattern */}
                    <svg className="absolute inset-0 w-full h-full opacity-20">
                      <line x1="0" y1="0" x2="100%" y2="100%" stroke="#3b82f6" strokeWidth="2" />
                      <line x1="100%" y1="0" x2="0" y2="100%" stroke="#3b82f6" strokeWidth="2" />
                    </svg>
                    
                    <QrCode className="w-16 h-16 text-blue-600 z-10" />
                  </div>

                  {/* Passenger Info */}
                  <div className="font-semibold text-gray-900 mb-1">{passenger.name}</div>
                  <div className="text-sm text-gray-500 mb-2">Seat {passenger.seat}</div>
                  
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                    passenger.type === 'child' 
                      ? 'bg-pink-100 text-pink-700' 
                      : 'bg-blue-100 text-blue-700'
                  }`}>
                    {passenger.type === 'child' ? 'Child' : 'Adult'}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center text-sm text-gray-600 bg-gray-50 rounded-lg p-3">
            Tap any boarding pass to view full details or save to mobile wallet
          </div>
        </div>
      </div>

      {/* Information Note */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <div className="flex items-start gap-3">
          <Users className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <div className="font-medium text-blue-900 mb-2">Family Boarding Information</div>
            <div className="text-sm text-blue-800 leading-relaxed space-y-1">
              <p>• Families with children under 12 are invited to board during priority boarding</p>
              <p>• Please have all boarding passes ready (digital or printed)</p>
              <p>• Gate agents are available to assist with strollers and car seats</p>
              <p>• Boarding will close 10 minutes before departure time</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
