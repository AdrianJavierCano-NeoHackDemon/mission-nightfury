import { generateNumbersQuestion, generateNumbersRound } from './numbersGen.js';
import { generateOperationsQuestion, generateOperationsRound } from './operationsGen.js';
import { generateGeometryQuestion, generateGeometryRound } from './geometryGen.js';
import { generateMeasureQuestion, generateMeasureRound } from './measureGen.js';
import { generateStatsQuestion, generateStatsRound } from './statsGen.js';
import { generateGrade1Round, generateGrade1Exam } from './grade1Gen.js';
import { generateGrade2Round, generateGrade2Exam } from './grade2Gen.js';

export const ROUND_GENERATORS = {
  numbers: generateNumbersRound,
  operations: generateOperationsRound,
  geometry: generateGeometryRound,
  measure: generateMeasureRound,
  stats: generateStatsRound,
};

export const SINGLE_GENERATORS = {
  numbers: generateNumbersQuestion,
  operations: generateOperationsQuestion,
  geometry: generateGeometryQuestion,
  measure: generateMeasureQuestion,
  stats: generateStatsQuestion,
};

export function generateRoundForIsland(islandId, level = 1, count = 10, lang = 'es') {
  if (islandId?.startsWith('g1_')) {
    return generateGrade1Round(islandId, level, count, lang);
  }
  if (islandId?.startsWith('g2_')) {
    return generateGrade2Round(islandId, level, count, lang);
  }
  const fn = ROUND_GENERATORS[islandId];
  return fn ? fn(level, count) : [];
}

export function generateExamQuestions(mode = 'short', gradeId = 'grade4', lang = 'es') {
  if (gradeId === 'grade1') {
    return generateGrade1Exam(mode, lang);
  }
  if (gradeId === 'grade2') {
    return generateGrade2Exam(mode, lang);
  }

  const perAxis = mode === 'full' ? 4 : 2;
  const axes = ['numbers', 'operations', 'geometry', 'measure', 'stats'];
  const all = [];

  for (const axis of axes) {
    const levels = perAxis === 2 ? [2, 3] : [1, 2, 2, 3];
    for (let i = 0; i < perAxis; i++) {
      const q = SINGLE_GENERATORS[axis](levels[i]);
      all.push({ ...q, allowScratchpad: true });
    }
  }

  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all;
}

export function normalizeAnswer(raw, acceptFormats = 'text') {
  const trimmed = String(raw ?? '').trim();
  if (acceptFormats === 'number') {
    return trimmed.replace(/\./g, '').replace(/\s+/g, '');
  }
  return trimmed.toLowerCase();
}

export function checkQuestionAnswer(question, userValue) {
  if (question.type === 'sequence-input') {
    const expected = question.sequence.answers;
    if (!Array.isArray(userValue) || userValue.length !== expected.length) return false;
    return expected.every(
      (ans, idx) => normalizeAnswer(userValue[idx], 'number') === normalizeAnswer(ans, 'number')
    );
  }
  if (question.type === 'decompose-pos') {
    const expected = question.positionalAnswers;
    if (!Array.isArray(userValue) || userValue.length !== expected.length) return false;
    return expected.every(
      (ans, idx) => normalizeAnswer(userValue[idx], 'number') === normalizeAnswer(ans, 'number')
    );
  }
  if (question.type === 'word-problem') {
    if (!userValue || typeof userValue !== 'object') return false;
    const opOk =
      normalizeAnswer(userValue.operation, 'text') ===
      normalizeAnswer(question.problem.operationAnswer, 'text');
    const resOk =
      normalizeAnswer(userValue.result, 'number') === normalizeAnswer(question.answer, 'number');
    return opOk && resOk;
  }
  return (
    normalizeAnswer(userValue, question.acceptFormats || 'text') ===
    normalizeAnswer(question.answer, question.acceptFormats || 'text')
  );
}
