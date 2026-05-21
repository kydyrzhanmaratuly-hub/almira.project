const pdfjsLib = window.pdfjsLib;
if (pdfjsLib) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`;
}
const mammoth = window.mammoth;

export const parseDocument = async (file) => {
    const extension = file.name.split('.').pop().toLowerCase();
    
    if (extension === 'txt') {
        return await readTxt(file);
    } else if (extension === 'pdf') {
        return await readPdf(file);
    } else if (extension === 'doc' || extension === 'docx') {
        return await readDocx(file);
    } else {
        throw new Error('Неподдерживаемый формат файла. Загрузите PDF, DOCX или TXT.');
    }
};

const readTxt = (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = (e) => reject(new Error('Ошибка чтения TXT файла'));
        reader.readAsText(file);
    });
};

const readPdf = async (file) => {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        let fullText = '';
        
        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            // Склеиваем текст со страницы
            const pageText = textContent.items.map(item => item.str).join(' ');
            fullText += pageText + '\n';
        }
        return fullText;
    } catch (error) {
        console.error('Ошибка парсинга PDF:', error);
        throw new Error('Не удалось извлечь текст из PDF файла.');
    }
};

const readDocx = async (file) => {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        return result.value;
    } catch (error) {
        console.error('Ошибка парсинга DOCX:', error);
        throw new Error('Не удалось извлечь текст из Word файла.');
    }
};

export const chunkText = (text, docId, targetWords = 400) => {
    // Разделяем сначала по абзацам (2 или больше переводов строки)
    const paragraphs = text.split(/\n\s*\n/);
    const chunks = [];
    let currentChunkText = '';
    let currentWordCount = 0;

    for (let p of paragraphs) {
        p = p.trim();
        if (!p) continue;
        
        const words = p.split(/\s+/).length;
        
        // Если отдельный абзац уже слишком большой, нужно рубить по предложениям
        if (words > targetWords * 1.5) {
            const sentences = p.split(/(?<=[.?!])\s+/);
            for (let s of sentences) {
                const sWords = s.split(/\s+/).length;
                if (currentWordCount + sWords > targetWords && currentChunkText) {
                    chunks.push(createChunkObj(currentChunkText, docId));
                    currentChunkText = s;
                    currentWordCount = sWords;
                } else {
                    currentChunkText = currentChunkText ? currentChunkText + ' ' + s : s;
                    currentWordCount += sWords;
                }
            }
        } else {
            if (currentWordCount + words > targetWords && currentChunkText) {
                chunks.push(createChunkObj(currentChunkText, docId));
                currentChunkText = p;
                currentWordCount = words;
            } else {
                currentChunkText = currentChunkText ? currentChunkText + '\n\n' + p : p;
                currentWordCount += words;
            }
        }
    }
    
    if (currentChunkText) {
        chunks.push(createChunkObj(currentChunkText, docId));
    }
    
    return chunks;
};

const createChunkObj = (text, docId) => {
    return {
        id: `chunk_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        docId: docId,
        text: text,
        wordCount: text.split(/\s+/).length
    };
};
