import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Award,
  BookOpen,
  AlertTriangle,
  Lightbulb,
  Calculator,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  HelpCircle,
  RotateCcw,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { COURSE_LEVELS } from '../data/curriculum';

interface AcademyViewProps {
  initialLevelId?: string;
  completedLessons: string[];
  quizScores: Record<string, number>;
  onToggleComplete: (lessonId: string) => void;
  onSaveQuizScore: (levelId: string, scorePct: number) => void;
}

export const AcademyView: React.FC<AcademyViewProps> = ({
  initialLevelId,
  completedLessons,
  quizScores,
  onToggleComplete,
  onSaveQuizScore,
}) => {
  const defaultLevel = COURSE_LEVELS.find((l) => l.id === initialLevelId) || COURSE_LEVELS[0];
  const [selectedLevelId, setSelectedLevelId] = useState<string>(defaultLevel.id);
  const [selectedLessonId, setSelectedLessonId] = useState<string>(defaultLevel.lessons[0].id);
  const [mode, setMode] = useState<'lesson' | 'quiz'>('lesson');
  const [mobileTocOpen, setMobileTocOpen] = useState<boolean>(false);

  // Quiz state
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const currentLevel = COURSE_LEVELS.find((l) => l.id === selectedLevelId) || COURSE_LEVELS[0];
  const currentLesson =
    currentLevel.lessons.find((l) => l.id === selectedLessonId) || currentLevel.lessons[0];

  const selectLevel = (lvlId: string) => {
    const lvl = COURSE_LEVELS.find((l) => l.id === lvlId)!;
    setSelectedLevelId(lvl.id);
    setSelectedLessonId(lvl.lessons[0].id);
    setMode('lesson');
    setAnswers({});
    setQuizSubmitted(false);
  };

  const selectLesson = (lvlId: string, lessonId: string) => {
    setSelectedLevelId(lvlId);
    setSelectedLessonId(lessonId);
    setMode('lesson');
    setMobileTocOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openQuiz = (lvlId: string) => {
    setSelectedLevelId(lvlId);
    setMode('quiz');
    setAnswers({});
    setQuizSubmitted(false);
    setMobileTocOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Flat list of all lessons for Prev/Next
  const flatLessons = COURSE_LEVELS.flatMap((lvl) =>
    lvl.lessons.map((les) => ({ levelId: lvl.id, lessonId: les.id }))
  );
  const currentFlatIdx = flatLessons.findIndex((x) => x.lessonId === currentLesson.id);

  const handleSubmitQuiz = () => {
    const total = currentLevel.quiz.length;
    const correct = currentLevel.quiz.filter((q) => answers[q.id] === q.correctIndex).length;
    const pct = Math.round((correct / total) * 100);
    setQuizSubmitted(true);
    onSaveQuizScore(currentLevel.id, pct);
  };

  const isCompleted = completedLessons.includes(currentLesson.id);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 lg:gap-6">
      {/* Mobile Collapsible Curriculum Switcher */}
      <div className="xl:hidden">
        <button
          onClick={() => setMobileTocOpen((v) => !v)}
          className="w-full p-3.5 rounded-2xl bg-[#0d1321] border border-emerald-500/30 flex items-center justify-between text-left"
        >
          <div className="min-w-0 pr-2">
            <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
              {currentLevel.badge} • Mục lục khóa học
            </div>
            <div className="text-xs font-bold text-white truncate mt-0.5">
              {mode === 'quiz' ? `Quiz Level ${currentLevel.levelNumber}` : currentLesson.title}
            </div>
          </div>
          <span className="shrink-0 flex items-center gap-1 text-xs font-semibold text-emerald-300 bg-emerald-500/10 px-2.5 py-1.5 rounded-xl">
            {mobileTocOpen ? (
              <>Đóng <ChevronUp className="w-4 h-4" /></>
            ) : (
              <>Chọn bài <ChevronDown className="w-4 h-4" /></>
            )}
          </span>
        </button>
      </div>

      {/* Left Curriculum Navigator */}
      <div className={`xl:col-span-4 space-y-3 ${mobileTocOpen ? 'block' : 'hidden xl:block'}`}>
        <div className="p-4 rounded-2xl bg-[#0d1321] border border-slate-800">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-emerald-400" />
            Giáo Trình Toàn Tập (6 Cấp Độ)
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Từ F0 chưa biết cổ phiếu là gì đến xây dựng hệ thống giao dịch chuyên nghiệp.
          </p>
        </div>

        <div className="space-y-2.5 max-h-[calc(100vh-190px)] overflow-y-auto pr-1">
          {COURSE_LEVELS.map((lvl) => {
            const isActiveLvl = lvl.id === currentLevel.id;
            const doneCount = lvl.lessons.filter((l) => completedLessons.includes(l.id)).length;
            const qScore = quizScores[lvl.id];

            return (
              <div
                key={lvl.id}
                className={`rounded-2xl border transition ${
                  isActiveLvl
                    ? 'bg-[#11192c] border-emerald-500/40'
                    : 'bg-[#0d1321] border-slate-800/80'
                }`}
              >
                <button
                  onClick={() => selectLevel(lvl.id)}
                  className="w-full p-3.5 text-left flex items-start justify-between gap-2"
                >
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                      {lvl.badge}
                    </div>
                    <div className="text-sm font-bold text-white mt-0.5">{lvl.title}</div>
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 shrink-0">
                    {doneCount}/{lvl.lessons.length}
                  </span>
                </button>

                {isActiveLvl && (
                  <div className="px-3 pb-3 space-y-1">
                    {lvl.lessons.map((les, i) => {
                      const done = completedLessons.includes(les.id);
                      const active = mode === 'lesson' && currentLesson.id === les.id;
                      return (
                        <button
                          key={les.id}
                          onClick={() => selectLesson(lvl.id, les.id)}
                          className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs transition ${
                            active
                              ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/30 font-semibold'
                              : 'text-slate-300 hover:bg-slate-800/70'
                          }`}
                        >
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 ${
                              done ? 'text-emerald-400' : 'text-slate-600'
                            }`}
                          />
                          <span className="line-clamp-2 flex-1">
                            {lvl.levelNumber}.{i + 1} {les.title}
                          </span>
                        </button>
                      );
                    })}

                    <button
                      onClick={() => openQuiz(lvl.id)}
                      className={`w-full flex items-center justify-between px-3 py-2 mt-1 rounded-xl text-xs font-semibold transition ${
                        mode === 'quiz'
                          ? 'bg-amber-500/20 text-amber-200 border border-amber-500/40'
                          : 'bg-slate-900/90 text-amber-300 hover:bg-slate-800 border border-slate-800'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <HelpCircle className="w-4 h-4" />
                        Kiểm tra Level {lvl.levelNumber} ({lvl.quiz.length} câu)
                      </span>
                      {qScore !== undefined && (
                        <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                          {qScore}%
                        </span>
                      )}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Reader / Quiz Area */}
      <div className="xl:col-span-8">
        {mode === 'lesson' ? (
          <article className="rounded-2xl bg-[#0d1321] border border-slate-800 p-4 sm:p-6 lg:p-8 space-y-6">
            {/* Header */}
            <div className="border-b border-slate-800 pb-5">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  {currentLevel.badge}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {currentLesson.durationMin} phút đọc
                </span>
                <span className="text-xs text-amber-400 flex items-center gap-1 font-mono">
                  <Award className="w-3.5 h-3.5" /> +{currentLesson.xp} XP
                </span>
              </div>
              <h1 className="text-xl lg:text-2xl font-extrabold text-white leading-snug">
                {currentLesson.title}
              </h1>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">{currentLesson.summary}</p>
            </div>

            {/* Key Takeaways */}
            <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Ý Chính Cốt Lõi Phải Nhớ
              </div>
              <ul className="space-y-1.5">
                {currentLesson.keyTakeaways.map((item, idx) => (
                  <li key={idx} className="text-xs lg:text-sm text-slate-200 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sections */}
            <div className="space-y-6">
              {currentLesson.sections.map((sec, sIdx) => (
                <section key={sIdx} className="space-y-3">
                  <h2 className="text-lg font-bold text-white">{sec.heading}</h2>
                  <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">{sec.body}</p>

                  {sec.bullets && (
                    <ul className="space-y-2 pl-1">
                      {sec.bullets.map((b, bIdx) => (
                        <li
                          key={bIdx}
                          className="text-sm text-slate-200 leading-relaxed flex items-start gap-2.5 bg-slate-900/50 p-3 rounded-xl border border-slate-800/70"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-2" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.table && (
                    <div className="overflow-x-auto rounded-xl border border-slate-800">
                      <table className="w-full text-left text-xs lg:text-sm">
                        <thead className="bg-slate-900 text-slate-300">
                          <tr>
                            {sec.table.headers.map((h, hIdx) => (
                              <th key={hIdx} className="px-3.5 py-2.5 font-bold border-b border-slate-800">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/70">
                          {sec.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-slate-900/40">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-3.5 py-2.5 align-top ${
                                    cIdx === 0 ? 'font-semibold text-white' : 'text-slate-300'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {sec.callout && (
                    <div
                      className={`p-4 rounded-xl border ${
                        sec.callout.type === 'warning'
                          ? 'bg-rose-500/10 border-rose-500/30 text-rose-100'
                          : sec.callout.type === 'formula'
                          ? 'bg-sky-500/10 border-sky-500/30 text-sky-100'
                          : sec.callout.type === 'example'
                          ? 'bg-amber-500/10 border-amber-500/30 text-amber-100'
                          : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-100'
                      }`}
                    >
                      <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider mb-1.5">
                        {sec.callout.type === 'warning' && <AlertTriangle className="w-4 h-4 text-rose-400" />}
                        {sec.callout.type === 'formula' && <Calculator className="w-4 h-4 text-sky-400" />}
                        {(sec.callout.type === 'mentor' || sec.callout.type === 'example') && (
                          <Lightbulb className="w-4 h-4 text-amber-400" />
                        )}
                        <span>{sec.callout.title}</span>
                      </div>
                      <p className="text-sm leading-relaxed whitespace-pre-line font-medium opacity-95">
                        {sec.callout.content}
                      </p>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Footer Actions */}
            <div className="pt-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => onToggleComplete(currentLesson.id)}
                className={`px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition ${
                  isCompleted
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {isCompleted ? 'Đã hoàn thành bài này' : `Đánh dấu hoàn thành (+${currentLesson.xp} XP)`}
              </button>

              <div className="flex items-center gap-2">
                {currentFlatIdx > 0 && (
                  <button
                    onClick={() => {
                      const prev = flatLessons[currentFlatIdx - 1];
                      selectLesson(prev.levelId, prev.lessonId);
                    }}
                    className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1"
                  >
                    <ChevronLeft className="w-4 h-4" /> Bài trước
                  </button>
                )}

                <button
                  onClick={() => openQuiz(currentLevel.id)}
                  className="px-3 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-xs font-bold"
                >
                  Làm Quiz Level {currentLevel.levelNumber}
                </button>

                {currentFlatIdx < flatLessons.length - 1 && (
                  <button
                    onClick={() => {
                      const next = flatLessons[currentFlatIdx + 1];
                      selectLesson(next.levelId, next.lessonId);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold flex items-center gap-1"
                  >
                    Bài tiếp theo <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </article>
        ) : (
          /* Quiz Mode */
          <div className="rounded-2xl bg-[#0d1321] border border-slate-800 p-6 lg:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <div className="text-xs font-bold text-amber-400 uppercase">{currentLevel.badge}</div>
                <h2 className="text-xl font-extrabold text-white mt-1">
                  Bài Kiểm Tra Thực Chiến — Level {currentLevel.levelNumber}
                </h2>
              </div>
              {quizSubmitted && (
                <button
                  onClick={() => {
                    setAnswers({});
                    setQuizSubmitted(false);
                  }}
                  className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Làm lại
                </button>
              )}
            </div>

            <div className="space-y-5">
              {currentLevel.quiz.map((q, qIdx) => {
                const chosen = answers[q.id];
                return (
                  <div key={q.id} className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-3">
                    <div className="font-semibold text-sm text-white">
                      Câu {qIdx + 1}: {q.question}
                    </div>
                    <div className="space-y-2">
                      {q.options.map((opt, oIdx) => {
                        const isSelected = chosen === oIdx;
                        const isCorrect = oIdx === q.correctIndex;
                        let style = 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-600';
                        if (quizSubmitted) {
                          if (isCorrect) style = 'bg-emerald-500/20 border-emerald-500 text-emerald-200 font-semibold';
                          else if (isSelected && !isCorrect) style = 'bg-rose-500/20 border-rose-500 text-rose-200';
                        } else if (isSelected) {
                          style = 'bg-sky-500/20 border-sky-400 text-white font-semibold';
                        }

                        return (
                          <button
                            key={oIdx}
                            disabled={quizSubmitted}
                            onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                            className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs lg:text-sm transition ${style}`}
                          >
                            {String.fromCharCode(65 + oIdx)}. {opt}
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300">
                        <strong className="text-emerald-400">Giải thích của Mentor: </strong>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!quizSubmitted ? (
              <button
                onClick={handleSubmitQuiz}
                disabled={Object.keys(answers).length < currentLevel.quiz.length}
                className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-bold text-sm transition"
              >
                Nộp bài & Chấm điểm ({Object.keys(answers).length}/{currentLevel.quiz.length} câu đã chọn)
              </button>
            ) : (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-white">
                    Kết quả Level {currentLevel.levelNumber}: {quizScores[currentLevel.id] ?? 0}%
                  </div>
                  <div className="text-xs text-slate-300">
                    {(quizScores[currentLevel.id] ?? 0) >= 70
                      ? 'Xuất sắc! Bạn đã nắm vững kiến thức nền tảng của cấp độ này.'
                      : 'Hãy đọc lại lời giải thích của Mentor và làm lại để đạt ≥ 70% nhé!'}
                  </div>
                </div>
                <button
                  onClick={() => setMode('lesson')}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold"
                >
                  Quay lại bài học
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
