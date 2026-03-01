import { BookOpen, Gamepad2, Download, CheckCircle2, Clock } from "lucide-react";

export function KidsActivityHub() {
  const children = [
    { id: 1, name: "Emma", age: 8 },
    { id: 2, name: "Oliver", age: 5 },
    { id: 3, name: "Sophia", age: 10 },
  ];

  const stories = [
    { title: "The Adventure Island", duration: "15 min", age: "5-8 years", downloaded: true },
    { title: "Space Explorer Journey", duration: "20 min", age: "8-12 years", downloaded: true },
    { title: "Magic Forest Tales", duration: "12 min", age: "4-7 years", downloaded: true },
    { title: "Dinosaur Discovery", duration: "18 min", age: "6-10 years", downloaded: true },
  ];

  const games = [
    { title: "Airport Adventure Quiz", type: "Quiz", duration: "10 min", progress: 100 },
    { title: "Puzzle Master Challenge", type: "Puzzle", duration: "15 min", progress: 100 },
    { title: "Memory Match Game", type: "Game", duration: "8 min", progress: 60 },
    { title: "Word Search Fun", type: "Puzzle", duration: "12 min", progress: 45 },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Kids' Activity Hub</h1>
        <p className="text-gray-600">Offline entertainment to keep the family engaged during your flight.</p>
      </div>

      {/* Child Selector */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-4">
          <div className="text-sm font-medium text-gray-700">Select Child:</div>
          <div className="flex gap-2">
            {children.map((child, index) => (
              <button 
                key={child.id}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  index === 0 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {child.name} ({child.age})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Offline Stories Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-900">Offline Stories</h2>
          </div>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {stories.map((story, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 rounded-lg p-5 hover:border-purple-300 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">{story.title}</h3>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{story.duration}</span>
                      </div>
                      <div>•</div>
                      <div>{story.age}</div>
                    </div>
                  </div>
                  {story.downloaded && (
                    <div className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Downloaded</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Games & Quizzes Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-orange-50 to-red-50 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Gamepad2 className="w-5 h-5 text-orange-600" />
            <h2 className="text-lg font-semibold text-gray-900">Games & Quizzes</h2>
          </div>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {games.map((game, index) => (
              <div 
                key={index}
                className="bg-white border-2 border-gray-200 rounded-lg p-5 hover:border-orange-300 transition-colors"
              >
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-gray-900">{game.title}</h3>
                    <div className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                      {game.type}
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">{game.duration}</div>
                </div>
                
                {/* Download Progress */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-xs text-gray-500">Download Progress</div>
                    <div className="text-xs font-medium text-gray-700">{game.progress}%</div>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all ${
                        game.progress === 100 ? 'bg-green-500' : 'bg-blue-500'
                      }`}
                      style={{ width: `${game.progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Download className="w-5 h-5 text-green-600" />
            <h2 className="text-lg font-semibold text-gray-900">Download Progress</h2>
          </div>
        </div>
        
        <div className="p-6">
          <div className="mb-4">
            <div className="flex items-center justify-between mb-3">
              <div className="text-sm font-medium text-gray-700">Overall Completion</div>
              <div className="text-2xl font-bold text-green-600">75%</div>
            </div>
            <div className="bg-gray-200 rounded-full h-4 overflow-hidden">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-full rounded-full transition-all" style={{ width: '75%' }}></div>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="text-gray-600">6 of 8 items ready</div>
            <div className="text-gray-500">2 items remaining</div>
          </div>

          <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-900">
                <span className="font-medium">All content will be available offline during your flight.</span> Downloads will 
                complete automatically before boarding.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
