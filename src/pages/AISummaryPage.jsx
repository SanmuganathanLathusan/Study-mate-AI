import React, { useState } from 'react';
import { FileText, Copy, ThumbsUp, ThumbsDown, Share2, Sparkles, BookOpen } from 'lucide-react';

const AISummaryPage = () => {
  const [activeTab, setActiveTab] = useState('summary');

  const content = {
    title: "Cell Biology Chapter 4: Membrane Structure & Function",
    originalFile: "cell_bio_ch4.pdf",
    summary: `
      • The plasma membrane is selectively permeable, regulating the cell's molecular traffic.
      • Fluid Mosaic Model: The membrane is a fluid structure with a "mosaic" of various proteins embedded in or attached to a bilayer of phospholipids.
      • Phospholipids are amphipathic molecules, containing both hydrophobic and hydrophilic regions.
      • Membrane proteins functions: Transport, enzymatic activity, signal transduction, cell-cell recognition, intercellular joining, attachment to the cytoskeleton and ECM.
      • Passive transport is diffusion of a substance across a membrane with no energy investment.
      • Active transport uses energy (ATP) to move solutes against their gradients.
      • Bulk transport across the plasma membrane occurs by exocytosis and endocytosis.
    `,
    keyConcepts: [
      { term: "Selective Permeability", definition: "The property of biological membranes that allows some substances to cross more easily than others." },
      { term: "Amphipathic", definition: "A molecule that has both a hydrophilic region and a hydrophobic region." },
      { term: "Fluid Mosaic Model", definition: "The currently accepted model of cell membrane structure." },
      { term: "Osmosis", definition: "The diffusion of free water molecules across a selectively permeable membrane." },
    ]
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header Info */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-indigo-100 text-indigo-700 text-xs font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> AI Generated
            </span>
            <span className="text-gray-500 text-sm">Source: {content.originalFile}</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 leading-tight">{content.title}</h1>
        </div>
        <div className="flex gap-2">
          <button className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors border border-gray-200">
            <Copy className="w-5 h-5" />
          </button>
          <button className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors border border-gray-200">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Navigation Tabs */}
        <div className="flex border-b border-gray-100 px-6">
          <button 
            onClick={() => setActiveTab('summary')}
            className={`py-4 px-4 font-medium text-sm border-b-2 transition-colors ${
              activeTab === 'summary' 
                ? 'border-indigo-600 text-indigo-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-200'
            }`}
          >
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4" /> Bullet Summary
            </div>
          </button>
          <button 
            onClick={() => setActiveTab('concepts')}
            className={`py-4 px-4 font-medium text-sm border-b-2 transition-colors ${
              activeTab === 'concepts' 
                ? 'border-indigo-600 text-indigo-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-200'
            }`}
          >
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" /> Key Concepts Filter
            </div>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 md:p-8 min-h-[400px]">
          {activeTab === 'summary' ? (
            <div className="prose prose-indigo max-w-none prose-p:text-gray-600 prose-li:text-gray-600">
              <div className="space-y-4 text-base leading-relaxed">
                {content.summary.split('•').filter(Boolean).map((point, index) => (
                  <div key={index} className="flex items-start gap-3 bg-gray-50/50 p-4 rounded-xl border border-gray-100">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0"></span>
                    <p className="m-0 text-gray-700">{point.trim()}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {content.keyConcepts.map((concept, idx) => (
                <div key={idx} className="p-5 border border-gray-100 rounded-xl bg-gradient-to-br from-white to-gray-50 shadow-sm hover:border-indigo-200 transition-colors">
                  <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <span className="text-indigo-600 pb-0.5 border-b-2 border-indigo-100">{concept.term}</span>
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{concept.definition}</p>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {/* Feedback footer */}
        <div className="bg-gray-50 p-4 border-t border-gray-100 flex items-center justify-between">
          <span className="text-sm text-gray-500 font-medium">Was this summary helpful?</span>
          <div className="flex gap-2">
            <button className="p-1.5 rounded-lg text-gray-400 hover:text-green-600 hover:bg-green-50 transition-colors">
              <ThumbsUp className="w-5 h-5" />
            </button>
            <button className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors">
              <ThumbsDown className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AISummaryPage;
