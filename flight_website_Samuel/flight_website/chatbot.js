(function () {
    'use strict';

    var CONFIG = { apiUrl: '', maxHistory: 12, maxLength: 500 };

    var LANGS = ['en', 'mt', 'bg'];

    var UI = {
        en: {
            launch: 'Need help?',
            sub: 'Ask in any language',
            placeholder: 'Type your question…',
            note: 'AI assistant – answers may contain mistakes. For binding information contact info@feltom.com.',
            welcome:
                'Hello! 👋 I am the FLIGHT project assistant.\nHallo · Hola · Bonjour · Bongu · Здравейте · Merhaba\n\nAsk me anything about the project, the partners or the activities – in your own language.',
            offline: ' (Connection problem – offline answer.)',
            fallback:
                'I am currently in offline mode and can only answer basic questions. For everything else please contact us: info@feltom.com ([Contact](contact.html)).',
        },
        mt: {
            launch: 'Għajnuna?',
            sub: 'Staqsi bi kwalunkwe lingwa',
            placeholder: 'Ikteb il-mistoqsija tiegħek…',
            note: 'Assistent AI – it-tweġibiet jistgħu jkun fihom żbalji. Għal informazzjoni vinkolanti ikkuntattja info@feltom.com.',
            welcome:
                'Bongu! 👋 Jien l-assistent tal-proġett FLIGHT.\nHello · Hallo · Hola · Здравейте · Merhaba\n\nIsaqsini kull ma trid dwar il-proġett, is-sħab jew l-attivitajiet – bil-lingwa tiegħek.',
            offline: ' (Problema fil-konnessjoni – tweġiba offline.)',
            fallback:
                'Bħalissa qed naħdem offline u nista’ nwieġeb biss mistoqsijiet bażiċi. Għall-bqija ikkuntattjana: info@feltom.com ([Kuntatt](contact.html)).',
        },
        bg: {
            launch: 'Нужна ли ви е помощ?',
            sub: 'Питайте на всеки език',
            placeholder: 'Напишете своя въпрос…',
            note: 'AI асистент – отговорите може да съдържат грешки. За точна информация пишете на info@feltom.com.',
            welcome:
                'Здравейте! 👋 Аз съм асистентът на проект FLIGHT.\nHello · Hallo · Hola · Bongu · Merhaba\n\nПитайте ме за проекта, партньорите или дейностите – на вашия език.',
            offline: ' (Проблем с връзката – офлайн отговор.)',
            fallback:
                'В момента работя офлайн и мога да отговарям само на основни въпроси. За всичко останало се свържете с нас: info@feltom.com ([Контакти](contact.html)).',
        },
    };

    var CHIPS = [
        {
            en: ['What is FLIGHT?', 'What is the FLIGHT project?'],
            mt: ['X’inhu FLIGHT?', 'X’inhu l-proġett FLIGHT?'],
            bg: ['Какво е FLIGHT?', 'Какво е проектът FLIGHT?'],
        },
        {
            en: ['Partners', 'Who are the project partners?'],
            mt: ['Is-sħab', 'Min huma s-sħab tal-proġett?'],
            bg: ['Партньори', 'Кои са партньорите по проекта?'],
        },
        {
            en: ['Timeline', 'What is the project timeline?'],
            mt: ['Skeda', 'X’inhi l-iskeda tal-proġett?'],
            bg: ['Хронология', 'Каква е хронологията на проекта?'],
        },
        {
            en: ['Budget', 'How much is the project budget?'],
            mt: ['Baġit', 'Kemm hu l-baġit tal-proġett?'],
            bg: ['Бюджет', 'Какъв е бюджетът на проекта?'],
        },
        {
            en: ['Contact', 'How can I contact the project team?'],
            mt: ['Kuntatt', 'Kif nista’ nikkuntattja t-tim tal-proġett?'],
            bg: ['Контакти', 'Как мога да се свържа с екипа на проекта?'],
        },
    ];

    var FAQ = [
        {
            k: [
                'contact',
                'email',
                'address',
                'kontakt',
                'kuntatt',
                'indirizz',
                'контакт',
                'имейл',
                'адрес',
            ],
            en: 'Email: info@feltom.com\nFELTOM (Malta): The Exchange Buildings, 64 Republic Street, Valletta\nBAFA (Bulgaria): Dolna Mitropoliya, Pleven\n[Contact page](contact.html)',
            mt: 'Email: info@feltom.com\nFELTOM (Malta): The Exchange Buildings, 64 Republic Street, Valletta\nBAFA (Bulgarija): Dolna Mitropoliya, Pleven\n[Paġna tal-Kuntatt](contact.html)',
            bg: 'Имейл: info@feltom.com\nFELTOM (Малта): The Exchange Buildings, 64 Republic Street, Valletta\nBAFA (България): Долна Митрополия, Плевен\n[Контакти](contact.html)',
        },
        {
            k: ['budget', 'cost', 'euro', 'money', 'baġit', 'flus', 'бюджет', 'пари', 'евро'],
            en: 'The total project budget is €60,000 (lump sum). You can see how it is split between the activities here: [Activities](activities.html).',
            mt: 'Il-baġit totali tal-proġett huwa ta’ €60,000 (somma f’daqqa). Hawn tista’ tara kif huwa maqsum bejn l-attivitajiet: [Attivitajiet](activities.html).',
            bg: 'Общият бюджет на проекта е 60 000 € (еднократна сума). Как е разпределен между дейностите, можете да видите тук: [Дейности](activities.html).',
        },
        {
            k: [
                'timeline',
                'when',
                'date',
                'schedule',
                'skeda',
                'meta',
                'xahar',
                'хронолог',
                'кога',
                'график',
                'срок',
            ],
            en: 'FLIGHT runs from September 2025 to February 2027:\n• Sep 2025 – Project launch\n• Oct 2025 – Partner visit to Bulgaria\n• Jan–Feb 2026 – Feedback & evaluation\n• Mar–Apr 2026 – Pilot course & training materials\n• Oct 2026 – Partner meeting in Malta\n• Nov 2026–Feb 2027 – Final evaluation\n[Activities](activities.html)',
            mt: 'FLIGHT jimxi minn Settembru 2025 sa Frar 2027:\n• Set 2025 – Tnedija tal-proġett\n• Ott 2025 – Żjara tas-sħab fil-Bulgarija\n• Jan–Frar 2026 – Feedback u evalwazzjoni\n• Mar–Apr 2026 – Kors pilota u materjal tat-taħriġ\n• Ott 2026 – Laqgħa tas-sħab f’Malta\n• Nov 2026–Frar 2027 – Evalwazzjoni finali\n[Attivitajiet](activities.html)',
            bg: 'FLIGHT се провежда от септември 2025 до февруари 2027:\n• сеп. 2025 – Старт на проекта\n• окт. 2025 – Посещение на партньорите в България\n• ян.–фев. 2026 – Обратна връзка и оценка\n• март–апр. 2026 – Пилотен курс и учебни материали\n• окт. 2026 – Среща на партньорите в Малта\n• ноем. 2026–фев. 2027 – Финална оценка\n[Дейности](activities.html)',
        },
        {
            k: [
                'partner',
                'feltom',
                'bafa',
                'academy',
                'erasmus',
                'sħab',
                'sieħeb',
                'партньор',
                'академия',
            ],
            en: 'FLIGHT is led by FELTOM (Malta) together with the Bulgarian Air Force Academy “Georgi Benkovski” (BAFA). It is co-funded by the European Union through Erasmus+. See all partners: [Partners](partners.html).',
            mt: 'FLIGHT huwa mmexxi minn FELTOM (Malta) flimkien mal-Akkademja tal-Forza Ajrea Bulgara “Georgi Benkovski” (BAFA). Huwa ko-iffinanzjat mill-Unjoni Ewropea permezz ta’ Erasmus+. Ara s-sħab kollha: [Sħab](partners.html).',
            bg: 'FLIGHT се ръководи от FELTOM (Малта) заедно с Българската военновъздушна академия „Георги Бенковски“ (BAFA). Съфинансира се от Европейския съюз чрез Еразъм+. Всички партньори: [Партньори](partners.html).',
        },
        {
            k: ['objective', 'goal', 'aim', 'target', 'għan', 'miri', 'цел', 'цели'],
            en: 'FLIGHT has four objectives: identify needs and gaps in teaching Aviation English, build social and intercultural skills, strengthen digital readiness and quality, and evaluate the pilot course. Details: [Objectives](objectives.html).',
            mt: 'FLIGHT għandu erba’ għanijiet: jidentifika l-ħtiġijiet u d-distakki fit-tagħlim tal-Ingliż tal-Avjazzjoni, jibni ħiliet soċjali u interkulturali, isaħħaħ il-prontezza diġitali u l-kwalità, u jevalwa l-kors pilota. Dettalji: [Għanijiet](objectives.html).',
            bg: 'FLIGHT има четири цели: да установи нуждите и пропуските в обучението по авиационен английски, да изгради социални и междукултурни умения, да укрепи дигиталната готовност и качеството и да оцени пилотния курс. Повече: [Цели](objectives.html).',
        },
        {
            k: [
                'download',
                'guide',
                'brochure',
                'toolkit',
                'material',
                'output',
                'resource',
                'ħu',
                'gwida',
                'ръковод',
                'материал',
                'изтегл',
            ],
            en: 'The Project Guide can be downloaded on the home page. Training materials and digital resources are coming soon: [Home](index.html).',
            mt: 'Il-Gwida tal-Proġett tista’ titniżżel mill-paġna prinċipali. Materjal tat-taħriġ u riżorsi diġitali jkunu disponibbli dalwaqt: [Home](index.html).',
            bg: 'Ръководството по проекта може да се изтегли от началната страница. Учебните материали и дигиталните ресурси предстоят: [Начало](index.html).',
        },
        {
            k: ['news', 'event', 'aħbarijiet', 'avveniment', 'новини', 'събитие'],
            en: 'Read the latest project stories here: [News](news.html).',
            mt: 'Aqra l-aħħar stejjer tal-proġett hawnhekk: [Aħbarijiet](news.html).',
            bg: 'Последните новини от проекта са тук: [Новини](news.html).',
        },
        {
            k: [
                'flight',
                'project',
                'about',
                'what is',
                'proġett',
                'dwar',
                'inhu',
                'проект',
                'за проекта',
                'какво',
            ],
            en: 'FLIGHT (Fostering Learning and Innovation in Global High-Flying Training) is an Erasmus+ KA210-VET small-scale partnership that strengthens Aviation English training and connects Malta and Bulgaria. It runs from September 2025 to February 2027. [About FLIGHT](about.html)',
            mt: 'FLIGHT (Fostering Learning and Innovation in Global High-Flying Training) huwa sħubija żgħira Erasmus+ KA210-VET li ssaħħaħ it-taħriġ fl-Ingliż tal-Avjazzjoni u tgħaqqad Malta u l-Bulgarija. Jibda f’Settembru 2025 u jintemm f’Frar 2027. [Dwar FLIGHT](about.html)',
            bg: 'FLIGHT (Fostering Learning and Innovation in Global High-Flying Training) е малко партньорство по Еразъм+ KA210-VET, което укрепва обучението по авиационен английски и свързва Малта и България. Проектът продължава от септември 2025 до февруари 2027. [За FLIGHT](about.html)',
        },
    ];

    var $ = function (s, r) {
        return (r || document).querySelector(s);
    };

    var history = [];
    try {
        history = JSON.parse(sessionStorage.getItem('fc-history') || '[]');
    } catch (e) {}

    var busy = false;

    function lang() {
        var l = document.documentElement.getAttribute('data-lang');
        return LANGS.indexOf(l) !== -1 ? l : 'en';
    }

    function save() {
        try {
            sessionStorage.setItem('fc-history', JSON.stringify(history.slice(-CONFIG.maxHistory)));
        } catch (e) {}
    }

    function esc(s) {
        return s
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function format(text) {
        var html = esc(text);
        html = html.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, label, url) {
            var u = url.replace(/&amp;/g, '&');
            var ok =
                /^(https?:\/\/|mailto:|tel:)/i.test(u) || /^[\w\-\/]+\.html(#[\w\-]*)?$/.test(u);
            if (!ok) return label;
            var ext = /^https?:/i.test(u);
            return (
                '<a href="' +
                esc(u) +
                '"' +
                (ext ? ' target="_blank" rel="noopener noreferrer"' : '') +
                '>' +
                label +
                '</a>'
            );
        });
        html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        html = html.replace(
            /(^|[\s(>])([\w.+-]+@[\w-]+\.[\w.-]+)/g,
            '$1<a href="mailto:$2">$2</a>',
        );
        return html;
    }

    var root = document.createElement('div');
    root.id = 'fc-root';
    root.innerHTML =
        '<button id="fc-launch" type="button" aria-label="Open chat" aria-expanded="false" aria-controls="fc-win">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.5 7.2L3 21l1.8-5.5A8 8 0 1 1 21 12z"/></svg>' +
        '<span id="fc-launch-t"></span>' +
        '</button>' +
        '<section id="fc-win" role="dialog" aria-label="FLIGHT chat assistant">' +
        '<div id="fc-head">' +
        '<span class="fc-av"><svg viewBox="0 0 34 34" aria-hidden="true"><path d="M3 20l28-14-8 22-6-8-6 3z"/></svg></span>' +
        '<div><strong>FLIGHT Assistant</strong><small id="fc-sub"></small></div>' +
        '<button type="button" id="fc-close" aria-label="Close chat"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button>' +
        '</div>' +
        '<div id="fc-msgs" role="log" aria-live="polite"></div>' +
        '<form id="fc-form" autocomplete="off">' +
        '<textarea id="fc-in" rows="1" maxlength="' +
        CONFIG.maxLength +
        '" aria-label="Your question"></textarea>' +
        '<button id="fc-send" type="submit" aria-label="Send"><svg viewBox="0 0 24 24"><path d="M3 11.5 21 3l-8.5 18-2.2-7.3z"/></svg></button>' +
        '</form>' +
        '<div id="fc-note"></div>' +
        '</section>';
    document.body.appendChild(root);

    var launch = $('#fc-launch'),
        msgs = $('#fc-msgs'),
        input = $('#fc-in'),
        form = $('#fc-form'),
        sendBtn = $('#fc-send');

    function applyLang() {
        var t = UI[lang()];
        $('#fc-launch-t').textContent = t.launch;
        $('#fc-sub').textContent = t.sub;
        $('#fc-note').textContent = t.note;
        input.placeholder = t.placeholder;
    }

    function addMsg(role, text) {
        var d = document.createElement('div');
        d.className = 'fc-m ' + role;
        d.innerHTML = format(text);
        msgs.appendChild(d);
        msgs.scrollTop = msgs.scrollHeight;
        return d;
    }

    function showChips() {
        var c = document.createElement('div');
        c.id = 'fc-chips';
        CHIPS.forEach(function (ch) {
            var b = document.createElement('button');
            b.type = 'button';
            b.textContent = ch[lang()][0];
            b.addEventListener('click', function () {
                send(ch[lang()][1]);
            });
            c.appendChild(b);
        });
        msgs.appendChild(c);
    }

    function removeChips() {
        var c = $('#fc-chips');
        if (c) c.remove();
    }

    function render() {
        applyLang();
        msgs.innerHTML = '';
        addMsg('bot', UI[lang()].welcome);
        if (!history.length) showChips();
        history.forEach(function (h) {
            addMsg(h.role === 'user' ? 'user' : 'bot', h.content);
        });
    }

    function open() {
        root.classList.add('open');
        launch.setAttribute('aria-expanded', 'true');
        setTimeout(function () {
            input.focus();
        }, 50);
        msgs.scrollTop = msgs.scrollHeight;
        try {
            sessionStorage.setItem('fc-open', '1');
        } catch (e) {}
    }

    function close() {
        root.classList.remove('open');
        launch.setAttribute('aria-expanded', 'false');
        launch.focus();
        try {
            sessionStorage.removeItem('fc-open');
        } catch (e) {}
    }

    function offlineAnswer(q) {
        var t = q.toLowerCase();
        for (var i = 0; i < FAQ.length; i++) {
            for (var j = 0; j < FAQ[i].k.length; j++) {
                if (t.indexOf(FAQ[i].k[j]) !== -1) return FAQ[i][lang()];
            }
        }
        return UI[lang()].fallback;
    }

    function askServer() {
        var ctrl = new AbortController();
        var timer = setTimeout(function () {
            ctrl.abort();
        }, 30000);
        return fetch(CONFIG.apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ messages: history.slice(-CONFIG.maxHistory), lang: lang() }),
            signal: ctrl.signal,
        })
            .then(function (r) {
                clearTimeout(timer);
                if (!r.ok) throw new Error('HTTP ' + r.status);
                return r.json();
            })
            .then(function (data) {
                if (!data || !data.reply) throw new Error('empty');
                return data.reply;
            });
    }

    function send(text) {
        text = (text || '').trim().slice(0, CONFIG.maxLength);
        if (!text || busy) return;
        busy = true;
        sendBtn.disabled = true;
        removeChips();
        addMsg('user', text);
        history.push({ role: 'user', content: text });
        input.value = '';
        autosize();

        var typing = document.createElement('div');
        typing.className = 'fc-m bot fc-typing';
        typing.setAttribute('aria-label', 'Assistant is typing');
        typing.innerHTML = '<i></i><i></i><i></i>';
        msgs.appendChild(typing);
        msgs.scrollTop = msgs.scrollHeight;

        var p = CONFIG.apiUrl
            ? askServer().catch(function () {
                  return offlineAnswer(text) + '\n\n' + UI[lang()].offline;
              })
            : new Promise(function (res) {
                  setTimeout(function () {
                      res(offlineAnswer(text));
                  }, 500);
              });

        p.then(function (reply) {
            typing.remove();
            addMsg('bot', reply);
            history.push({ role: 'assistant', content: reply });
            save();
        }).then(function () {
            busy = false;
            sendBtn.disabled = false;
            input.focus();
        });
    }

    function autosize() {
        input.style.height = 'auto';
        input.style.height = Math.min(input.scrollHeight, 96) + 'px';
    }

    launch.addEventListener('click', open);

    $('#fc-close').addEventListener('click', close);

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && root.classList.contains('open')) close();
    });

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        send(input.value);
    });

    input.addEventListener('input', autosize);

    input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            send(input.value);
        }
    });

    new MutationObserver(function () {
        if (!busy) render();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] });

    render();

    try {
        if (sessionStorage.getItem('fc-open')) open();
    } catch (e) {}
})();
