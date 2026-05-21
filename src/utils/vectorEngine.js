import { ragDatabase } from './ragDatabase';
import { storage } from './storage';

export const loadModel = async () => {
    // Больше ничего не загружаем локально, используем API
    return true;
};

// Генерация эмбеддинга через Google Gemini API
export const generateEmbedding = async (text) => {
    const apiKey = storage.getApiKey();
    if (!apiKey) throw new Error("API ключ Gemini не установлен");

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/text-embedding-004:embedContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: "models/text-embedding-004",
                content: { parts: [{ text: text }] }
            })
        });
        
        const data = await response.json();
        if (data.error) throw new Error(data.error.message);
        return data.embedding.values;
    } catch (e) {
        console.error("Ошибка при генерации вектора:", e.message);
        throw e;
    }
};

// Функция расчета сходства
export const cosineSimilarity = (vecA, vecB) => {
    let dotProduct = 0;
    let normA = 0;
    let normB = 0;
    for (let i = 0; i < vecA.length; i++) {
        dotProduct += vecA[i] * vecB[i];
        normA += vecA[i] * vecA[i];
        normB += vecB[i] * vecB[i];
    }
    if (normA === 0 || normB === 0) return 0;
    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB)); 
};

// Поиск по смыслу (векторный) через IndexedDB
export const vectorSearch = async (query, limit = 5) => {
    try {
        const queryVector = await generateEmbedding(query);
        
        const db = await ragDatabase.openDB();
        const chunks = await new Promise((resolve, reject) => {
            const tx = db.transaction('chunks', 'readonly');
            const store = tx.objectStore('chunks');
            const request = store.getAll();
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });

        const scoredChunks = chunks.map(chunk => {
            if (!chunk.vector) return { ...chunk, score: 0 };
            const score = cosineSimilarity(queryVector, chunk.vector);
            return { ...chunk, score };
        });

        return scoredChunks
            .filter(c => c.score > 0.2) // порог релевантности
            .sort((a, b) => b.score - a.score)
            .slice(0, limit);
    } catch (e) {
        console.error("Ошибка векторного поиска:", e);
        return []; // при ошибке API вернем пустой массив, чтобы не ронять гибридный поиск
    }
};
