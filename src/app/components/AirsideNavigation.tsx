import { Link } from "react-router";
import { MapPin, Clock, Utensils, ArrowRight, CheckCircle2, Star } from "lucide-react";

export function AirsideNavigation() {
  const foodOptions = [
    { 
      name: "The Family Kitchen", 
      cuisine: "International kids menu", 
      wait: "5 mins",
      rating: 4.5,
      kidfriendly: true 
    },
    { 
      name: "Pizza Express", 
      cuisine: "Italian • Children's portions", 
      wait: "8 mins",
      rating: 4.3,
      kidfriendly: true 
    },
    { 
      name: "Pret A Manger", 
      cuisine: "Sandwiches • Healthy options", 
      wait: "2 mins",
      rating: 4.1,
      kidfriendly: true 
    },
    { 
      name: "Wagamama", 
      cuisine: "Asian • Kids menu available", 
      wait: "12 mins",
      rating: 4.4,
      kidfriendly: true 
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Airside Navigation & Food</h1>
        <p className="text-gray-600">You're through security! Find your gate and explore dining options.</p>
      </div>

      {/* Gate Information Panel */}
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl shadow-lg overflow-hidden">
        <div className="px-6 py-5 border-b border-blue-400/30">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            <h2 className="text-lg font-semibold">Gate Information</h2>
          </div>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-3 gap-6 mb-4">
            <div>
              <div className="text-blue-100 text-sm mb-2">Departure Gate</div>
              <div className="text-4xl font-bold">B24</div>
            </div>

            <div>
              <div className="text-blue-100 text-sm mb-2">Gate Opens</div>
              <div className="text-2xl font-semibold">16:30</div>
              <div className="text-blue-200 text-sm mt-1">In 1 hour 20 mins</div>
            </div>

            <div>
              <div className="text-blue-100 text-sm mb-2">Walking Time to Gate</div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <div className="text-2xl font-semibold">7 mins</div>
              </div>
            </div>
          </div>

          {/* Reassurance Message */}
          <div className="bg-blue-400/20 backdrop-blur-sm border border-blue-300/30 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div className="text-sm leading-relaxed">
                <span className="font-semibold">You have plenty of time!</span> You can enjoy a relaxed meal 
                and still reach your gate with time to spare. We'll remind you when it's time to head to the gate.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Child-Friendly Food Options */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-orange-50 to-red-50 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Utensils className="w-5 h-5 text-orange-600" />
              <h2 className="text-lg font-semibold text-gray-900">Child-Friendly Food Options</h2>
            </div>
            <div className="text-sm text-gray-600">All locations on route to Gate B24</div>
          </div>
        </div>
        
        <div className="p-6">
          <div className="space-y-3">
            {foodOptions.map((option, index) => (
              <div 
                key={index}
                className="group bg-white hover:bg-orange-50 border-2 border-gray-200 hover:border-orange-300 rounded-lg p-5 transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{option.name}</h3>
                      {option.kidfriendly && (
                        <div className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">
                          Kid-Friendly
                        </div>
                      )}
                    </div>
                    <div className="text-sm text-gray-600 mb-2">{option.cuisine}</div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span className="text-sm font-medium text-gray-700">{option.rating}</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>Wait: {option.wait}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <button className="w-6 h-6 border-2 border-gray-300 rounded group-hover:border-orange-500 transition-colors">
                      {/* Checkbox placeholder */}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="text-sm text-blue-900">
              <span className="font-medium">Tip:</span> Select your preferred restaurant and we'll factor 
              the dining time into your journey plan to ensure you reach the gate on time.
            </div>
          </div>
        </div>
      </div>

      {/* Primary Action */}
      <div className="flex justify-end">
        <Link 
          to="/boarding"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium shadow-lg transition-colors"
        >
          Proceed to Gate
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
}
