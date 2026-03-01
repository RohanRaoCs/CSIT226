import { Link, Outlet, useLocation } from "react-router";
import { Plane, CheckCircle, Shield, Coffee, PlaneLanding, Sparkles, User, Clock } from "lucide-react";

export function Layout() {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Overview", icon: Plane },
    { path: "/check-in", label: "Check-In", icon: CheckCircle },
    { path: "/security", label: "Security", icon: Shield },
    { path: "/airside", label: "Airside", icon: Coffee },
    { path: "/boarding", label: "Boarding", icon: PlaneLanding },
    { path: "/kids-activities", label: "Kids' Activities", icon: Sparkles },
    { path: "/profile", label: "Profile", icon: User },
  ];

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Top Header Bar */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
        <div className="px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Plane className="w-6 h-6" />
            <span className="text-xl font-semibold">familyflight</span>
          </div>
          <div className="flex items-center gap-4 text-sm bg-blue-800/30 px-4 py-2 rounded-lg">
            <div>
              <span className="text-blue-200">Flight:</span>
              <span className="ml-2 font-medium">BA2491</span>
            </div>
            <div className="h-4 w-px bg-blue-400/50"></div>
            <div>
              <span className="text-blue-200">To:</span>
              <span className="ml-2 font-medium">Barcelona</span>
            </div>
            <div className="h-4 w-px bg-blue-400/50"></div>
            <div>
              <span className="text-blue-200">Terminal:</span>
              <span className="ml-2 font-medium">3</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar Navigation */}
        <div className="w-64 bg-white border-r border-gray-200 shadow-sm">
          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg transition-all
                    ${isActive 
                      ? 'bg-blue-50 text-blue-700 font-medium shadow-sm' 
                      : 'text-gray-700 hover:bg-gray-50'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto bg-gray-50">
          <div className="max-w-5xl mx-auto p-8">
            <Outlet />
          </div>
        </div>

        {/* Right Context Panel */}
        <div className="w-80 bg-white border-l border-gray-200 shadow-sm">
          <div className="p-6 space-y-6">
            {/* Time to Departure */}
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
                <Clock className="w-3.5 h-3.5" />
                <span>Time to Departure</span>
              </div>
              <div className="bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-200 rounded-xl p-6 text-center">
                <div className="text-4xl font-bold text-orange-600">3:42:15</div>
                <div className="text-sm text-orange-700 mt-2">Hours remaining</div>
              </div>
            </div>

            {/* Current Step */}
            <div>
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
                Current Step
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                  <div className="font-semibold text-blue-900">Step 1 of 6</div>
                </div>
                <div className="text-sm text-blue-700">Planning your journey</div>
              </div>
            </div>

            {/* Reassurance Message */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-4">
              <div className="text-sm text-green-800 leading-relaxed">
                You're on track! Follow the journey steps to ensure a smooth travel experience for your family.
              </div>
            </div>

            {/* Progress Bar */}
            <div>
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                Journey Progress
              </div>
              <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-full w-1/6 rounded-full transition-all"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}