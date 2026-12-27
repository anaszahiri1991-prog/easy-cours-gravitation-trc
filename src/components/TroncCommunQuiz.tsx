import React, { useState } from 'react';
import { TRC_QUIZ_QUESTIONS } from '../constants/quizData';
import { QuizQuestion } from '../types/physics';
import confetti from 'canvas-confetti';
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  ChevronRight,
  BookOpen,
  ArrowRight,
} from 'lucide-react';

export const TroncCommunQuiz: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [userScore, setUserScore] = useState<number>(0);
  const [showSummary, setShowSummary] = useState<boolean>(false);
  const [answersHistory, setAnswersHistory] = useState<{ [qId: number]: string }>({});

  const question: QuizQuestion = TRC_QUIZ_QUESTIONS[currentIdx];

  const handleSelectOption = (optId: string) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(optId);
  };

  const handleSubmitAnswer = () => {
    if (!selectedOption || isAnswerSubmitted) return;
    setIsAnswerSubmitted(true);
    const chosen = question.options.find((o) => o.id === selectedOption);
    const isCorrect = chosen?.isCorrect ?? false;

    if (isCorrect) {
      setUserScore((s) => s + 1);
    }
    setAnswersHistory((prev) => ({ ...prev, [question.id]: selectedOption }));
  };

  const handleNextQuestion = () => {
    if (currentIdx < TRC_QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    } else {
      setShowSummary(true);
      if (userScore >= TRC_QUIZ_QUESTIONS.length * 0.7) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      }
    }
  };

  const handleResetQuiz = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setUserScore(0);
    setShowSummary(false);
    setAnswersHistory({});
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div>
          <h2 className="text-lg md:text-xl font-bold text-slate-900 flex items-center gap-2">
            <Award className="w-5 h-5 text-blue-600" />
            Évaluation & Entraînement : Contrôle Tronc Commun (TRC)
          </h2>
          <p className="text-xs md:text-sm text-slate-600">
            Questions types d’interrogations écrites et de devoirs surveillés sur la gravitation universelle et le poids.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-xl self-start sm:self-auto">
          <span>Score actuel :</span>
          <span className="font-mono text-blue-700 font-bold text-sm">
            {userScore} / {TRC_QUIZ_QUESTIONS.length}
          </span>
        </div>
      </div>

      {!showSummary ? (
        <div className="space-y-5">
          {/* Progress bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-slate-500 font-medium">
              <span>Question {currentIdx + 1} sur {TRC_QUIZ_QUESTIONS.length}</span>
              <span className="capitalize text-blue-700 font-semibold">
                Catégorie : {question.category}
              </span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div
                className="bg-blue-600 h-full transition-all duration-300"
                style={{
                  width: `${((currentIdx + 1) / TRC_QUIZ_QUESTIONS.length) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Question Card */}
          <div className="p-4 md:p-5 rounded-2xl bg-slate-50/60 border border-slate-200 space-y-3">
            <h3 className="text-base md:text-lg font-bold text-slate-900 leading-snug">
              {question.question}
            </h3>

            {question.context && (
              <div className="text-xs text-slate-600 italic bg-white p-2.5 rounded-lg border border-slate-200">
                {question.context}
              </div>
            )}

            {question.formula && (
              <div className="p-2.5 bg-blue-50/70 border border-blue-200 rounded-lg text-center font-mono text-xs md:text-sm text-blue-900 font-semibold">
                {question.formula}
              </div>
            )}
          </div>

          {/* Options */}
          <div className="space-y-2.5">
            {question.options.map((opt) => {
              const isSelected = selectedOption === opt.id;
              let btnClass = 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50';

              if (isAnswerSubmitted) {
                if (opt.isCorrect) {
                  btnClass = 'border-emerald-500 bg-emerald-50/80 text-emerald-950 font-semibold ring-1 ring-emerald-500';
                } else if (isSelected && !opt.isCorrect) {
                  btnClass = 'border-red-400 bg-red-50 text-red-950 font-semibold';
                } else {
                  btnClass = 'border-slate-200 bg-slate-50/50 text-slate-400 opacity-60';
                }
              } else if (isSelected) {
                btnClass = 'border-blue-600 bg-blue-50 text-blue-900 font-semibold ring-1 ring-blue-600';
              }

              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(opt.id)}
                  disabled={isAnswerSubmitted}
                  className={`w-full p-3.5 rounded-xl border text-left transition-all text-xs md:text-sm flex items-start gap-3 ${btnClass}`}
                >
                  <span
                    className={`w-6 h-6 rounded-lg font-bold text-xs shrink-0 flex items-center justify-center border ${
                      isSelected
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-300 bg-slate-100 text-slate-700'
                    }`}
                  >
                    {opt.id}
                  </span>
                  <div className="flex-1 leading-relaxed">{opt.text}</div>
                  {isAnswerSubmitted && opt.isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  )}
                  {isAnswerSubmitted && isSelected && !opt.isCorrect && (
                    <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation Box after submission */}
          {isAnswerSubmitted && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs md:text-sm space-y-2">
              <div className="font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-600" />
                Correction détaillée & Justification TRC :
              </div>
              <div className="text-slate-700 whitespace-pre-line leading-relaxed font-sans">
                {question.detailedSolution}
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex items-center justify-between pt-2">
            {!isAnswerSubmitted ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={!selectedOption}
                className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-semibold text-xs md:text-sm hover:bg-blue-700 disabled:opacity-40 disabled:pointer-events-none shadow-sm transition-all"
              >
                Valider ma réponse
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-semibold text-xs md:text-sm hover:bg-blue-700 shadow-sm transition-all flex items-center gap-1.5"
              >
                {currentIdx < TRC_QUIZ_QUESTIONS.length - 1 ? (
                  <>
                    Question suivante <ChevronRight className="w-4 h-4" />
                  </>
                ) : (
                  'Voir le bilan final'
                )}
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Summary view */
        <div className="text-center py-6 space-y-4">
          <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mx-auto text-2xl font-bold">
            {userScore >= 4 ? '🎉' : '📚'}
          </div>
          <h3 className="text-xl font-bold text-slate-900">
            {userScore === TRC_QUIZ_QUESTIONS.length
              ? 'Félicitations ! Maîtrise parfaite du cours TRC'
              : userScore >= 4
              ? 'Très bon travail ! Les concepts clés sont acquis'
              : 'Bonne révision ! Prenez le temps de revoir les fiches'}
          </h3>
          <p className="text-slate-600 text-sm max-w-md mx-auto">
            Vous avez obtenu <strong className="text-blue-700 font-mono text-base">{userScore}</strong> sur{' '}
            <strong className="text-slate-900 font-mono text-base">{TRC_QUIZ_QUESTIONS.length}</strong> bonnes réponses.
          </p>

          <div className="pt-4 flex items-center justify-center gap-3">
            <button
              onClick={handleResetQuiz}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white font-semibold text-xs md:text-sm hover:bg-blue-700 shadow-sm transition-all"
            >
              <RotateCcw className="w-4 h-4" /> Recommencer le test
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
