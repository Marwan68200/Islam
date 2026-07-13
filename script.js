// Données des 114 sourates du Coran : source unique de vérité,
// utilisée à la fois pour générer la liste dans la page et pour le lecteur audio.
const SOURATES = [
    { number: 1, arabic: 'الفاتحة', name: 'Al-Fatiha', phonetic: 'Al-Fātihah' },
    { number: 2, arabic: 'البقرة', name: 'Al-Baqara', phonetic: 'Al-Baqarah' },
    { number: 3, arabic: 'آل عمران', name: 'Al-Imran', phonetic: 'Āl \'Imrān' },
    { number: 4, arabic: 'النساء', name: 'An-Nisa', phonetic: 'An-Nisā\'' },
    { number: 5, arabic: 'المائدة', name: 'Al-Maida', phonetic: 'Al-Mā\'idah' },
    { number: 6, arabic: 'الأنعام', name: 'Al-Anam', phonetic: 'Al-An\'ām' },
    { number: 7, arabic: 'الأعراف', name: 'Al-Araf', phonetic: 'Al-A\'rāf' },
    { number: 8, arabic: 'الأنفال', name: 'Al-Anfal', phonetic: 'Al-Anfāl' },
    { number: 9, arabic: 'التوبة', name: 'At-Tawba', phonetic: 'At-Tawbah' },
    { number: 10, arabic: 'يونس', name: 'Yunus', phonetic: 'Yūnus' },
    { number: 11, arabic: 'هود', name: 'Hud', phonetic: 'Hūd' },
    { number: 12, arabic: 'يوسف', name: 'Yusuf', phonetic: 'Yūsuf' },
    { number: 13, arabic: 'الرعد', name: 'Ar-Rad', phonetic: 'Ar-Ra\'d' },
    { number: 14, arabic: 'إبراهيم', name: 'Ibrahim', phonetic: 'Ibrāhīm' },
    { number: 15, arabic: 'الحجر', name: 'Al-Hijr', phonetic: 'Al-Hijr' },
    { number: 16, arabic: 'النحل', name: 'An-Nahl', phonetic: 'An-Nahl' },
    { number: 17, arabic: 'الإسراء', name: 'Al-Isra', phonetic: 'Al-Isrā\'' },
    { number: 18, arabic: 'الكهف', name: 'Al-Kahf', phonetic: 'Al-Kahf' },
    { number: 19, arabic: 'مريم', name: 'Maryam', phonetic: 'Maryam' },
    { number: 20, arabic: 'طه', name: 'Ta-Ha', phonetic: 'Ṭā-Hā' },
    { number: 21, arabic: 'الأنبياء', name: 'Al-Anbiya', phonetic: 'Al-Anbiyā\'' },
    { number: 22, arabic: 'الحج', name: 'Al-Hajj', phonetic: 'Al-Hajj' },
    { number: 23, arabic: 'المؤمنون', name: 'Al-Muminun', phonetic: 'Al-Mu\'minūn' },
    { number: 24, arabic: 'النور', name: 'An-Nur', phonetic: 'An-Nūr' },
    { number: 25, arabic: 'الفرقان', name: 'Al-Furqan', phonetic: 'Al-Furqān' },
    { number: 26, arabic: 'الشعراء', name: 'Ash-Shuara', phonetic: 'Ash-Shu\'arā\'' },
    { number: 27, arabic: 'النمل', name: 'An-Naml', phonetic: 'An-Naml' },
    { number: 28, arabic: 'القصص', name: 'Al-Qasas', phonetic: 'Al-Qaṣaṣ' },
    { number: 29, arabic: 'العنكبوت', name: 'Al-Ankabut', phonetic: 'Al-\'Ankabūt' },
    { number: 30, arabic: 'الروم', name: 'Ar-Rum', phonetic: 'Ar-Rūm' },
    { number: 31, arabic: 'لقمان', name: 'Luqman', phonetic: 'Luqmān' },
    { number: 32, arabic: 'السجدة', name: 'As-Sajda', phonetic: 'As-Sajdah' },
    { number: 33, arabic: 'الأحزاب', name: 'Al-Ahzab', phonetic: 'Al-Aḥzāb' },
    { number: 34, arabic: 'سبأ', name: 'Saba', phonetic: 'Saba\'' },
    { number: 35, arabic: 'فاطر', name: 'Fatir', phonetic: 'Fāṭir' },
    { number: 36, arabic: 'يس', name: 'Ya-Sin', phonetic: 'Yā-Sīn' },
    { number: 37, arabic: 'الصافات', name: 'As-Saffat', phonetic: 'Aṣ-Ṣāffāt' },
    { number: 38, arabic: 'ص', name: 'Sad', phonetic: 'Ṣād' },
    { number: 39, arabic: 'الزمر', name: 'Az-Zumar', phonetic: 'Az-Zumar' },
    { number: 40, arabic: 'غافر', name: 'Ghafir', phonetic: 'Ghāfir' },
    { number: 41, arabic: 'فصلت', name: 'Fussilat', phonetic: 'Fuṣṣilat' },
    { number: 42, arabic: 'الشورى', name: 'Ash-Shura', phonetic: 'Ash-Shūrā' },
    { number: 43, arabic: 'الزخرف', name: 'Az-Zukhruf', phonetic: 'Az-Zukhruf' },
    { number: 44, arabic: 'الدخان', name: 'Ad-Dukhan', phonetic: 'Ad-Dukhān' },
    { number: 45, arabic: 'الجاثية', name: 'Al-Jathiya', phonetic: 'Al-Jāthiyah' },
    { number: 46, arabic: 'الأحقاف', name: 'Al-Ahqaf', phonetic: 'Al-Aḥqāf' },
    { number: 47, arabic: 'محمد', name: 'Muhammad', phonetic: 'Muḥammad' },
    { number: 48, arabic: 'الفتح', name: 'Al-Fath', phonetic: 'Al-Fatḥ' },
    { number: 49, arabic: 'الحجرات', name: 'Al-Hujurat', phonetic: 'Al-Ḥujurāt' },
    { number: 50, arabic: 'ق', name: 'Qaf', phonetic: 'Qāf' },
    { number: 51, arabic: 'الذاريات', name: 'Adh-Dhariyat', phonetic: 'Adh-Dhāriyāt' },
    { number: 52, arabic: 'الطور', name: 'At-Tur', phonetic: 'Aṭ-Ṭūr' },
    { number: 53, arabic: 'النجم', name: 'An-Najm', phonetic: 'An-Najm' },
    { number: 54, arabic: 'القمر', name: 'Al-Qamar', phonetic: 'Al-Qamar' },
    { number: 55, arabic: 'الرحمن', name: 'Ar-Rahman', phonetic: 'Ar-Raḥmān' },
    { number: 56, arabic: 'الواقعة', name: 'Al-Waqia', phonetic: 'Al-Wāqi\'ah' },
    { number: 57, arabic: 'الحديد', name: 'Al-Hadid', phonetic: 'Al-Ḥadīd' },
    { number: 58, arabic: 'المجادلة', name: 'Al-Mujadila', phonetic: 'Al-Mujādilah' },
    { number: 59, arabic: 'الحشر', name: 'Al-Hashr', phonetic: 'Al-Ḥashr' },
    { number: 60, arabic: 'الممتحنة', name: 'Al-Mumtahina', phonetic: 'Al-Mumtaḥinah' },
    { number: 61, arabic: 'الصف', name: 'As-Saff', phonetic: 'Aṣ-Ṣaff' },
    { number: 62, arabic: 'الجمعة', name: 'Al-Jumua', phonetic: 'Al-Jumu\'ah' },
    { number: 63, arabic: 'المنافقون', name: 'Al-Munafiqun', phonetic: 'Al-Munāfiqūn' },
    { number: 64, arabic: 'التغابن', name: 'At-Taghabun', phonetic: 'At-Taghābun' },
    { number: 65, arabic: 'الطلاق', name: 'At-Talaq', phonetic: 'Aṭ-Ṭalāq' },
    { number: 66, arabic: 'التحريم', name: 'At-Tahrim', phonetic: 'At-Taḥrīm' },
    { number: 67, arabic: 'الملك', name: 'Al-Mulk', phonetic: 'Al-Mulk' },
    { number: 68, arabic: 'القلم', name: 'Al-Qalam', phonetic: 'Al-Qalam' },
    { number: 69, arabic: 'الحاقة', name: 'Al-Haqqah', phonetic: 'Al-Ḥāqqah' },
    { number: 70, arabic: 'المعارج', name: 'Al-Maarij', phonetic: 'Al-Ma\'ārij' },
    { number: 71, arabic: 'نوح', name: 'Nuh', phonetic: 'Nūḥ' },
    { number: 72, arabic: 'الجن', name: 'Al-Jinn', phonetic: 'Al-Jinn' },
    { number: 73, arabic: 'المزمل', name: 'Al-Muzzammil', phonetic: 'Al-Muzzammil' },
    { number: 74, arabic: 'المدثر', name: 'Al-Muddaththir', phonetic: 'Al-Muddaththir' },
    { number: 75, arabic: 'القيامة', name: 'Al-Qiyama', phonetic: 'Al-Qiyāmah' },
    { number: 76, arabic: 'الإنسان', name: 'Al-Insan', phonetic: 'Al-Insān' },
    { number: 77, arabic: 'المرسلات', name: 'Al-Mursalat', phonetic: 'Al-Mursalāt' },
    { number: 78, arabic: 'النبأ', name: 'An-Naba', phonetic: 'An-Naba\'' },
    { number: 79, arabic: 'النازعات', name: 'An-Naziat', phonetic: 'An-Nāzi\'āt' },
    { number: 80, arabic: 'عبس', name: 'Abasa', phonetic: '\'Abasa' },
    { number: 81, arabic: 'التكوير', name: 'At-Takwir', phonetic: 'At-Takwīr' },
    { number: 82, arabic: 'الإنفطار', name: 'Al-Infitar', phonetic: 'Al-Infiṭār' },
    { number: 83, arabic: 'المطففين', name: 'Al-Mutaffifin', phonetic: 'Al-Muṭaffifīn' },
    { number: 84, arabic: 'الإنشقاق', name: 'Al-Inshiqaq', phonetic: 'Al-Inshiqāq' },
    { number: 85, arabic: 'البروج', name: 'Al-Buruj', phonetic: 'Al-Burūj' },
    { number: 86, arabic: 'الطارق', name: 'At-Tariq', phonetic: 'Aṭ-Ṭāriq' },
    { number: 87, arabic: 'الأعلى', name: 'Al-Ala', phonetic: 'Al-A\'lā' },
    { number: 88, arabic: 'الغاشية', name: 'Al-Ghashiya', phonetic: 'Al-Ghāshiyah' },
    { number: 89, arabic: 'الفجر', name: 'Al-Fajr', phonetic: 'Al-Fajr' },
    { number: 90, arabic: 'البلد', name: 'Al-Balad', phonetic: 'Al-Balad' },
    { number: 91, arabic: 'الشمس', name: 'Ash-Shams', phonetic: 'Ash-Shams' },
    { number: 92, arabic: 'الليل', name: 'Al-Layl', phonetic: 'Al-Layl' },
    { number: 93, arabic: 'الضحى', name: 'Ad-Duha', phonetic: 'Aḍ-Ḍuḥā' },
    { number: 94, arabic: 'الشرح', name: 'Ash-Sharh', phonetic: 'Ash-Sharḥ' },
    { number: 95, arabic: 'التين', name: 'At-Tin', phonetic: 'At-Tīn' },
    { number: 96, arabic: 'العلق', name: 'Al-Alaq', phonetic: 'Al-\'Alaq' },
    { number: 97, arabic: 'القدر', name: 'Al-Qadr', phonetic: 'Al-Qadr' },
    { number: 98, arabic: 'البينة', name: 'Al-Bayyina', phonetic: 'Al-Bayyinah' },
    { number: 99, arabic: 'الزلزلة', name: 'Az-Zalzala', phonetic: 'Az-Zalzalah' },
    { number: 100, arabic: 'العاديات', name: 'Al-Adiyat', phonetic: 'Al-\'Ādiyāt' },
    { number: 101, arabic: 'القارعة', name: 'Al-Qaria', phonetic: 'Al-Qāri\'ah' },
    { number: 102, arabic: 'التكاثر', name: 'At-Takathur', phonetic: 'At-Takāthur' },
    { number: 103, arabic: 'العصر', name: 'Al-Asr', phonetic: 'Al-\'Aṣr' },
    { number: 104, arabic: 'الهمزة', name: 'Al-Humaza', phonetic: 'Al-Humazah' },
    { number: 105, arabic: 'الفيل', name: 'Al-Fil', phonetic: 'Al-Fīl' },
    { number: 106, arabic: 'قريش', name: 'Quraysh', phonetic: 'Quraysh' },
    { number: 107, arabic: 'الماعون', name: 'Al-Maun', phonetic: 'Al-Mā\'ūn' },
    { number: 108, arabic: 'الكوثر', name: 'Al-Kawthar', phonetic: 'Al-Kawthar' },
    { number: 109, arabic: 'الكافرون', name: 'Al-Kafirun', phonetic: 'Al-Kāfirūn' },
    { number: 110, arabic: 'النصر', name: 'An-Nasr', phonetic: 'An-Naṣr' },
    { number: 111, arabic: 'المسد', name: 'Al-Masad', phonetic: 'Al-Masad' },
    { number: 112, arabic: 'الإخلاص', name: 'Al-Ikhlas', phonetic: 'Al-Ikhlāṣ' },
    { number: 113, arabic: 'الفلق', name: 'Al-Falaq', phonetic: 'Al-Falaq' },
    { number: 114, arabic: 'الناس', name: 'An-Nas', phonetic: 'An-Nās' }
];

