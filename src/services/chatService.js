import {
  KNOWLEDGE_BASE,
  HIGH_RISK_KEYWORDS,
  UNSUPPORTED_MESSAGE,
  HIGH_RISK_MESSAGE,
  AI_DISCLAIMER,
} from '../data/knowledgeBase';
import { getItem, setItem } from './storageService';
import { STORAGE_KEYS } from '../data/crops';
import { getSelectedCropId } from './cropService';

function getChatHistory() {
  return getItem(STORAGE_KEYS.CHAT_HISTORY, []);
}

function getChatStats() {
  return getItem(STORAGE_KEYS.CHAT_STATS, {
    totalQuestions: 0,
    helpfulCount: 0,
    notHelpfulCount: 0,
    confidenceSum: 0,
    answeredCount: 0,
  });
}

function saveChatHistory(history) {
  setItem(STORAGE_KEYS.CHAT_HISTORY, history);
}

function saveChatStats(stats) {
  setItem(STORAGE_KEYS.CHAT_STATS, stats);
}

function normalizeText(text) {
  return text.toLowerCase().replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

function isHighRisk(question) {
  const normalized = normalizeText(question);
  return HIGH_RISK_KEYWORDS.some((kw) => normalized.includes(kw));
}

function scoreEntry(entry, normalizedQuestion, cropId) {
  let score = 0;

  entry.keywords.forEach((kw) => {
    if (normalizedQuestion.includes(kw)) score += 3;
  });

  entry.topics.forEach((topic) => {
    const topicWords = topic.split(' ');
    topicWords.forEach((word) => {
      if (normalizedQuestion.includes(word)) score += 1;
    });
  });

  if (cropId && entry.crops.includes(cropId)) {
    score += 5;
  } else if (entry.crops.includes('all')) {
    score += 1;
  }

  return score;
}

function findBestMatch(question, cropId) {
  const normalized = normalizeText(question);
  let best = null;
  let bestScore = 0;

  KNOWLEDGE_BASE.forEach((entry) => {
    const score = scoreEntry(entry, normalized, cropId);
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  });

  if (bestScore < 2) return null;
  return { entry: best, score: bestScore };
}

function simulateDelay() {
  const ms = 800 + Math.random() * 1200;
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function getAllChatHistory() {
  return getChatHistory();
}

export function getChatStatistics() {
  const stats = getChatStats();
  const avgConfidence =
    stats.answeredCount > 0
      ? Math.round((stats.confidenceSum / stats.answeredCount) * 100)
      : 0;
  return { ...stats, avgConfidence };
}

export async function askQuestion(question) {
  await simulateDelay();

  const cropId = getSelectedCropId();
  const userMessage = {
    id: crypto.randomUUID(),
    role: 'user',
    content: question,
    timestamp: new Date().toISOString(),
  };

  let assistantMessage;

  if (isHighRisk(question)) {
    assistantMessage = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: HIGH_RISK_MESSAGE,
      source: 'AgriGuide Safety Advisory System',
      confidence: 0.95,
      riskLevel: 'high',
      supported: false,
      disclaimer: AI_DISCLAIMER,
      timestamp: new Date().toISOString(),
    };
  } else {
    const match = findBestMatch(question, cropId);

    if (match) {
      let answer = match.entry.answer;
      if (cropId && match.entry.crops.includes(cropId)) {
        const cropName = cropId.charAt(0).toUpperCase() + cropId.slice(1);
        answer = `For your selected crop (${cropName}): ${answer}`;
      }

      assistantMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: answer,
        source: match.entry.source,
        confidence: match.entry.confidence,
        riskLevel: match.entry.riskLevel,
        supported: true,
        disclaimer: AI_DISCLAIMER,
        timestamp: new Date().toISOString(),
      };
    } else {
      assistantMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: UNSUPPORTED_MESSAGE,
        source: 'AgriGuide Knowledge Base',
        confidence: 0.3,
        riskLevel: 'low',
        supported: false,
        disclaimer: AI_DISCLAIMER,
        timestamp: new Date().toISOString(),
      };
    }
  }

  const history = getChatHistory();
  history.push(userMessage, assistantMessage);
  saveChatHistory(history);

  const stats = getChatStats();
  stats.totalQuestions += 1;
  if (assistantMessage.supported) {
    stats.confidenceSum += assistantMessage.confidence;
    stats.answeredCount += 1;
  }
  saveChatStats(stats);

  return { userMessage, assistantMessage };
}

export function rateMessage(messageId, rating) {
  const history = getChatHistory();
  const msg = history.find((m) => m.id === messageId);
  if (!msg || msg.role !== 'assistant') return false;

  if (msg.rating) return false;

  msg.rating = rating;
  saveChatHistory(history);

  const stats = getChatStats();
  if (rating === 'helpful') stats.helpfulCount += 1;
  if (rating === 'not-helpful') stats.notHelpfulCount += 1;
  saveChatStats(stats);

  return true;
}

export function clearChatHistory() {
  saveChatHistory([]);
}
