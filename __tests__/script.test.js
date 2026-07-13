const { mediaLinks, openMedia, closeMedia } = require('../script.js');

function setupDom() {
  document.body.innerHTML = `
    <div id="mediaPlayer" class="media-player">
      <button class="close-btn" onclick="closeMedia()">✖ Fermer</button>
      <div id="mediaContent"></div>
    </div>
  `;
  // jsdom n'implémente pas scrollIntoView
  Element.prototype.scrollIntoView = jest.fn();
}

beforeEach(() => {
  setupDom();
  jest.useFakeTimers();
  jest.spyOn(window, 'alert').mockImplementation(() => {});
});

afterEach(() => {
  jest.runOnlyPendingTimers();
  jest.useRealTimers();
  jest.restoreAllMocks();
});

describe('mediaLinks', () => {
  test('contient les 114 sourates', () => {
    expect(Object.keys(mediaLinks)).toHaveLength(114);
  });

  test('chaque entrée a un numéro et un nom valides', () => {
    Object.entries(mediaLinks).forEach(([key, sourate]) => {
      expect(key).toMatch(/^sourate\d+$/);
      expect(typeof sourate.number).toBe('number');
      expect(typeof sourate.name).toBe('string');
      expect(sourate.name.length).toBeGreaterThan(0);
    });
  });

  test('les numéros sont uniques et vont de 1 à 114', () => {
    const numbers = Object.values(mediaLinks).map((s) => s.number).sort((a, b) => a - b);
    expect(numbers[0]).toBe(1);
    expect(numbers[numbers.length - 1]).toBe(114);
    expect(new Set(numbers).size).toBe(114);
  });

  test('la clé sourateN correspond au numéro N', () => {
    Object.entries(mediaLinks).forEach(([key, sourate]) => {
      expect(key).toBe(`sourate${sourate.number}`);
    });
  });
});

describe('openMedia', () => {
  test('active le lecteur et affiche le nom de la sourate', () => {
    openMedia('sourate1');
    const player = document.getElementById('mediaPlayer');
    const content = document.getElementById('mediaContent');
    expect(player.classList.contains('active')).toBe(true);
    expect(content.innerHTML).toContain('Al-Fatiha');
    expect(content.innerHTML).toContain('Sourate 1');
  });

  test("génère une URL audio avec un numéro sur 3 chiffres", () => {
    openMedia('sourate1');
    const source = document.querySelector('#mediaContent audio source');
    expect(source).not.toBeNull();
    expect(source.getAttribute('src')).toBe('https://server8.mp3quran.net/afs/001.mp3');
  });

  test('formate correctement le numéro pour une sourate à 3 chiffres', () => {
    openMedia('sourate114');
    const source = document.querySelector('#mediaContent audio source');
    expect(source.getAttribute('src')).toBe('https://server8.mp3quran.net/afs/114.mp3');
  });

  test('appelle scrollIntoView après le délai', () => {
    openMedia('sourate2');
    const player = document.getElementById('mediaPlayer');
    expect(player.scrollIntoView).not.toHaveBeenCalled();
    jest.advanceTimersByTime(100);
    expect(player.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'center' });
  });

  test('alerte et ne modifie pas le lecteur pour un id inconnu', () => {
    openMedia('sourate999');
    const player = document.getElementById('mediaPlayer');
    const content = document.getElementById('mediaContent');
    expect(window.alert).toHaveBeenCalledWith('Sourate non trouvée.');
    expect(player.classList.contains('active')).toBe(false);
    expect(content.innerHTML).toBe('');
  });
});

describe('closeMedia', () => {
  test('désactive le lecteur et vide le contenu', () => {
    openMedia('sourate1');
    closeMedia();
    const player = document.getElementById('mediaPlayer');
    const content = document.getElementById('mediaContent');
    expect(player.classList.contains('active')).toBe(false);
    expect(content.innerHTML).toBe('');
  });
});

describe('touche Escape', () => {
  test('ferme le lecteur quand on appuie sur Escape', () => {
    openMedia('sourate1');
    const player = document.getElementById('mediaPlayer');
    expect(player.classList.contains('active')).toBe(true);
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(player.classList.contains('active')).toBe(false);
  });

  test('ne ferme pas le lecteur pour une autre touche', () => {
    openMedia('sourate1');
    const player = document.getElementById('mediaPlayer');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(player.classList.contains('active')).toBe(true);
  });
});