// Récitateur utilisé pour l'audio (Sheikh Abdul Basit Abdul Samad)
const RECITER_NAME = 'Sheikh Abdul Basit Abdul Samad';

// Construit l'URL audio mp3quran.net à partir du numéro de sourate.
function getAudioUrl(number) {
    return `https://server8.mp3quran.net/afs/${String(number).padStart(3, '0')}.mp3`;
}

// Crée l'élément DOM d'une sourate dans la liste.
function createSourateItem(sourate) {
    const item = document.createElement('div');
    item.className = 'sourate-item';
    item.addEventListener('click', () => openMedia(sourate.number));
    item.innerHTML = `
        <div class="sourate-number">${sourate.number}</div>
        <div class="sourate-info">
            <div class="sourate-arabic">${sourate.arabic}</div>
            <div class="sourate-name">${sourate.name}</div>
            <div class="sourate-phonetic">${sourate.phonetic}</div>
        </div>
    `;
    return item;
}

// Génère la liste complète des sourates dans le conteneur prévu.
function renderSourateList() {
    const list = document.getElementById('sourateList');
    if (!list) {
        return;
    }
    const fragment = document.createDocumentFragment();
    SOURATES.forEach((sourate) => fragment.appendChild(createSourateItem(sourate)));
    list.appendChild(fragment);
}

