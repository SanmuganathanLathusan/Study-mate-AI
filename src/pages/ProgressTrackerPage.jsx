import React from 'react';
import { Target, TrendingUp, Award, Calendar, ChevronRight } from 'lucide-react';

const ProgressTrackerPage = () => {
  const subjects = [
    { name: 'Cell Biology', progress: 85, color: 'bg-green-500' },
    { name: 'World History', progress: 60, color: 'bg-blue-500' },
    { name: 'Calculus', progress: 40, color: 'bg-purple-500' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Your Progress</h1>
        <p className="mt-2 text-sm sm:text-base text-gray-500">Track your learning journey and mastery across subjects.</p>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">Overall Mastery</p>
            <h3 className="text-3xl font-bold text-gray-900">68%</h3>
            <p className="text-sm text-green-600 font-medium flex items-center gap-1 mt-2">
              <TrendingUp className="w-4 h-4" /> +12% this week
            </p>
          </div>
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
            <Target className="w-6 h-6" />
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">Study Streak</p>
            <h3 className="text-3xl font-bold text-gray-900">5 Days</h3>
            <p className="text-sm text-gray-500 mt-2">Personal best: 14 days</p>
          </div>
          <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
            <Calendar className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">Total Points</p>
            <h3 className="text-3xl font-bold text-gray-900">1,240</h3>
            <p className="text-sm text-gray-500 mt-2">Next rank at 2,000</p>
          </div>
          <div className="p-3 bg-yellow-50 text-yellow-600 rounded-xl">
            <Award className="w-6 h-6" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Subject Mastery */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Subject Mastery</h2>
          <div className="space-y-6">
            {subjects.map((subject, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold text-gray-700">{subject.name}</span>
                  <span className="text-sm font-medium text-gray-500">{subject.progress}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                  <div 
                    className={`${subject.color} h-2.5 rounded-full transition-all duration-1000 ease-out`} 
                    style={{ width: `${subject.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-8 w-full py-2.5 text-sm font-medium text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors flex items-center justify-center gap-1">
            View All Subjects <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Recent Achievements */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Recent Achievements</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="h-12 w-12 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">🏆</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Quiz Master</h4>
                <p className="text-sm text-gray-500">Scored 100% on 3 consecutive quizzes.</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">📚</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Bookworm</h4>
                <p className="text-sm text-gray-500">Uploaded and summarized 10 documents.</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors opacity-60 grayscale filter">
              <div className="h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">🔥</span>
              </div>
              <div className="flex-1">
                <div className="flex justify-between">
                  <h4 className="font-semibold text-gray-900">Consistency</h4>
                  <span className="text-xs font-medium bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">5/7 Days</span>
                </div>
                <p className="text-sm text-gray-500 mt-1">Study for 7 consecutive days.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressTrackerPage;
