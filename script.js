const vocabularyData = [
    {
        word: "Notebook",
        phoneticStd: "/ˈnəʊt.bʊk/",
        phoneticBraz: "/no.tʃiˈbu.ki/",
        spellingGuide: "NOH-chee-BOO-kee (Laptop)",
        acceptedVariants: ["notebook", "note book"],
        category: "semantic-shift",
        categoryLabel: "Semantic Shift & Epenthesis",
        standardEnglish: "Laptop",
        explanation: "Secara makna berarti 'laptop'. Terjadi palatalisasi /t/ menjadi /tʃ/ dan penambahan vokal epentetik /i/ di akhir kata.",
        example: "I need to charge my notebook before the online meeting."
    },
    {
        word: "Facebook",
        phoneticStd: "/ˈfeɪs.bʊk/",
        phoneticBraz: "/fej.siˈbu.ki/",
        spellingGuide: "FAY-see-BOO-kee",
        acceptedVariants: ["facebook", "face book"],
        category: "phonological",
        categoryLabel: "Epenthetic Vowel /i/",
        standardEnglish: "Facebook",
        explanation: "Konsonan letup di akhir suku kata dihindari dalam fonologi Brasil, sehingga ditambahkan bunyi vokal /i/ di tengah dan akhir.",
        example: "Add me on Facebook so I can send you the photos."
    },
    {
        word: "Outdoor",
        phoneticStd: "/ˌaʊtˈdɔːr/",
        phoneticBraz: "/ˌɔw.tʃiˈdɔʁ/",
        spellingGuide: "OW-chee-DOR (Billboard)",
        acceptedVariants: ["outdoor", "out door"],
        category: "semantic-shift",
        categoryLabel: "Semantic Shift",
        standardEnglish: "Billboard / Hoarding",
        explanation: "Digunakan sebagai kata benda untuk papan reklame besar di jalan raya.",
        example: "Did you see the new movie advertisement on that huge outdoor?"
    },
    {
        word: "Pendrive",
        phoneticStd: "/ˈpen.draɪv/",
        phoneticBraz: "/pẽˈdɾaj.vi/",
        spellingGuide: "pen-DRY-vee (Flash Disk)",
        acceptedVariants: ["pendrive", "pen drive"],
        category: "semantic-shift",
        categoryLabel: "Semantic Shift",
        standardEnglish: "USB Flash Drive",
        explanation: "Istilah standar di Brasil untuk USB flash drive dengan penambahan vokal /i/ di akhir kata.",
        example: "Save the presentation on your pendrive before class."
    },
    {
        word: "Shopping",
        phoneticStd: "/ˈʃɒp.ɪŋ/",
        phoneticBraz: "/ˈʃɔ.pĩ/",
        spellingGuide: "SHAW-peen (Shopping Mall)",
        acceptedVariants: ["shopping"],
        category: "semantic-shift",
        categoryLabel: "Semantic Shift",
        standardEnglish: "Shopping Mall",
        explanation: "Merujuk pada gedung pusat perbelanjaan (mal), bukan aktivitas berbelanja.",
        example: "Let's meet at the shopping around 5 PM to watch a movie."
    },
    {
        word: "Push",
        phoneticStd: "/pʊʃ/",
        phoneticBraz: "/ˈpu.ʃi/",
        spellingGuide: "POO-shee (False Friend: 'Puxe' = Tarik)",
        acceptedVariants: ["push"],
        category: "false-friend",
        categoryLabel: "False Friend",
        standardEnglish: "Pull (Tarik)",
        explanation: "Dalam bahasa Portugis, 'Puxe' (dibaca mirip 'push') berarti TARIK, sering memicu salah paham pada pintu.",
        example: "It says 'Push' on the door, not 'Puxe', so don't pull it!"
    }
];