function openMedia(number) {
    const player = document.getElementById('mediaPlayer');
    const content = document.getElementById('mediaContent');
    const media = SOURATES.find((sourate) => sourate.number === Number(number));

    if (!media) {
        alert('Sourate non trouvée.');
        return;
    }

    const audioUrl = getAudioUrl(media.number);

    content.innerHTML = `
        <h3 style="color: #1b4332; margin-bottom: 15px;">
            🎧 Sourate ${media.number} - ${media.name}
        </h3>
        <p style="color: #2d6a4f; margin-bottom: 10px;">
            <strong>Récitateur :</strong> ${RECITER_NAME}
        </p>
        <audio controls autoplay style="width: 100%;">
            <source src="${audioUrl}" type="audio/mpeg">
            Votre navigateur ne supporte pas l'élément audio.
        </audio>
        <p style="margin-top: 10px; font-size: 0.9em; color: #666;">
            💡 Astuce : Vous pouvez contrôler la lecture, ajuster le volume et télécharger l'audio.
        </p>
    `;

    player.classList.add('active');
    setTimeout(() => {
        player.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
}

function closeMedia() {
    const player = document.getElementById('mediaPlayer');
    player.classList.remove('active');

    const content = document.getElementById('mediaContent');
    content.innerHTML = '';
}

// Fermer avec la touche Escape
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeMedia();
    }
});

// Générer la liste des sourates au chargement de la page
document.addEventListener('DOMContentLoaded', renderSourateList);

// Message de démarrage
console.log('✅ Script chargé avec succès!');
console.log('🎵 API audio configurée : mp3quran.net (Abdul Basit)');
console.log('📖 Nombre de sourates disponibles:', SOURATES.length);
