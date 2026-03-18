import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { BrainCircuit, FileText, Zap, BookOpen, ChevronRight, CheckCircle2 } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar />
      
      {/* Hero Section */}
      <main className="flex-1">
        <div className="relative overflow-hidden bg-white">
          <div className="relative pt-16 pb-16 sm:pb-24 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="text-center w-full max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 font-medium text-sm mb-8 animate-fade-in-up">
                <BrainCircuit className="w-4 h-4" />
                <span>AI-Powered Study Assistant</span>
              </div>
              <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl mb-6">
                <span className="block">Transform your notes into</span>
                <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent pb-1">
                  actionable knowledge
                </span>
              </h1>
              <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
                Upload your lecture notes and let StudyMate AI generate summaries, flashcards, and quizzes to help you master any subject faster.
              </p>
              <div className="mt-8 sm:flex sm:justify-center gap-4">
                <div className="rounded-md shadow">
                  <Link
                    to="/register"
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 md:py-4 md:text-lg transition-all duration-200 transform hover:scale-105"
                  >
                    Start studying now
                    <ChevronRight className="ml-2 w-5 h-5" />
                  </Link>
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-3">
                  <a
                    href="#features"
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-xl text-indigo-700 bg-indigo-100 hover:bg-indigo-200 md:py-4 md:text-lg transition-colors duration-200"
                  >
                    See how it works
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div id="features" className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">Features</h2>
              <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                A better way to study
              </p>
              <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                Everything you need to turn raw information into actual understanding.
              </p>
            </div>

            <div className="mt-20">
              <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300">
                  <div className="h-12 w-12 rounded-xl bg-indigo-100 flex items-center justify-center mb-6">
                    <FileText className="h-6 w-6 text-indigo-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Smart Summaries</h3>
                  <p className="text-gray-500">
                    Condense hours of lectures and pages of text into bite-sized, digestible bullet points automatically.
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300">
                  <div className="h-12 w-12 rounded-xl bg-purple-100 flex items-center justify-center mb-6">
                    <BookOpen className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Quiz Generation</h3>
                  <p className="text-gray-500">
                    Test your knowledge with multiple-choice questions dynamically generated from your uploaded materials.
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300">
                  <div className="h-12 w-12 rounded-xl bg-pink-100 flex items-center justify-center mb-6">
                    <Zap className="h-6 w-6 text-pink-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Progress Tracking</h3>
                  <p className="text-gray-500">
                    Monitor your learning velocity, quiz scores, and subject mastery over time with visual analytics.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center flex-col md:flex-row gap-4">
            <div className="flex items-center gap-2">
              <BrainCircuit className="h-6 w-6 text-indigo-600" />
              <span className="text-lg font-bold text-gray-900">StudyMate AI</span>
            </div>
            <p className="text-base text-gray-400">
              &copy; {new Date().getFullYear()} StudyMate AI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
