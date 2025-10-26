import React, { useState } from 'react';
import { Brain, BarChart3, Users, Lightbulb, Target } from 'lucide-react';

const DecisionMakingAssessment = () => {
  const [stage, setStage] = useState('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState({});
  const [results, setResults] = useState(null);

  const questions = [
    {
      id: 1,
      text: "When making decisions, I prefer to:",
      statements: [
        { text: "Act quickly and decisively", style: "directive" },
        { text: "Take time to analyze all data", style: "analytical" },
        { text: "Explore creative alternatives", style: "conceptual" },
        { text: "Consider how it affects people", style: "behavioral" }
      ]
    },
    {
      id: 2,
      text: "I am most comfortable with:",
      statements: [
        { text: "Clear rules and procedures", style: "directive" },
        { text: "Complex data and analysis", style: "analytical" },
        { text: "Brainstorming possibilities", style: "conceptual" },
        { text: "Group consensus", style: "behavioral" }
      ]
    },
    {
      id: 3,
      text: "My ideal work environment is:",
      statements: [
        { text: "Structured and efficient", style: "directive" },
        { text: "Detailed and precise", style: "analytical" },
        { text: "Innovative and flexible", style: "conceptual" },
        { text: "Collaborative and harmonious", style: "behavioral" }
      ]
    },
    {
      id: 4,
      text: "When solving problems, I rely on:",
      statements: [
        { text: "Past experience and intuition", style: "directive" },
        { text: "Facts and logical analysis", style: "analytical" },
        { text: "Vision and broad perspective", style: "conceptual" },
        { text: "Team input and feelings", style: "behavioral" }
      ]
    },
    {
      id: 5,
      text: "I prefer to receive information that is:",
      statements: [
        { text: "Brief and to the point", style: "directive" },
        { text: "Comprehensive and detailed", style: "analytical" },
        { text: "Big picture oriented", style: "conceptual" },
        { text: "People-focused", style: "behavioral" }
      ]
    },
    {
      id: 6,
      text: "In meetings, I tend to:",
      statements: [
        { text: "Focus on getting results", style: "directive" },
        { text: "Ask analytical questions", style: "analytical" },
        { text: "Suggest new approaches", style: "conceptual" },
        { text: "Build team agreement", style: "behavioral" }
      ]
    },
    {
      id: 7,
      text: "I make my best decisions when:",
      statements: [
        { text: "Under time pressure", style: "directive" },
        { text: "After thorough research", style: "analytical" },
        { text: "Considering long-term vision", style: "conceptual" },
        { text: "Everyone is on board", style: "behavioral" }
      ]
    },
    {
      id: 8,
      text: "My communication style is:",
      statements: [
        { text: "Direct and assertive", style: "directive" },
        { text: "Precise and systematic", style: "analytical" },
        { text: "Expressive and enthusiastic", style: "conceptual" },
        { text: "Supportive and empathetic", style: "behavioral" }
      ]
    },
    {
      id: 9,
      text: "I prefer goals that are:",
      statements: [
        { text: "Clear and achievable", style: "directive" },
        { text: "Challenging and complex", style: "analytical" },
        { text: "Innovative and ambitious", style: "conceptual" },
        { text: "Team-oriented", style: "behavioral" }
      ]
    },
    {
      id: 10,
      text: "When facing ambiguity, I:",
      statements: [
        { text: "Want quick clarity", style: "directive" },
        { text: "Seek more information", style: "analytical" },
        { text: "See opportunities", style: "conceptual" },
        { text: "Check with others", style: "behavioral" }
      ]
    },
    {
      id: 11,
      text: "My strength in decision-making is:",
      statements: [
        { text: "Speed and efficiency", style: "directive" },
        { text: "Thoroughness and accuracy", style: "analytical" },
        { text: "Creativity and vision", style: "conceptual" },
        { text: "Collaboration and sensitivity", style: "behavioral" }
      ]
    },
    {
      id: 12,
      text: "I am motivated by:",
      statements: [
        { text: "Results and control", style: "directive" },
        { text: "Intellectual challenge", style: "analytical" },
        { text: "Innovation and growth", style: "conceptual" },
        { text: "Helping others succeed", style: "behavioral" }
      ]
    },
    {
      id: 13,
      text: "My approach to risk is:",
      statements: [
        { text: "Calculated and controlled", style: "directive" },
        { text: "Carefully analyzed", style: "analytical" },
        { text: "Embraced for innovation", style: "conceptual" },
        { text: "Shared with team", style: "behavioral" }
      ]
    },
    {
      id: 14,
      text: "I value:",
      statements: [
        { text: "Efficiency and action", style: "directive" },
        { text: "Logic and precision", style: "analytical" },
        { text: "Imagination and possibilities", style: "conceptual" },
        { text: "Harmony and trust", style: "behavioral" }
      ]
    },
    {
      id: 15,
      text: "My decision-making motto would be:",
      statements: [
        { text: "Just do it", style: "directive" },
        { text: "Get it right", style: "analytical" },
        { text: "Think different", style: "conceptual" },
        { text: "Together we can", style: "behavioral" }
      ]
    },
    {
      id: 16,
      text: "I prefer to work with:",
      statements: [
        { text: "Clear authority structure", style: "directive" },
        { text: "Expert specialists", style: "analytical" },
        { text: "Innovative thinkers", style: "conceptual" },
        { text: "Supportive colleagues", style: "behavioral" }
      ]
    },
    {
      id: 17,
      text: "When I'm stressed, I tend to:",
      statements: [
        { text: "Take charge and act", style: "directive" },
        { text: "Analyze what went wrong", style: "analytical" },
        { text: "Brainstorm solutions", style: "conceptual" },
        { text: "Seek team support", style: "behavioral" }
      ]
    },
    {
      id: 18,
      text: "I am best at:",
      statements: [
        { text: "Making quick decisions", style: "directive" },
        { text: "Detailed planning", style: "analytical" },
        { text: "Strategic thinking", style: "conceptual" },
        { text: "Building relationships", style: "behavioral" }
      ]
    },
    {
      id: 19,
      text: "I prefer projects that:",
      statements: [
        { text: "Have clear outcomes", style: "directive" },
        { text: "Require deep analysis", style: "analytical" },
        { text: "Break new ground", style: "conceptual" },
        { text: "Involve teamwork", style: "behavioral" }
      ]
    },
    {
      id: 20,
      text: "My leadership style is:",
      statements: [
        { text: "Authoritative and decisive", style: "directive" },
        { text: "Analytical and thoughtful", style: "analytical" },
        { text: "Visionary and inspiring", style: "conceptual" },
        { text: "Participative and caring", style: "behavioral" }
      ]
    }
  ];

  const handleResponse = (questionIndex, statementIndex, score) => {
    const currentQuestionResponses = responses[questionIndex] || {};
    
    // Remove the old score for this statement if it exists
    const updatedResponses = { ...currentQuestionResponses };
    delete updatedResponses[statementIndex];
    
    // Check if this score is already used by another statement
    const usedScores = Object.values(updatedResponses);
    if (usedScores.includes(score)) {
      return; // Don't allow duplicate scores
    }
    
    // Add the new score
    const newResponses = {
      ...responses,
      [questionIndex]: {
        ...updatedResponses,
        [statementIndex]: score
      }
    };
    setResponses(newResponses);
  };

  const isQuestionComplete = (questionIndex) => {
    const questionResponses = responses[questionIndex];
    if (!questionResponses) return false;
    const scores = Object.values(questionResponses);
    // Check if all four scores (8, 4, 2, 1) have been used exactly once
    return scores.length === 4 && 
           scores.includes(8) && 
           scores.includes(4) && 
           scores.includes(2) && 
           scores.includes(1);
  };

  const canProceed = () => {
    return isQuestionComplete(currentQuestion);
  };

  const getUsedScores = (questionIndex) => {
    const questionResponses = responses[questionIndex] || {};
    return Object.values(questionResponses);
  };

  const isScoreUsed = (questionIndex, score, currentStatementIndex) => {
    const questionResponses = responses[questionIndex] || {};
    // Check if this score is used by any OTHER statement
    return Object.entries(questionResponses).some(
      ([stmtIdx, stmtScore]) => parseInt(stmtIdx) !== currentStatementIndex && stmtScore === score
    );
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResults();
    }
  };

  const calculateResults = () => {
    const scores = { directive: 0, analytical: 0, conceptual: 0, behavioral: 0 };
    
    questions.forEach((question, qIndex) => {
      question.statements.forEach((statement, sIndex) => {
        const score = responses[qIndex]?.[sIndex] || 0;
        scores[statement.style] += score;
      });
    });

    const total = Object.values(scores).reduce((a, b) => a + b, 0);
    const percentages = {
      directive: (scores.directive / total) * 100,
      analytical: (scores.analytical / total) * 100,
      conceptual: (scores.conceptual / total) * 100,
      behavioral: (scores.behavioral / total) * 100
    };

    setResults({ scores, percentages });
    setStage('results');
  };

  const resetAssessment = () => {
    setStage('intro');
    setCurrentQuestion(0);
    setResponses({});
    setResults(null);
  };

  const renderIntro = () => (
    <div className="max-w-3xl mx-auto text-center space-y-6">
      <div className="flex justify-center mb-6">
        <Brain className="w-20 h-20 text-blue-600" />
      </div>
      <h1 className="text-4xl font-bold text-gray-800">Decision-Making Style Assessment</h1>
      <p className="text-lg text-gray-600">Based on the Rowe-Mason Decision Style Inventory</p>
      
      <div className="bg-blue-50 p-6 rounded-lg text-left space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">About This Assessment</h2>
        <p className="text-gray-700">
          This questionnaire identifies your preferred decision-making style across four dimensions:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div className="bg-white p-4 rounded shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-5 h-5 text-red-600" />
              <h3 className="font-semibold">Directive</h3>
            </div>
            <p className="text-sm text-gray-600">Action-oriented, efficient, focuses on results</p>
          </div>
          <div className="bg-white p-4 rounded shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              <h3 className="font-semibold">Analytical</h3>
            </div>
            <p className="text-sm text-gray-600">Data-driven, thorough, systematic thinking</p>
          </div>
          <div className="bg-white p-4 rounded shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb className="w-5 h-5 text-amber-600" />
              <h3 className="font-semibold">Conceptual</h3>
            </div>
            <p className="text-sm text-gray-600">Creative, visionary, big-picture oriented</p>
          </div>
          <div className="bg-white p-4 rounded shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5 text-green-600" />
              <h3 className="font-semibold">Behavioral</h3>
            </div>
            <p className="text-sm text-gray-600">People-focused, collaborative, supportive</p>
          </div>
        </div>
        <div className="bg-yellow-50 p-4 rounded mt-4 border border-yellow-200">
          <h3 className="font-semibold mb-2 text-gray-800">How to Complete:</h3>
          <p className="text-gray-700 text-sm mb-2">
            For each question, you must rank ALL FOUR statements by assigning each score exactly once:
          </p>
          <ul className="text-sm text-gray-700 space-y-1 ml-4">
            <li><strong>8</strong> = Most like me (use once per question)</li>
            <li><strong>4</strong> = Somewhat like me (use once per question)</li>
            <li><strong>2</strong> = Less like me (use once per question)</li>
            <li><strong>1</strong> = Least like me (use once per question)</li>
          </ul>
          <p className="text-gray-700 text-sm mt-2 italic">
            Each score can only be used once per question. You must use all four scores.
          </p>
        </div>
      </div>
      
      <button
        onClick={() => setStage('questions')}
        className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
      >
        Start Assessment
      </button>
    </div>
  );

  const renderQuestions = () => {
    const question = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            {question.text}
          </h2>
          <p className="text-sm text-gray-600 mb-2">
            Rank each statement by assigning scores: <strong>8</strong> (Most like me), <strong>4</strong> (Somewhat like me), <strong>2</strong> (Less like me), <strong>1</strong> (Least like me)
          </p>
          
          {/* Available scores indicator */}
          <div className="bg-blue-50 p-3 rounded-lg mb-6">
            <div className="flex items-center gap-4 justify-center flex-wrap">
              <span className="text-sm font-medium text-gray-700">Remaining scores:</span>
              {[8, 4, 2, 1].map((score) => {
                const used = getUsedScores(currentQuestion).includes(score);
                return (
                  <div
                    key={score}
                    className={`px-3 py-1 rounded-lg font-bold ${
                      used 
                        ? 'bg-gray-300 text-gray-500 line-through' 
                        : 'bg-green-500 text-white'
                    }`}
                  >
                    {score}
                  </div>
                );
              })}
            </div>
          </div>
          
          <div className="space-y-6">
            {question.statements.map((statement, index) => {
              const currentScore = responses[currentQuestion]?.[index];
              return (
                <div key={index} className="border-b pb-4 last:border-b-0">
                  <p className="text-gray-700 mb-3 font-medium">{statement.text}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 w-16">Least</span>
                    <div className="flex gap-2 flex-1">
                      {[1, 2, 4, 8].map((score) => {
                        const isUsedByOther = isScoreUsed(currentQuestion, score, index);
                        const isCurrentScore = currentScore === score;
                        return (
                          <button
                            key={score}
                            onClick={() => handleResponse(currentQuestion, index, score)}
                            disabled={isUsedByOther}
                            className={`flex-1 py-3 px-2 rounded-lg border-2 font-semibold transition-all ${
                              isCurrentScore
                                ? 'border-blue-600 bg-blue-600 text-white shadow-lg scale-105'
                                : isUsedByOther
                                ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                                : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50 cursor-pointer'
                            }`}
                          >
                            {score}
                          </button>
                        );
                      })}
                    </div>
                    <span className="text-xs text-gray-500 w-16 text-right">Most</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex justify-between items-center">
          <button
            onClick={() => setCurrentQuestion(currentQuestion - 1)}
            disabled={currentQuestion === 0}
            className={`px-6 py-2 rounded-lg ${
              currentQuestion === 0
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
            }`}
          >
            ← Previous
          </button>
          
          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className={`px-8 py-3 rounded-lg font-semibold transition-colors ${
              canProceed()
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {currentQuestion === questions.length - 1 ? 'View Results' : 'Next Question →'}
          </button>
        </div>
      </div>
    );
  };

  const renderResults = () => {
    if (!results) return null;

    const { scores, percentages } = results;
    const dominant = Object.entries(percentages).sort((a, b) => b[1] - a[1])[0];
    
    // Population means from tested samples
    const populationMeans = {
      directive: 73,
      analytical: 90,
      conceptual: 85,
      behavioral: 55
    };

    const styleDescriptions = {
      directive: {
        title: "Directive Decision-Maker",
        icon: Target,
        color: "red",
        description: "You prefer to make quick, efficient decisions with clear outcomes. You value action, results, and practical solutions. You work best with structure and clear authority.",
        strengths: ["Decisive and action-oriented", "Efficient use of time", "Clear communication", "Results-focused"],
        considerations: ["May need to consider more alternatives", "Could benefit from gathering more input", "May rush important decisions"]
      },
      analytical: {
        title: "Analytical Decision-Maker",
        icon: BarChart3,
        color: "blue",
        description: "You excel at systematic analysis and data-driven decisions. You're thorough, detail-oriented, and value accuracy. You can handle complex information and ambiguity well.",
        strengths: ["Thorough and systematic", "Data-driven decisions", "High attention to detail", "Handles complexity well"],
        considerations: ["May over-analyze situations", "Could be slower to decide", "May focus too much on data vs. people"]
      },
      conceptual: {
        title: "Conceptual Decision-Maker",
        icon: Lightbulb,
        color: "amber",
        description: "You're creative, innovative, and focused on the big picture. You see possibilities and future potential. You thrive on new ideas and strategic thinking.",
        strengths: ["Creative and innovative", "Strategic long-term thinking", "Sees opportunities", "Comfortable with ambiguity"],
        considerations: ["May overlook practical details", "Could be too idealistic", "May need help with implementation"]
      },
      behavioral: {
        title: "Behavioral Decision-Maker",
        icon: Users,
        color: "green",
        description: "You prioritize people and relationships in your decisions. You're collaborative, empathetic, and value team consensus. You create supportive, harmonious environments.",
        strengths: ["Strong interpersonal skills", "Team-oriented", "Considers impact on people", "Builds consensus"],
        considerations: ["May avoid difficult decisions", "Could take longer for consensus", "May need to be more assertive"]
      }
    };

    const dominantStyle = styleDescriptions[dominant[0]];
    const Icon = dominantStyle.icon;

    // Calculate quadrant position
    const taskOrientation = percentages.directive + percentages.analytical;
    const peopleOrientation = percentages.conceptual + percentages.behavioral;
    const ambiguityTolerance = percentages.analytical + percentages.conceptual;
    const structurePreference = percentages.directive + percentages.behavioral;

    return (
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Your Decision-Making Profile</h1>
          <p className="text-gray-600">Based on your responses</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Brain Quadrant Visualization */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-4 text-center">Brain Functioning - Decision Styles</h2>
            <svg viewBox="0 0 500 500" className="w-full">
              {/* Brain outline - more organic shape */}
              <ellipse cx="250" cy="250" rx="200" ry="180" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" opacity="0.3" />
              
              {/* Concentric scale circles for Analytical (top left) - ranges: 60, 75, 90, 105, 120 */}
              <circle cx="150" cy="160" r="20" fill="none" stroke="#bfdbfe" strokeWidth="1" />
              <circle cx="150" cy="160" r="35" fill="none" stroke="#93c5fd" strokeWidth="1.5" />
              <circle cx="150" cy="160" r="50" fill="none" stroke="#2563eb" strokeWidth="4" />
              <circle cx="150" cy="160" r="65" fill="none" stroke="#93c5fd" strokeWidth="1.5" />
              <circle cx="150" cy="160" r="80" fill="none" stroke="#bfdbfe" strokeWidth="1" />
              
              {/* Concentric scale circles for Conceptual (top right) - ranges: 50, 65, 85, 95, 110 */}
              <circle cx="350" cy="160" r="20" fill="none" stroke="#fde68a" strokeWidth="1" />
              <circle cx="350" cy="160" r="35" fill="none" stroke="#fcd34d" strokeWidth="1.5" />
              <circle cx="350" cy="160" r="50" fill="none" stroke="#d97706" strokeWidth="4" />
              <circle cx="350" cy="160" r="65" fill="none" stroke="#fcd34d" strokeWidth="1.5" />
              <circle cx="350" cy="160" r="80" fill="none" stroke="#fde68a" strokeWidth="1" />
              
              {/* Concentric scale circles for Directive (bottom left) - ranges: 45, 60, 75, 90, 105 */}
              <circle cx="150" cy="330" r="20" fill="none" stroke="#fecaca" strokeWidth="1" />
              <circle cx="150" cy="330" r="35" fill="none" stroke="#f87171" strokeWidth="1.5" />
              <circle cx="150" cy="330" r="50" fill="none" stroke="#dc2626" strokeWidth="4" />
              <circle cx="150" cy="330" r="65" fill="none" stroke="#f87171" strokeWidth="1.5" />
              <circle cx="150" cy="330" r="80" fill="none" stroke="#fecaca" strokeWidth="1" />
              
              {/* Concentric scale circles for Behavioral (bottom right) - ranges: 25, 40, 55, 70, 85 */}
              <circle cx="350" cy="330" r="20" fill="none" stroke="#a7f3d0" strokeWidth="1" />
              <circle cx="350" cy="330" r="35" fill="none" stroke="#6ee7b7" strokeWidth="1.5" />
              <circle cx="350" cy="330" r="50" fill="none" stroke="#059669" strokeWidth="4" />
              <circle cx="350" cy="330" r="65" fill="none" stroke="#6ee7b7" strokeWidth="1.5" />
              <circle cx="350" cy="330" r="80" fill="none" stroke="#a7f3d0" strokeWidth="1" />
              
              {/* Axis lines */}
              <line x1="250" y1="80" x2="250" y2="420" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,5" opacity="0.6" />
              <line x1="70" y1="250" x2="430" y2="250" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,5" opacity="0.6" />
              
              {/* Axis labels */}
              <text x="250" y="70" fontSize="11" fontWeight="bold" fill="#64748b" textAnchor="middle">CEREBRAL</text>
              <text x="250" y="445" fontSize="11" fontWeight="bold" fill="#64748b" textAnchor="middle">LIMBIC</text>
              <text x="55" y="255" fontSize="11" fontWeight="bold" fill="#64748b" textAnchor="middle">LEFT BRAIN</text>
              <text x="445" y="255" fontSize="11" fontWeight="bold" fill="#64748b" textAnchor="middle">RIGHT BRAIN</text>
              
              {/* Secondary axis labels */}
              <text x="150" y="95" fontSize="9" fill="#64748b" textAnchor="middle">Idea Focus</text>
              <text x="350" y="95" fontSize="9" fill="#64748b" textAnchor="middle">Idea Focus</text>
              <text x="150" y="405" fontSize="9" fill="#64748b" textAnchor="middle">Task Focus</text>
              <text x="350" y="405" fontSize="9" fill="#64748b" textAnchor="middle">Task Focus</text>
              
              {/* Scale value labels - Analytical */}
              <text x="140" y="140" fontSize="8" fill="#2563eb" fontWeight="bold">60</text>
              <text x="125" y="125" fontSize="8" fill="#2563eb" fontWeight="bold">75</text>
              <text x="110" y="110" fontSize="8" fill="#1e40af" fontWeight="bold">90</text>
              <text x="95" y="95" fontSize="8" fill="#2563eb" fontWeight="bold">105</text>
              <text x="80" y="85" fontSize="8" fill="#2563eb" fontWeight="bold">120</text>
              
              {/* Scale value labels - Conceptual */}
              <text x="360" y="140" fontSize="8" fill="#d97706" fontWeight="bold">50</text>
              <text x="375" y="125" fontSize="8" fill="#d97706" fontWeight="bold">65</text>
              <text x="390" y="110" fontSize="8" fill="#b45309" fontWeight="bold">85</text>
              <text x="405" y="95" fontSize="8" fill="#d97706" fontWeight="bold">95</text>
              <text x="420" y="85" fontSize="8" fill="#d97706" fontWeight="bold">110</text>
              
              {/* Scale value labels - Directive */}
              <text x="140" y="350" fontSize="8" fill="#dc2626" fontWeight="bold">45</text>
              <text x="125" y="365" fontSize="8" fill="#dc2626" fontWeight="bold">60</text>
              <text x="110" y="380" fontSize="8" fill="#b91c1c" fontWeight="bold">73</text>
              <text x="95" y="395" fontSize="8" fill="#dc2626" fontWeight="bold">90</text>
              <text x="80" y="405" fontSize="8" fill="#dc2626" fontWeight="bold">105</text>
              
              {/* Scale value labels - Behavioral */}
              <text x="360" y="350" fontSize="8" fill="#059669" fontWeight="bold">25</text>
              <text x="375" y="365" fontSize="8" fill="#059669" fontWeight="bold">40</text>
              <text x="390" y="380" fontSize="8" fill="#047857" fontWeight="bold">55</text>
              <text x="405" y="395" fontSize="8" fill="#059669" fontWeight="bold">70</text>
              <text x="420" y="405" fontSize="8" fill="#059669" fontWeight="bold">85</text>
              
              {/* User score circles */}
              {/* ANALYTICAL */}
              <circle 
                cx={150} 
                cy={160} 
                r={Math.max((scores.analytical / 120) * 80, 15)} 
                fill="#2563eb" 
                opacity="0.8"
                stroke="#1e3a8a"
                strokeWidth="3"
              />
              <text x="150" y="155" fontSize="10" fontWeight="bold" fill="white" textAnchor="middle">Analytic</text>
              <text x="150" y="168" fontSize="13" fontWeight="bold" fill="white" textAnchor="middle">{scores.analytical}</text>
              
              {/* CONCEPTUAL */}
              <circle 
                cx={350} 
                cy={160} 
                r={Math.max((scores.conceptual / 110) * 80, 15)} 
                fill="#f59e0b" 
                opacity="0.8"
                stroke="#b45309"
                strokeWidth="3"
              />
              <text x="350" y="155" fontSize="10" fontWeight="bold" fill="white" textAnchor="middle">Conceptual</text>
              <text x="350" y="168" fontSize="13" fontWeight="bold" fill="white" textAnchor="middle">{scores.conceptual}</text>
              
              {/* DIRECTIVE */}
              <circle 
                cx={150} 
                cy={330} 
                r={Math.max((scores.directive / 105) * 80, 15)} 
                fill="#dc2626" 
                opacity="0.8"
                stroke="#991b1b"
                strokeWidth="3"
              />
              <text x="150" y="325" fontSize="10" fontWeight="bold" fill="white" textAnchor="middle">Directive</text>
              <text x="150" y="338" fontSize="13" fontWeight="bold" fill="white" textAnchor="middle">{scores.directive}</text>
              
              {/* BEHAVIORAL */}
              <circle 
                cx={350} 
                cy={330} 
                r={Math.max((scores.behavioral / 85) * 80, 15)} 
                fill="#059669" 
                opacity="0.8"
                stroke="#065f46"
                strokeWidth="3"
              />
              <text x="350" y="325" fontSize="10" fontWeight="bold" fill="white" textAnchor="middle">Behavioural</text>
              <text x="350" y="338" fontSize="13" fontWeight="bold" fill="white" textAnchor="middle">{scores.behavioral}</text>
              
              {/* Quadrant characteristic labels */}
              <text x="150" y="120" fontSize="9" fill="#1e3a8a" textAnchor="middle" fontWeight="bold">Autonomy</text>
              <text x="350" y="120" fontSize="9" fill="#b45309" textAnchor="middle" fontWeight="bold">Achievement</text>
              <text x="150" y="375" fontSize="9" fill="#991b1b" textAnchor="middle" fontWeight="bold">Power</text>
              <text x="350" y="375" fontSize="9" fill="#065f46" textAnchor="middle" fontWeight="bold">Affiliation</text>
              
              {/* Population Median label */}
              <text x="250" y="475" fontSize="11" fontWeight="bold" fill="#64748b" textAnchor="middle">Population Median</text>
            </svg>
            <div className="mt-4 text-xs text-gray-600 space-y-1">
              <p className="text-center"><strong>Left Brain:</strong> Task-focused, Logical | <strong>Right Brain:</strong> People-focused, Creative</p>
              <p className="text-center"><strong>Cerebral:</strong> Idea Focus | <strong>Limbic:</strong> Task Focus</p>
              <p className="text-center mt-2 text-blue-600 font-medium">
                Filled circles = Your scores | <strong>Bold rings = Population median</strong>
              </p>
            </div>
          </div>

          {/* Score Breakdown */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">Your Style Distribution</h2>
            <div className="space-y-6">
              {Object.entries(percentages).sort((a, b) => b[1] - a[1]).map(([style, percentage]) => {
                const styleInfo = styleDescriptions[style];
                const StyleIcon = styleInfo.icon;
                const colors = {
                  red: 'bg-red-600',
                  blue: 'bg-blue-600',
                  amber: 'bg-amber-500',
                  green: 'bg-green-600'
                };
                const textColors = {
                  red: 'text-red-600',
                  blue: 'text-blue-600',
                  amber: 'text-amber-600',
                  green: 'text-green-600'
                };
                const diff = scores[style] - populationMeans[style];
                const diffSymbol = diff > 0 ? '▲' : diff < 0 ? '▼' : '●';
                const diffColor = diff > 0 ? 'text-green-600' : diff < 0 ? 'text-orange-600' : 'text-gray-600';
                
                return (
                  <div key={style} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <StyleIcon className={`w-5 h-5 ${textColors[styleInfo.color]}`} />
                        <span className="font-semibold capitalize">{style}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-lg">{percentage.toFixed(1)}%</span>
                        <span className="text-sm text-gray-500 ml-2">({scores[style]} pts)</span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4 relative">
                      <div 
                        className={`${colors[styleInfo.color]} h-4 rounded-full transition-all duration-500 flex items-center justify-center text-xs text-white font-semibold`}
                        style={{ width: `${percentage}%` }}
                      >
                        {percentage > 15 && `${Math.round(percentage)}%`}
                      </div>
                      {/* Population mean marker */}
                      <div 
                        className="absolute top-0 h-4 w-1 bg-black opacity-60"
                        style={{ left: `${(populationMeans[style] / 300) * 100}%` }}
                        title={`Population mean: ${populationMeans[style]}`}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500">
                        Population mean: {populationMeans[style]} pts
                      </span>
                      <span className={`font-semibold ${diffColor}`}>
                        {diffSymbol} {Math.abs(diff)} pts vs. mean
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-sm text-gray-800 mb-2">Understanding Your Scores:</h3>
              <p className="text-xs text-gray-700">
                The black line on each bar shows the population mean from tested samples. 
                <span className="text-green-600 font-semibold"> ▲ Above mean</span> indicates stronger preference than average, 
                <span className="text-orange-600 font-semibold"> ▼ below mean</span> indicates weaker preference than average.
              </p>
            </div>
          </div>
        </div>

        {/* Dominant Style Description */}
        <div className={`bg-${dominantStyle.color}-50 p-8 rounded-lg shadow-lg border-2 border-${dominantStyle.color}-200`}>
          <div className="flex items-center gap-3 mb-4">
            <Icon className={`w-10 h-10 text-${dominantStyle.color}-600`} />
            <h2 className="text-3xl font-bold text-gray-800">{dominantStyle.title}</h2>
          </div>
          <p className="text-lg text-gray-700 mb-6">{dominantStyle.description}</p>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-lg mb-3 text-gray-800">Your Strengths:</h3>
              <ul className="space-y-2">
                {dominantStyle.strengths.map((strength, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span className="text-gray-700">{strength}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-3 text-gray-800">Development Areas:</h3>
              <ul className="space-y-2">
                {dominantStyle.considerations.map((consideration, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">→</span>
                    <span className="text-gray-700">{consideration}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={resetAssessment}
            className="bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
          >
            Take Assessment Again
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-50 to-pink-100 p-6">
      <div className="container mx-auto py-8">
        {stage === 'intro' && renderIntro()}
        {stage === 'questions' && renderQuestions()}
        {stage === 'results' && renderResults()}
      </div>
    </div>
  );
};

export default DecisionMakingAssessment;