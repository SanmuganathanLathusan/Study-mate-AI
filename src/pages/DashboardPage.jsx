import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Clock, TrendingUp, BookOpen, Plus, MoreVertical, Star, ArrowRight } from 'lucide-react';

const DashboardPage = () => {
  const recentNotes = [
    { id: 1, title: 'Cell Biology Chapter 4', date: '2 hours ago', type: 'PDF', status: 'Summarized' },
    { id: 2, title: 'World History - WWII', date: 'Yesterday', type: 'DOCX', status: 'Processing' },
    { id: 3, title: 'Calculus Derivatives', date: '3 days ago', type: 'Image', status: 'Summarized' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Welcome back, Student! 👋</h1>
          <p className="mt-1 text-sm sm:text-base text-gray-500">Here's what's happening with your studies today.</p>
        </div>
        <Link 
          to="/dashboard/upload"
          className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 shadow-md shadow-indigo-200"
        >
          <Plus className="w-5 h-5" />
          New Study Material
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Notes</p>
            <p className="text-2xl font-bold text-gray-900">24</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Quizzes Taken</p>
            <p className="text-2xl font-bold text-gray-900">12</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="p-3 bg-green-50 text-green-600 rounded-xl">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Avg. Score</p>
            <p className="text-2xl font-bold text-gray-900">85%</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="p-3 bg-yellow-50 text-yellow-600 rounded-xl">
            <Star className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Study Streak</p>
            <p className="text-2xl font-bold text-gray-900">5 days</p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Notes */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">Recent Materials</h2>
            <Link to="/dashboard/summary" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">View all</Link>
          </div>
          <div className="divide-y divide-gray-100">
            {recentNotes.map((note) => (
              <div key={note.id} className="p-6 hover:bg-gray-50 transition-colors flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
                      {note.title}
                    </h3>
                    <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {note.date}
                      </span>
                      <span>•</span>
                      <span>{note.type}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                    note.status === 'Summarized' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-yellow-50 text-yellow-700 border border-yellow-200'
                  }`}>
                    {note.status}
                  </span>
                  <button className="text-gray-400 hover:text-gray-600 p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions / Activity */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Up Next</h2>
            <div className="space-y-4">
              <div className="p-4 rounded-xl border border-indigo-100 bg-indigo-50/50">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-indigo-900 text-sm">Review Calculus Quiz</h4>
                  <span className="text-xs font-medium text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded-full">Due Today</span>
                </div>
                <p className="text-xs text-indigo-700/80 mb-3">Based on your recent derivatives upload.</p>
                <Link to="/dashboard/quiz" className="text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                  Start Quiz <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
