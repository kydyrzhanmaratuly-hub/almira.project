import { SPECIALTIES, UNIVERSITIES } from './specialtyDatabase';
import { careerCases, findMatchingCareerCase } from './careerQaDatabase';
import { careerCasesTranslationsRu } from './careerQaTranslations';

// ═══════════════════════════════════════════════════════════════
//  MockAI — Профессия және Мамандық таңдау AI-көмекшісі
//  Использует careerQaDatabase для определения темы запроса
//  и ведёт двухшаговый диалог: уточнение → полный анализ
// ═══════════════════════════════════════════════════════════════

export class MockAI {
    constructor() {
        this.session = {
            state: 'initial',
            topic: null,
            matchedCase: null,
            facts: {}
        };
    }

    processMessage(query, lang = 'ru') {
        return new Promise((resolve) => {
            setTimeout(() => {
                const q = query.toLowerCase();

                // ─────────────────────────────────────────────
                //  ШАГ 1: Определение темы и уточняющий вопрос
                // ─────────────────────────────────────────────
                if (this.session.state === 'initial') {
                    const matchedCase = findMatchingCareerCase(query);

                    if (matchedCase) {
                        this.session.topic = matchedCase.id;
                        this.session.matchedCase = matchedCase;
                        this.session.state = 'asking_details';

                        const translation = lang === 'ru' ? careerCasesTranslationsRu[matchedCase.id] : null;

                        resolve({
                            type: 'text',
                            content: translation ? translation.clarifyingQuestion : matchedCase.clarifyingQuestion
                        });
                        return;
                    }

                    // Фолбэк — тема не определена (поиск мамандық или балл)
                    let score = parseInt(q.replace(/\D/g, ''));
                    if (score && score > 0 && score <= 140) {
                        resolve({
                            type: 'text',
                            content: lang === 'ru'
                                ? `Отлично! Ваш балл ЕНТ: ${score}. Какие предметы или направления вас интересуют: IT, Медицина, Инженерия, Право или Педагогика? Напишите подробнее, и я предложу подходящие специальности.`
                                : `Керемет! Сіздің ҰБТ балыңыз: ${score}. Сізге қандай пәндер немесе бағыттар қызықты: IT, Медицина, Инженерия, Заңгерлік әлде Педагогика? Осы туралы толығырақ жазсаңыз, сәйкес мамандықтарды ұсынамын.`
                        });
                        this.session.state = 'asking_details';
                        this.session.topic = 'score_fallback';
                        this.session.facts.score = score;
                        return;
                    }

                    resolve({
                        type: 'card',
                        content: {
                            analysis: lang === 'ru'
                                ? "Привет! Я Mamandyq Bağdar AI — ваш умный помощник по выбору профессии в Казахстане, проверке проходных баллов ЕНТ и подбору подходящих вузов.\n\nНапишите интересующее вас направление или ваш балл ЕНТ. Например:\n• «100 баллов IT направление»\n• «Медицинские специальности и проходные баллы»\n• «Гранты по педагогике»\n• «Мой балл 85, куда я могу поступить?»"
                                : "Сәлем! Мен Mamandyq Bağdar AI — Қазақстан абитуриенттеріне мамандық таңдауға, ҰБТ шекті балдарын тексеруге және сәйкес университеттерді табуға көмектесетін AI көмекшімін.\n\nӨзіңіз қызығатын бағытты немесе ҰБТ балыңызды жазыңыз. Мысалы:\n• «100 балл IT бағыты»\n• «Медицина мамандықтары мен шекті балдары»\n• «Педагогика бойынша гранттар»\n• «Менің балым 85, қайда түсе аламын?»",
                            laws: [
                                { 
                                    title: lang === 'ru' ? "Высшее образование в РК" : "ҚР Жоғары білім беру", 
                                    desc: lang === 'ru' ? "Общая информация по получению грантов и правилам ЕНТ" : "Грант алу және ҰБТ ережелері бойынша жалпы ақпарат" 
                                }
                            ],
                            actions: lang === 'ru' ? [
                                "Введите ваш балл ЕНТ или воспользуйтесь поисковой строкой.",
                                "Укажите ваши профильные предметы (например, Математика-Физика).",
                                "Просмотрите список рекомендуемых специальностей и вузов."
                            ] : [
                                "ҰБТ балыңызды енгізіңіз немесе іздеу жолағын пайдаланыңыз.",
                                "Негізгі бейіндік пәндеріңізді көрсетіңіз (мысалы, Математика-Физика).",
                                "Ұсынылған университеттер мен мамандықтардың тізімін қараңыз."
                            ],
                            consequences: lang === 'ru' ? [
                                "Возможность выбора подходящей специальности и вуза",
                                "Предварительный расчет вероятности получения гранта"
                            ] : [
                                "Өзіңізге сәйкес мамандық пен университетті таңдау мүмкіндігі",
                                "Грантқа түсу ықтималдығын алдын ала есептеу"
                            ],
                            riskLevel: "medium",
                            facts: { 
                                topic: lang === 'ru' ? 'Общий запрос' : 'Жалпы сұраныс', 
                                details: query 
                            }
                        }
                    });
                    return;
                }

                // ─────────────────────────────────────────────
                //  ШАГ 2: Полная рекомендация на основе базы
                // ─────────────────────────────────────────────
                if (this.session.state === 'asking_details') {
                    const caseData = this.session.matchedCase;
                    this.session.facts.userResponse = query;

                    if (caseData) {
                        const translation = lang === 'ru' ? careerCasesTranslationsRu[caseData.id] : null;

                        // Translate specialties using SPECIALTIES database
                        const translatedSpecialties = caseData.response.specialties.map(s => {
                            const specFromDb = SPECIALTIES.find(dbSpec => dbSpec.id === s.code || dbSpec.name_kz === s.name || dbSpec.name_ru === s.name);
                            const displayName = specFromDb ? (lang === 'ru' ? specFromDb.name_ru : specFromDb.name_kz) : s.name;
                            return {
                                ...s,
                                name: displayName
                            };
                        });

                        resolve({
                            type: 'card',
                            content: {
                                analysis: translation ? translation.summary : caseData.response.summary,
                                laws: translatedSpecialties.map(s => ({
                                    title: `${s.code} - ${s.name}`,
                                    desc: lang === 'ru'
                                        ? `Проходной балл: Грант — ${s.grantScore}+. Платное — ${s.paidScore || 50}+.`
                                        : `Шекті балл: Грант — ${s.grantScore}+. Ақылы — ${s.paidScore || 50}+.`,
                                    url: "#"
                                })),
                                actions: translation ? translation.steps : caseData.response.steps,
                                consequences: translation ? translation.opportunities : caseData.response.opportunities,
                                riskLevel: caseData.response.matchLevel === 'high' ? 'low' : (caseData.response.matchLevel === 'medium' ? 'medium' : 'high'),
                                nextStep: translation ? translation.nextStep : caseData.response.nextStep,
                                facts: {
                                    topic: translation ? translation.topic : caseData.topic,
                                    details: lang === 'ru' ? `Ответ пользователя: ${query}` : `Пайдаланушы жауабы: ${query}`
                                }
                            }
                        });
                    } else {
                        // Фолбэк талдау
                        const score = this.session.facts.score || 80;
                        const matchingSpecialties = SPECIALTIES.filter(s => s.grantScore <= score).slice(0, 5);
                        
                        resolve({
                            type: 'card',
                            content: {
                                analysis: lang === 'ru'
                                    ? `Анализ специальностей по вашему баллу (${score}). С этим баллом вы можете претендовать на грант или платное отделение.`
                                    : `Сіздің балыңызға (${score}) сәйкес бірнеше мамандықтар талдауы. Бұл баллмен сіз грантқа немесе ақылы бөлімге түсе аласыз.`,
                                laws: matchingSpecialties.map(s => ({
                                    title: `${s.id} - ${lang === 'ru' ? s.name_ru : s.name_kz}`,
                                    desc: lang === 'ru'
                                        ? `Порог: Грант — ${s.grantScore}, Платное — ${s.paidScore}. Средняя зарплата: ${s.avgSalary} ₸.`
                                        : `Шекті балл: Грант — ${s.grantScore}, Ақылы — ${s.paidScore}. Орташа жалақы: ${s.avgSalary} ₸.`,
                                    url: "#"
                                })),
                                actions: lang === 'ru' ? [
                                    "Ознакомьтесь со списком вузов, предлагающих выбранные специальности.",
                                    "Свяжитесь с приемной комиссией конкретного вуза для уточнения пороговых баллов.",
                                    "Не пропустите сроки подачи документов для участия в конкурсе грантов."
                                ] : [
                                    "Таңдаған мамандықтарды ұсынатын университеттердің тізімін қарап шығыңыз.",
                                    "Шекті баллдарды нақтылау үшін тиісті ЖОО қабылдау комиссиясына хабарласыңыз.",
                                    "Құжаттарды тапсыру мерзімін жіберіп алмаңыз."
                                ],
                                consequences: lang === 'ru' ? [
                                    "Возможность выиграть государственный образовательный грант.",
                                    "Востребованность на рынке труда в будущем."
                                ] : [
                                    "Таңдалған мамандықтар бойынша грант ұтып алу мүмкіндігі.",
                                    "Болашақта еңбек нарығындағы сұранысқа ие болу."
                                ],
                                riskLevel: score >= 90 ? 'low' : (score >= 65 ? 'medium' : 'high'),
                                nextStep: lang === 'ru' 
                                    ? "Выберите код интересующей специальности и ознакомьтесь со списком вузов."
                                    : "Қызықтыратын мамандықтың кодын таңдап, ЖОО тізімін тексеріңіз.",
                                facts: {
                                    topic: lang === 'ru' ? "Анализ по баллам" : "Балл бойынша талдау",
                                    details: lang === 'ru' ? `Балл ЕНТ: ${score}, выбор: ${query}` : `ҰБТ балы: ${score}, таңдау: ${query}`
                                }
                            }
                        });
                    }

                    // Сброс сессии для нового вопроса
                    this.session = { state: 'initial', topic: null, matchedCase: null, facts: {} };
                    return;
                }

            }, 1000);
        });
    }
}
