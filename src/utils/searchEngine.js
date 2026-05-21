import { ragDatabase } from './ragDatabase';
import { vectorSearch } from './vectorEngine';

// Токенизация текста: приведение к нижнему регистру, удаление пунктуации и разделение на слова
const tokenize = (text) => {
    return text.toLowerCase()
        .replace(/[^\w\sа-яёәіңғүұқөһА-ЯЁӘІҢҒҮҰҚӨҺ]/gi, '')
        .split(/\s+/)
        .filter(word => word.length > 2); // Игнорим предлоги и короткие слова
};

// Этап 3: Поиск по ключевым словам по фрагментам (чанкам)
export const keywordSearch = async (query, limit = 5) => {
    const queryTokens = tokenize(query);
    if (queryTokens.length === 0) return [];

    const db = await ragDatabase.openDB();
    const chunks = await new Promise((resolve, reject) => {
        const tx = db.transaction('chunks', 'readonly');
        const store = tx.objectStore('chunks');
        const request = store.getAll();
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });

    // Подсчет "очков" для каждого фрагмента на основе частоты совпадения слов
    const scoredChunks = chunks.map(chunk => {
        const chunkTokens = tokenize(chunk.text);
        let score = 0;

        queryTokens.forEach(qToken => {
            // Подсчитываем сколько раз текущее слово из запроса встречается в чанке (частичное или точное)
            const matches = chunkTokens.filter(cToken => cToken.includes(qToken) || qToken.includes(cToken));
            score += (matches.length * 1.5); // Усиливаем вес ключевых совпадений
        });

        // Небольшой бонус коротким чанкам с высокой плотностью, но здесь просто score
        return { ...chunk, score };
    });

    // Оставляем только те, где есть совпадения, сортируем по убыванию и обрезаем по лимиту
    return scoredChunks
        .filter(c => c.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);
};

// Этап 5: Гибридный поиск (Объединение по алгоритму Reciprocal Rank Fusion)
export const hybridSearch = async (query, limit = 5) => {
    // 1. Получаем результаты обоих поисков параллельно (с запасом)
    const [keywordResults, vectorResults] = await Promise.all([
        keywordSearch(query, 15),
        vectorSearch(query, 15)
    ]);

    // 2. Объединяем результаты с помощью Reciprocal Rank Fusion (RRF)
    const k = 60; // Стандартная константа сглаживания для RRF
    const rrfScores = {};
    const chunkMap = {};

    // Оценка результатов ключевых слов
    keywordResults.forEach((chunk, index) => {
        const rank = index + 1;
        rrfScores[chunk.id] = (rrfScores[chunk.id] || 0) + (1 / (k + rank));
        chunkMap[chunk.id] = chunk;
    });

    // Оценка результатов векторного поиска
    vectorResults.forEach((chunk, index) => {
        const rank = index + 1;
        rrfScores[chunk.id] = (rrfScores[chunk.id] || 0) + (1 / (k + rank));
        chunkMap[chunk.id] = chunk;
    });

    // 3. Формируем финальный список, заменяя оригинальный score на гибридный RRF score
    const combined = Object.keys(rrfScores).map(id => ({
        ...chunkMap[id],
        score: rrfScores[id]
    }));

    // 4. Сортируем по RRF score и возвращаем топ
    combined.sort((a, b) => b.score - a.score);
    return combined.slice(0, limit);
};
