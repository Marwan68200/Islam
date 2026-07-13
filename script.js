// Configuration des sourates avec l'API EveryAyah.com (Abdul Basit)
// Cette API est gratuite, stable et ne nécessite aucune clé
const mediaLinks = {
    sourate1: { number: 1, name: 'Al-Fatiha' },
    sourate2: { number: 2, name: 'Al-Baqara' },
    sourate3: { number: 3, name: 'Al-Imran' },
    sourate4: { number: 4, name: 'An-Nisa' },
    sourate5: { number: 5, name: 'Al-Maida' },
    sourate6: { number: 6, name: 'Al-Anam' },
    sourate7: { number: 7, name: 'Al-Araf' },
    sourate8: { number: 8, name: 'Al-Anfal' },
    sourate9: { number: 9, name: 'At-Tawba' },
    sourate10: { number: 10, name: 'Yunus' },
    sourate11: { number: 11, name: 'Hud' },
    sourate12: { number: 12, name: 'Yusuf' },
    sourate13: { number: 13, name: 'Ar-Rad' },
    sourate14: { number: 14, name: 'Ibrahim' },
    sourate15: { number: 15, name: 'Al-Hijr' },
    sourate16: { number: 16, name: 'An-Nahl' },
    sourate17: { number: 17, name: 'Al-Isra' },
    sourate18: { number: 18, name: 'Al-Kahf' },
    sourate19: { number: 19, name: 'Maryam' },
    sourate20: { number: 20, name: 'Ta-Ha' },
    sourate21: { number: 21, name: 'Al-Anbiya' },
    sourate22: { number: 22, name: 'Al-Hajj' },
    sourate23: { number: 23, name: 'Al-Muminun' },
    sourate24: { number: 24, name: 'An-Nur' },
    sourate25: { number: 25, name: 'Al-Furqan' },
    sourate26: { number: 26, name: 'Ash-Shuara' },
    sourate27: { number: 27, name: 'An-Naml' },
    sourate28: { number: 28, name: 'Al-Qasas' },
    sourate29: { number: 29, name: 'Al-Ankabut' },
    sourate30: { number: 30, name: 'Ar-Rum' },
    sourate31: { number: 31, name: 'Luqman' },
    sourate32: { number: 32, name: 'As-Sajda' },
    sourate33: { number: 33, name: 'Al-Ahzab' },
    sourate34: { number: 34, name: 'Saba' },
    sourate35: { number: 35, name: 'Fatir' },
    sourate36: { number: 36, name: 'Ya-Sin' },
    sourate37: { number: 37, name: 'As-Saffat' },
    sourate38: { number: 38, name: 'Sad' },
    sourate39: { number: 39, name: 'Az-Zumar' },
    sourate40: { number: 40, name: 'Ghafir' },
    sourate41: { number: 41, name: 'Fussilat' },
    sourate42: { number: 42, name: 'Ash-Shura' },
    sourate43: { number: 43, name: 'Az-Zukhruf' },
    sourate44: { number: 44, name: 'Ad-Dukhan' },
    sourate45: { number: 45, name: 'Al-Jathiya' },
    sourate46: { number: 46, name: 'Al-Ahqaf' },
    sourate47: { number: 47, name: 'Muhammad' },
    sourate48: { number: 48, name: 'Al-Fath' },
    sourate49: { number: 49, name: 'Al-Hujurat' },
    sourate50: { number: 50, name: 'Qaf' },
    sourate51: { number: 51, name: 'Adh-Dhariyat' },
    sourate52: { number: 52, name: 'At-Tur' },
    sourate53: { number: 53, name: 'An-Najm' },
    sourate54: { number: 54, name: 'Al-Qamar' },
    sourate55: { number: 55, name: 'Ar-Rahman' },
    sourate56: { number: 56, name: 'Al-Waqia' },
    sourate57: { number: 57, name: 'Al-Hadid' },
    sourate58: { number: 58, name: 'Al-Mujadila' },
    sourate59: { number: 59, name: 'Al-Hashr' },
    sourate60: { number: 60, name: 'Al-Mumtahina' },
    sourate61: { number: 61, name: 'As-Saff' },
    sourate62: { number: 62, name: 'Al-Jumua' },
    sourate63: { number: 63, name: 'Al-Munafiqun' },
    sourate64: { number: 64, name: 'At-Taghabun' },
    sourate65: { number: 65, name: 'At-Talaq' },
    sourate66: { number: 66, name: 'At-Tahrim' },
    sourate67: { number: 67, name: 'Al-Mulk' },
    sourate68: { number: 68, name: 'Al-Qalam' },
    sourate69: { number: 69, name: 'Al-Haqqah' },
    sourate70: { number: 70, name: 'Al-Maarij' },
    sourate71: { number: 71, name: 'Nuh' },
    sourate72: { number: 72, name: 'Al-Jinn' },
    sourate73: { number: 73, name: 'Al-Muzzammil' },
    sourate74: { number: 74, name: 'Al-Muddaththir' },
    sourate75: { number: 75, name: 'Al-Qiyama' },
    sourate76: { number: 76, name: 'Al-Insan' },
    sourate77: { number: 77, name: 'Al-Mursalat' },
    sourate78: { number: 78, name: 'An-Naba' },
    sourate79: { number: 79, name: 'An-Naziat' },
    sourate80: { number: 80, name: 'Abasa' },
    sourate81: { number: 81, name: 'At-Takwir' },
    sourate82: { number: 82, name: 'Al-Infitar' },
    sourate83: { number: 83, name: 'Al-Mutaffifin' },
    sourate84: { number: 84, name: 'Al-Inshiqaq' },
    sourate85: { number: 85, name: 'Al-Buruj' },
    sourate86: { number: 86, name: 'At-Tariq' },
    sourate87: { number: 87, name: 'Al-Ala' },
    sourate88: { number: 88, name: 'Al-Ghashiya' },
    sourate89: { number: 89, name: 'Al-Fajr' },
    sourate90: { number: 90, name: 'Al-Balad' },
    sourate91: { number: 91, name: 'Ash-Shams' },
    sourate92: { number: 92, name: 'Al-Layl' },
    sourate93: { number: 93, name: 'Ad-Duha' },
    sourate94: { number: 94, name: 'Ash-Sharh' },
    sourate95: { number: 95, name: 'At-Tin' },
    sourate96: { number: 96, name: 'Al-Alaq' },
    sourate97: { number: 97, name: 'Al-Qadr' },
    sourate98: { number: 98, name: 'Al-Bayyina' },
    sourate99: { number: 99, name: 'Az-Zalzala' },
    sourate100: { number: 100, name: 'Al-Adiyat' },
    sourate101: { number: 101, name: 'Al-Qaria' },
    sourate102: { number: 102, name: 'At-Takathur' },
    sourate103: { number: 103, name: 'Al-Asr' },
    sourate104: { number: 104, name: 'Al-Humaza' },
    sourate105: { number: 105, name: 'Al-Fil' },
    sourate106: { number: 106, name: 'Quraysh' },
    sourate107: { number: 107, name: 'Al-Maun' },
    sourate108: { number: 108, name: 'Al-Kawthar' },
    sourate109: { number: 109, name: 'Al-Kafirun' },
    sourate110: { number: 110, name: 'An-Nasr' },
    sourate111: { number: 111, name: 'Al-Masad' },
    sourate112: { number: 112, name: 'Al-Ikhlas' },
    sourate113: { number: 113, name: 'Al-Falaq' },
    sourate114: { number: 114, name: 'An-Nas' }
};

