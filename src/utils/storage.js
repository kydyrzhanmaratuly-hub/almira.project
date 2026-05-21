const USERS_KEY = 'mamandyq_bagdar_users';
const CURRENT_USER_KEY = 'mamandyq_bagdar_current_user';
const CHATS_KEY = 'mamandyq_bagdar_chats';
const LOGINS_KEY = 'mamandyq_bagdar_logins'; // Логи входов
const BUGS_KEY = 'mamandyq_bagdar_bugs'; // Баг репорты

export const storage = {
    getUsers: () => JSON.parse(localStorage.getItem(USERS_KEY) || '[]'),
    saveUser: (user) => {
        const users = storage.getUsers();
        users.push(user);
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    },
    getUserByEmail: (email) => {
        return storage.getUsers().find(u => u.email === email);
    },

    getCurrentUser: () => JSON.parse(localStorage.getItem(CURRENT_USER_KEY) || 'null'),
    setCurrentUser: (user) => {
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
        if (user) {
            storage.logLogin(user.email);
        }
    },
    logout: () => localStorage.removeItem(CURRENT_USER_KEY),

    logLogin: (email) => {
        const logins = JSON.parse(localStorage.getItem(LOGINS_KEY) || '[]');
        logins.push({ email, timestamp: new Date().toISOString() });
        localStorage.setItem(LOGINS_KEY, JSON.stringify(logins));
    },
    getLogins: () => JSON.parse(localStorage.getItem(LOGINS_KEY) || '[]'),

    getChats: () => JSON.parse(localStorage.getItem(CHATS_KEY) || '[]'), // Возвращает все сессии
    getUserChats: (email) => {
        return storage.getChats().filter(chat => chat.userEmail === email);
    },
    getChatSession: (chatId) => {
        return storage.getChats().find(chat => chat.id === chatId) || null;
    },
    saveChatSession: (session) => {
        const chats = storage.getChats();
        const index = chats.findIndex(c => c.id === session.id);
        if (index > -1) {
            chats[index] = session;
        } else {
            chats.push(session);
        }
        localStorage.setItem(CHATS_KEY, JSON.stringify(chats));
    },
    
    // Старый метод обновляем, чтобы если кто-то его использует жестко (как в ChatInterface), он не падал, 
    // но в новой реализации мы будем использовать saveChatSession
    saveChat: (chat) => {
        // Обертка для старого кода - конвертируем в сессию
        const sessionMsg = { role: 'user', content: chat.query, timestamp: new Date().toISOString() };
        const sessionAiMsg = { role: 'assistant', content: chat.response, timestamp: new Date().toISOString() };
        const dummySession = {
            id: `legacy_` + Date.now(),
            userEmail: chat.userEmail,
            title: typeof chat.query === 'string' ? chat.query.substring(0, 30) : 'Старый чат',
            messages: [sessionMsg, sessionAiMsg],
            updatedAt: new Date().toISOString()
        };
        storage.saveChatSession(dummySession);
    },

    // Bug Reports Methods
    getBugReports: () => JSON.parse(localStorage.getItem(BUGS_KEY) || '[]'),
    saveBugReport: (report) => {
        const bugs = storage.getBugReports();
        bugs.push({ ...report, timestamp: new Date().toISOString(), status: 'new' });
        localStorage.setItem(BUGS_KEY, JSON.stringify(bugs));
    },
    updateBugReportStatus: (id, status) => {
        const bugs = storage.getBugReports();
        const index = bugs.findIndex(b => b.id === id);
        if (index > -1) {
            bugs[index].status = status;
            localStorage.setItem(BUGS_KEY, JSON.stringify(bugs));
        }
    },

    // API Кеш
    getApiKey: () => localStorage.getItem('mamandyq_api_key') || 'AIzaSyAWqhO77SH_l_nvNWoRPs6voOU8-YvSHR4',
    setApiKey: (key) => localStorage.setItem('mamandyq_api_key', key)
};
