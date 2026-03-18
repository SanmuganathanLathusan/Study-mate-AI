import React, { useState, useCallback } from 'react';
import { Upload, CheckCircle2, ArrowRight, RotateCcw, Loader, AlertCircle } from 'lucide-react';

const QuizGeneratorPage = () => {
  const [isDragging, setIsDragging] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [fileName, setFileName] = useState('');

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const generateQuizFromPDF = useCallback(async (file) => {
    if (!file || file.type !== 'application/pdf') {
      setError('Please upload a PDF file');
      return;
    }

    setLoading(true);
    setError(null);
    setFileName(file.name);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('numQuestions', '5');

    try {
      const response = await fetch('http://localhost:5000/api/generate-quiz', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate quiz');
      }

      const result = await response.json();
      setQuiz(result.quiz);
      setQuizStarted(false);
      setCurrentQuestion(0);
      setScore(0);
      setSelectedAnswer(null);
      setShowResult(false);
    } catch (err) {
      console.error('Error generating quiz:', err);
      setError(err.message || 'Failed to generate quiz');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      generateQuizFromPDF(e.dataTransfer.files[0]);
    }
  }, [generateQuizFromPDF]);

  const handleFileInput = useCallback((e) => {
    if (e.target.files && e.target.files.length > 0) {
      generateQuizFromPDF(e.target.files[0]);
    }
  }, [generateQuizFromPDF]);

  const handleStartQuiz = () => {
    setQuizStarted(true);
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
  };

  const handleAnswer = (index) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    if (index === quiz[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < quiz.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
    }
  };

  const handleRetry = () => {
    setQuiz(null);
    setQuizStarted(false);
    setError(null);
    setFileName('');
  };

  // Upload screen
  if (!quiz) {
    return (
      <div className="max-w-2xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Generate Quiz</h1>
          <p className="mt-2 text-gray-500">Upload a PDF to auto-generate quiz questions using AI</p>
        </div>

        {loading && (
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-8 text-center">
            <Loader className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
            <p className="text-blue-900 font-medium">Generating quiz questions...</p>
            <p className="text-sm text-blue-700 mt-1">This may take a moment</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
            <div className="flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-red-900 font-medium">Error: {error}</p>
                <p className="text-sm text-red-700 mt-1">
                  Make sure you have a valid OpenAI API key with billing enabled, or use demo mode.
                </p>
              </div>
            </div>
          </div>
        )}

        {!loading && (
          <div
            className={`relative border-2 border-dashed rounded-3xl p-12 text-center transition-all duration-300 ${
              isDragging
                ? 'border-indigo-500 bg-indigo-50'
                : 'border-gray-300 hover:border-indigo-400 bg-white hover:bg-gray-50'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <input
              type="file"
              id="pdf-upload"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              onChange={handleFileInput}
              accept=".pdf"
              disabled={loading}
            />

            <div className="flex flex-col items-center gap-4">
              <div className="p-4 bg-indigo-50 rounded-2xl text-indigo-600 border border-indigo-100">
                <Upload className="w-10 h-10" />
              </div>
              <div>
                <p className="text-lg font-medium text-gray-900">
                  Drag & drop your PDF here, or <span className="text-indigo-600">click to browse</span>
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Upload any PDF to generate AI-powered quiz questions
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Quiz start screen
  if (!quizStarted) {
    return (
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gray-900">Ready to take the quiz?</h1>
          <p className="text-xl text-gray-500">
            Generated from: <span className="font-semibold text-gray-900">{fileName}</span>
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center space-y-8">
          <div className="grid grid-cols-3 gap-6">
            <div className="space-y-2">
              <p className="text-4xl font-bold text-indigo-600">{quiz.length}</p>
              <p className="text-gray-600">Questions</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-bold text-purple-600">MC</p>
              <p className="text-gray-600">Multiple Choice</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-bold text-green-600">AI</p>
              <p className="text-gray-600">Generated</p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={handleStartQuiz}
              className="w-full px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-colors"
            >
              Start Quiz <ArrowRight className="inline ml-2 w-5 h-5" />
            </button>
            <button
              onClick={handleRetry}
              className="w-full px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold rounded-xl transition-colors"
            >
              Upload Different PDF
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Quiz taking screen
  if (!showResult) {
    const question = quiz[currentQuestion];
    const progress = ((currentQuestion + 1) / quiz.length) * 100;

    return (
      <div className="max-w-3xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <p className="text-sm font-medium text-gray-600">Question {currentQuestion + 1} of {quiz.length}</p>
            <p className="text-sm text-gray-500">{Math.round(progress)}%</p>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-indigo-600 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{question.question}</h2>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={selectedAnswer !== null}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                  selectedAnswer === null
                    ? 'border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 cursor-pointer'
                    : index === question.correctAnswer
                    ? 'border-green-500 bg-green-50'
                    : index === selectedAnswer
                    ? 'border-red-500 bg-red-50'
                    : 'border-gray-200 opacity-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      selectedAnswer === index
                        ? index === question.correctAnswer
                          ? 'border-green-500 bg-green-500'
                          : 'border-red-500 bg-red-500'
                        : 'border-gray-300'
                    }`}
                  >
                    {selectedAnswer === index && <CheckCircle2 className="w-4 h-4 text-white" />}
                  </div>
                  <span className={selectedAnswer === index ? 'font-semibold' : ''}>{option}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Feedback */}
          {selectedAnswer !== null && (
            <div className={`p-4 rounded-xl ${
              selectedAnswer === question.correctAnswer
                ? 'bg-green-50 border border-green-200'
                : 'bg-red-50 border border-red-200'
            }`}>
              <p className={`font-semibold mb-2 ${
                selectedAnswer === question.correctAnswer ? 'text-green-900' : 'text-red-900'
              }`}>
                {selectedAnswer === question.correctAnswer ? '✓ Correct!' : '✗ Incorrect'}
              </p>
              <p className={selectedAnswer === question.correctAnswer ? 'text-green-800' : 'text-red-800'}>
                {question.explanation}
              </p>
            </div>
          )}

          {/* Next Button */}
          {selectedAnswer !== null && (
            <button
              onClick={handleNext}
              className="w-full px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-colors"
            >
              {currentQuestion === quiz.length - 1 ? 'See Results' : 'Next Question'} <ArrowRight className="inline ml-2 w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    );
  }

  // Results screen
  const percentage = Math.round((score / quiz.length) * 100);
  const isPassing = percentage >= 70;

  return (
    <div className="max-w-3xl mx-auto space-y-8 text-center">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">Quiz Complete!</h1>
        <p className="text-xl text-gray-500">Here's how you performed</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 space-y-8">
        <div className="space-y-2">
          <div className={`text-6xl font-bold ${isPassing ? 'text-green-600' : 'text-orange-600'}`}>
            {percentage}%
          </div>
          <p className="text-xl text-gray-600">
            {score} out of {quiz.length} questions correct
          </p>
        </div>

        <div className={`p-6 rounded-xl ${isPassing ? 'bg-green-50 border border-green-200' : 'bg-orange-50 border border-orange-200'}`}>
          <p className={isPassing ? 'text-green-900 font-semibold text-lg' : 'text-orange-900 font-semibold text-lg'}>
            {isPassing ? '🎉 Excellent! You passed!' : '📚 Keep studying and try again!'}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={handleRetry}
            className="w-full px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Try Another PDF
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizGeneratorPage;