function getRequiredElement(id) {
    const element = document.getElementById(id);

    if (!element) {
        throw new Error(`Élément requis introuvable : #${id}`);
    }

    return element;
}

function clearMediaStatus() {
    const status = getRequiredElement('mediaStatus');
    status.textContent = '';
    status.classList.remove('error');
    status.hidden = true;
}

function reportMediaError(message, error) {
    const status = getRequiredElement('mediaStatus');
    status.textContent = message;
    status.classList.add('error');
    status.hidden = false;
    console.error(message, error);
}

function openMedia(mediaId) {
    const player = getRequiredElement('mediaPlayer');
    const content = getRequiredElement('mediaContent');
    const media = mediaLinks[mediaId];

    if (!media) {
        const error = new RangeError(`Sourate inconnue : ${mediaId}`);
        player.classList.add('active');
        reportMediaError('Cette sourate est introuvable. Veuillez réessayer.', error);
        throw error;
    }

    clearMediaStatus();

    // URL de l'API avec Abdul Basit (récitateur reconnu)
    // Format: https://server8.mp3quran.net/afs/[numéro de sourate avec 3 chiffres].mp3
    const audioUrl = `https://server8.mp3quran.net/afs/${String(media.number).padStart(3, '0')}.mp3`;

    content.innerHTML = `
        <h3 style="color: #1b4332; margin-bottom: 15px;">
            🎧 Sourate ${media.number} - ${media.name}
        </h3>
        <p style="color: #2d6a4f; margin-bottom: 10px;">
            <strong>Récitateur :</strong> Sheikh Abdul Basit Abdul Samad
        </p>
        <audio controls autoplay style="width: 100%;">
            <source src="${audioUrl}" type="audio/mpeg">
            Votre navigateur ne supporte pas l'élément audio.
        </audio>
        <p style="margin-top: 10px; font-size: 0.9em; color: #666;">
            💡 Astuce : Vous pouvez contrôler la lecture, ajuster le volume et télécharger l'audio.
        </p>
    `;

    const audio = content.querySelector('audio');

    if (!audio) {
        throw new Error('Le lecteur audio n’a pas pu être créé.');
    }

    audio.addEventListener('error', function() {
        const error = new Error(
            `Échec du chargement audio pour la sourate ${media.number} (code ${audio.error?.code ?? 'inconnu'}).`
        );
        reportMediaError(
            'Impossible de charger l’audio. Vérifiez votre connexion puis réessayez.',
            error
        );
    }, { once: true });

    audio.addEventListener('canplay', clearMediaStatus, { once: true });

    player.classList.add('active');

    const playback = audio.play();

    if (playback) {
        playback.catch(function(error) {
            reportMediaError(
                'La lecture automatique a été bloquée. Utilisez le bouton de lecture.',
                error
            );
        });
    }

    setTimeout(() => {
        if (player.classList.contains('active')) {
            player.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }, 100);
}

function closeMedia() {
    const player = getRequiredElement('mediaPlayer');
    const content = getRequiredElement('mediaContent');
    const audio = content.querySelector('audio');

    if (audio) {
        audio.pause();
    }

    player.classList.remove('active');
    content.innerHTML = '';
    clearMediaStatus();
}

// Fermer avec la touche Escape
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeMedia();
    }
});

// Message de démarrage
console.log('✅ Script chargé avec succès!');
console.log('🎵 API audio configurée : EveryAyah.com (Abdul Basit)');
console.log('📖 Nombre de sourates disponibles:', Object.keys(mediaLinks).length);