// ================= NAVIGASI TAB =================
function switchTab(tabName) {
    const exploreSec = document.getElementById('exploreSection');
    const speakingSec = document.getElementById('speakingSection');
    const buttons = document.querySelectorAll('.tab-btn');

    buttons.forEach(btn => btn.classList.remove('active'));

    if (tabName === 'explore') {
        exploreSec.classList.remove('hidden');
        speakingSec.classList.add('hidden');
        buttons[0].classList.add('active');
    } else {
        exploreSec.classList.add('hidden');
        speakingSec.classList.remove('hidden');
        buttons[1].classList.add('active');
        loadSpeakingWord();
    }
}

// ================= BAGIAN 1: KAMUS & TTS =================
const vocabGrid = document.getElementById('vocabGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');

function renderCards(data) {
    vocabGrid.innerHTML = '';
    data.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div>
                <div class="card-header">
                    <div>
                        <div class="word-title">${item.word}</div>
                        <div class="phonetic">
                            <strong>Std:</strong> ${item.phoneticStd}<br>
                            <strong>Braz:</strong> ${item.phoneticBraz}
                        </div>
                    </div>
                    <span class="category-tag">${item.categoryLabel}</span>
                </div>
                <div class="meaning">
                    <strong>Standard English:</strong> ${item.standardEnglish}<br>
                    <p style="margin-top:6px;">${item.explanation}</p>
                </div>
                <div class="example-box">"${item.example}"</div>
            </div>
            <div class="audio-controls">
                <button class="audio-btn btn-standard" data-label="🇺🇸 Standard" 
                    onclick="speakWord('${item.word}', 'en-US', this)">🇺🇸 Standard</button>
                <button class="audio-btn btn-brazil" data-label="🇧🇷 Brazilian" 
                    onclick="speakWord('${item.word}', 'pt-BR', this)">🇧🇷 Brazilian</button>
            </div>
        `;
        vocabGrid.appendChild(card);
    });
}

function speakWord(text, lang, btnElement = null) {
    document.querySelectorAll('.audio-btn').forEach(b => {
        b.classList.remove('playing');
        b.innerHTML = b.getAttribute('data-label');
    });

    if (btnElement) {
        btnElement.classList.add('playing');
        btnElement.innerHTML = '🔊 Playing...';
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.88;

    utterance.onend = () => {
        if (btnElement) {
            btnElement.classList.remove('playing');
            btnElement.innerHTML = btnElement.getAttribute('data-label');
        }
    };

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
}

function filterVocabulary() {
    const term = searchInput.value.toLowerCase();
    const cat = categoryFilter.value;
    const filtered = vocabularyData.filter(item => {
        const matchText = item.word.toLowerCase().includes(term) || item.explanation.toLowerCase().includes(term);
        const matchCat = cat === 'all' || item.category === cat;
        return matchText && matchCat;
    });
    renderCards(filtered);
}

searchInput.addEventListener('input', filterVocabulary);
categoryFilter.addEventListener('change', filterVocabulary);
renderCards(vocabularyData);

// ================= BAGIAN 2: SPEAKING CHALLENGE & EFEK SUARA =================
let currentIndex = 0;
let score = 0;
let isRecording = false;
let answeredCurrent = false;

// Efek suara sintetis (Tanpa perlu file MP3)
function playSoundEffect(type) {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'correct') {
        // Nada C5 ke G5 (Ting-Tong!)
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, ctx.currentTime);
        osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
    } else {
        // Nada rendah lembut (Bukan bunyi kasar, tetap ramah)
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220, ctx.currentTime);
        osc.frequency.setValueAtTime(185, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
        osc.start();
        osc.stop(ctx.currentTime + 0.35);
    }
}

function loadSpeakingWord() {
    const item = vocabularyData[currentIndex];
    answeredCurrent = false;

    document.getElementById('questionCounter').innerText = `Kata ${currentIndex + 1} dari ${vocabularyData.length}`;
    document.getElementById('scoreCounter').innerText = `Skor: ${score}`;
    document.getElementById('spCategory').innerText = item.categoryLabel;
    document.getElementById('spWord').innerText = item.word;
    document.getElementById('spPhoneticStd').innerText = item.phoneticStd;
    document.getElementById('spPhoneticBraz').innerText = item.phoneticBraz;
    document.getElementById('spSpelling').innerText = item.spellingGuide;

    const feedbackBox = document.getElementById('feedbackBox');
    feedbackBox.classList.add('hidden');
    feedbackBox.className = 'feedback-box hidden';
    document.getElementById('micStatus').innerText = 'Klik tombol mikrofon di atas lalu ucapkan kata dengan jelas.';
}

function playSampleAudio() {
    const item = vocabularyData[currentIndex];
    speakWord(item.word, 'pt-BR');
}

// Konfigurasi Web Speech Recognition
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;

if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 3;

    recognition.onstart = () => {
        isRecording = true;
        const micBtn = document.getElementById('micBtn');
        micBtn.classList.add('recording');
        micBtn.innerHTML = '🛑 Mendengarkan... Ucapkan Sekarang';
        document.getElementById('micStatus').innerText = 'Mikrofon aktif... Silakan bicara.';
    };

    recognition.onresult = (event) => {
        const transcripts = [];
        for (let i = 0; i < event.results[0].length; i++) {
            transcripts.push(event.results[0][i].transcript.toLowerCase().trim());
        }
        evaluateSpeech(transcripts);
    };

    recognition.onerror = (event) => {
        resetMicButton();
        document.getElementById('micStatus').innerText = `Tidak terdengar (${event.error}). Kamu bisa coba lagi atau langsung lanjut.`;
    };

    recognition.onend = () => {
        resetMicButton();
    };
}

function resetMicButton() {
    isRecording = false;
    const micBtn = document.getElementById('micBtn');
    micBtn.classList.remove('recording');
    micBtn.innerHTML = '🎙️ Tekan & Ucapkan Kata';
}

function toggleRecording() {
    if (!recognition) {
        alert("Browser kamu tidak mendukung fitur Speech Recognition. Gunakan Google Chrome atau Microsoft Edge.");
        return;
    }
    if (isRecording) {
        recognition.stop();
    } else {
        recognition.start();
    }
}

function evaluateSpeech(transcripts) {
    const item = vocabularyData[currentIndex];
    const feedbackBox = document.getElementById('feedbackBox');
    const heardText = document.getElementById('heardText');
    const feedbackMsg = document.getElementById('feedbackMessage');

    const primaryHeard = transcripts[0];
    heardText.innerHTML = `Mikrofon mendengar: <strong>"${primaryHeard}"</strong>`;

    // Cek apakah salah satu alternatif pengenalan suara cocok dengan target
    const isCorrect = transcripts.some(t => 
        item.acceptedVariants.some(variant => t.includes(variant))
    );

    feedbackBox.classList.remove('hidden');

    if (isCorrect) {
        playSoundEffect('correct');
        feedbackBox.className = 'feedback-box feedback-correct';
        feedbackMsg.innerHTML = '✅ <strong>Tepat sekali!</strong> Pelafalanmu sudah akurat. Silakan lanjut ke kata berikutnya.';
        if (!answeredCurrent) {
            score += 10;
            answeredCurrent = true;
            document.getElementById('scoreCounter').innerText = `Skor: ${score}`;
        }
    } else {
        playSoundEffect('wrong');
        feedbackBox.className = 'feedback-box feedback-retry';
        feedbackMsg.innerHTML = '⚠️ <strong>Hampir tepat!</strong> Tidak masalah, kamu boleh mencoba menekan mikrofon lagi atau langsung klik tombol <em>Lanjut</em> di bawah.';
    }
}

function nextSpeakingWord() {
    currentIndex = (currentIndex + 1) % vocabularyData.length;
    loadSpeakingWord();
}
