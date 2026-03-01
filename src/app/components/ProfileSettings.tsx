import { User, Mail, Phone, CreditCard, Globe, Users, Bell, Settings, FileText, HelpCircle, Info } from "lucide-react";

export function ProfileSettings() {
  const children = [
    { name: "Emma Johnson", age: 8, preferences: "Vegetarian, Window seat" },
    { name: "Oliver Johnson", age: 5, preferences: "No nuts, Extra snacks" },
    { name: "Sophia Johnson", age: 10, preferences: "Aisle seat, Books" },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Profile & Settings</h1>
        <p className="text-gray-600">Manage your family profile and application preferences.</p>
      </div>

      {/* Parent Profile Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-900">Parent Profile</h2>
          </div>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg">
                <User className="w-5 h-5 text-gray-400" />
                <input 
                  type="text" 
                  value="Sarah Johnson" 
                  className="flex-1 bg-transparent outline-none text-gray-900"
                  readOnly
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg">
                <Mail className="w-5 h-5 text-gray-400" />
                <input 
                  type="email" 
                  value="sarah.johnson@email.com" 
                  className="flex-1 bg-transparent outline-none text-gray-900"
                  readOnly
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
              <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg">
                <Phone className="w-5 h-5 text-gray-400" />
                <input 
                  type="tel" 
                  value="+44 7700 900123" 
                  className="flex-1 bg-transparent outline-none text-gray-900"
                  readOnly
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Frequent Flyer Number</label>
              <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg">
                <Globe className="w-5 h-5 text-gray-400" />
                <input 
                  type="text" 
                  value="BA-12345678" 
                  className="flex-1 bg-transparent outline-none text-gray-900"
                  readOnly
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Children Profiles Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-purple-600" />
            <h2 className="text-lg font-semibold text-gray-900">Children Profiles</h2>
          </div>
        </div>
        
        <div className="p-6 space-y-4">
          {children.map((child, index) => (
            <div 
              key={index}
              className="bg-gradient-to-r from-purple-50/50 to-pink-50/50 border-2 border-purple-200 rounded-lg p-5"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <div className="text-sm font-medium text-gray-500 mb-1">Child Name</div>
                  <div className="font-semibold text-gray-900">{child.name}</div>
                </div>

                <div>
                  <div className="text-sm font-medium text-gray-500 mb-1">Age</div>
                  <div className="font-semibold text-gray-900">{child.age} years old</div>
                </div>

                <div>
                  <div className="text-sm font-medium text-gray-500 mb-1">Travel Preferences</div>
                  <div className="text-sm text-gray-700">{child.preferences}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Saved Travel Information */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-green-600" />
            <h2 className="text-lg font-semibold text-gray-900">Saved Travel Information</h2>
          </div>
        </div>
        
        <div className="p-6 space-y-3">
          <div className="flex items-center justify-between bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg p-4 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="font-medium text-gray-900">Passport Information</div>
                <div className="text-sm text-gray-500">4 passports on file</div>
              </div>
            </div>
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-white transition-colors">
              Edit
            </button>
          </div>

          <div className="flex items-center justify-between bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg p-4 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <div className="font-medium text-gray-900">Payment Methods</div>
                <div className="text-sm text-gray-500">2 cards saved</div>
              </div>
            </div>
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-white transition-colors">
              Edit
            </button>
          </div>

          <div className="flex items-center justify-between bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg p-4 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div className="font-medium text-gray-900">Frequent Destinations</div>
                <div className="text-sm text-gray-500">Barcelona, Paris, Rome</div>
              </div>
            </div>
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-white transition-colors">
              Edit
            </button>
          </div>
        </div>
      </div>

      {/* Application Settings */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-orange-50 to-red-50 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-orange-600" />
            <h2 className="text-lg font-semibold text-gray-900">Application Settings</h2>
          </div>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="font-medium text-gray-900 mb-1">Dark Mode</div>
              <div className="text-sm text-gray-600">Switch between light and dark theme</div>
            </div>
            <button className="relative w-14 h-7 bg-blue-600 rounded-full transition-colors">
              <div className="absolute top-0.5 right-0.5 w-6 h-6 bg-white rounded-full shadow-md transition-transform"></div>
            </button>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="font-medium text-gray-900 mb-1">Push Notifications</div>
                <div className="text-sm text-gray-600">Receive alerts for flight updates and gate changes</div>
              </div>
              <button className="relative w-14 h-7 bg-blue-600 rounded-full transition-colors">
                <div className="absolute top-0.5 right-0.5 w-6 h-6 bg-white rounded-full shadow-md transition-transform"></div>
              </button>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="font-medium text-gray-900 mb-1">Accessibility Options</div>
                <div className="text-sm text-gray-600">Text size, screen reader, and other accessibility features</div>
              </div>
              <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                Configure
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Static Settings List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="divide-y divide-gray-200">
          <button className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors text-left">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-gray-400" />
              <span className="font-medium text-gray-900">Privacy Policy</span>
            </div>
            <div className="text-gray-400">›</div>
          </button>

          <button className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors text-left">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-gray-400" />
              <span className="font-medium text-gray-900">Terms of Service</span>
            </div>
            <div className="text-gray-400">›</div>
          </button>

          <button className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors text-left">
            <div className="flex items-center gap-3">
              <HelpCircle className="w-5 h-5 text-gray-400" />
              <span className="font-medium text-gray-900">Help & Support</span>
            </div>
            <div className="text-gray-400">›</div>
          </button>

          <button className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors text-left">
            <div className="flex items-center gap-3">
              <Info className="w-5 h-5 text-gray-400" />
              <span className="font-medium text-gray-900">About familyflight</span>
            </div>
            <div className="text-gray-400">›</div>
          </button>
        </div>
      </div>
    </div>
  );
}
