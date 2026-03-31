// Initialize Tone.js
const synth = new Tone.Synth({
    oscillator: { type: 'triangle' },
    envelope: {
        attack: 0.005,
        decay: 0.1,
        sustain: 0.3,
        release: 0.5
    }
}).toDestination();

// Set initial volume
synth.volume.value = -10;

// Note frequencies mapping
const noteMap = {
    'C3': 'C3', 'C#3': 'C#3', 'D3': 'D3', 'D#3': 'D#3', 'E3': 'E3',
    'F3': 'F3', 'F#3': 'F#3', 'G3': 'G3', 'G#3': 'G#3', 'A3': 'A3', 'A#3': 'A#3', 'B3': 'B3',
    'C4': 'C4', 'C#4': 'C#4', 'D4': 'D4', 'D#4': 'D#4', 'E4': 'E4',
    'F4': 'F4', 'F#4': 'F#4', 'G4': 'G4', 'G#4': 'G#4', 'A4': 'A4', 'A#4': 'A#4', 'B4': 'B4',
    'C5': 'C5', 'C#5': 'C#5', 'D5': 'D5', 'D#5': 'D#5', 'E5': 'E5',
    'F5': 'F5', 'F#5': 'F#5', 'G5': 'G5', 'G#5': 'G#5', 'A5': 'A5', 'A#5': 'A#5', 'B5': 'B5',
    'C6': 'C6', 'C#6': 'C#6', 'D6': 'D6', 'D#6': 'D#6', 'E6': 'E6',
    'F6': 'F6', 'F#6': 'F#6', 'G6': 'G6', 'G#6': 'G#6', 'A6': 'A6', 'A#6': 'A#6', 'B6': 'B6'
};

// Full QWERTY Keyboard mapping (All typing keys to piano notes)
// Top row: Q, W, E, R, T, Y, U, I, O, P (Octave 3-4)
// Home row: A, S, D, F, G, H, J, K, L, ; (Octave 4-5)
// Bottom row: Z, X, C, V, B, N, M (Octave 5-6)
// Space bar: B6
// Shift combinations for sharp notes
const keyboardMap = {
    // Top row - QWERTY (Octave 3-4)
    'q': 'C3', 'w': 'D3', 'e': 'E3', 'r': 'F3', 't': 'G3', 
    'y': 'A3', 'u': 'B3', 'i': 'C4', 'o': 'D4', 'p': 'E4',
    
    // Home row - ASDFGH... (Octave 4-5)
    'a': 'F4', 's': 'G4', 'd': 'A4', 'f': 'B4', 'g': 'C5',
    'h': 'D5', 'j': 'E5', 'k': 'F5', 'l': 'G5', ';': 'A5',
    
    // Bottom row - ZXCVBNM (Octave 5-6)
    'z': 'B5', 'x': 'C6', 'c': 'D6', 'v': 'E6', 'b': 'F6',
    'n': 'G6', 'm': 'A6',
    
    // Space bar
    ' ': 'B6',
    
    // Top row - QWERTY with Shift (Sharp notes)
    'Q': 'C#3', 'W': 'D#3', 'E': 'F#3', 'R': 'G#3', 'T': 'A#3',
    'Y': 'A#3', 'U': 'C#4', 'I': 'C#4', 'O': 'D#4', 'P': 'F#4',
    
    // Home row with Shift (Sharp notes)
    'A': 'F#4', 'S': 'G#4', 'D': 'A#4', 'F': 'C#5', 'G': 'C#5',
    'H': 'D#5', 'J': 'F#5', 'K': 'F#5', 'L': 'G#5', ':': 'A#5',
    
    // Bottom row with Shift (Sharp notes)
    'Z': 'C#6', 'X': 'D#6', 'C': 'D#6', 'V': 'F#6', 'B': 'F#6',
    'N': 'G#6', 'M': 'A#6'
};

// Get all keys
const keys = document.querySelectorAll('.key');

// Create ripple effect
function createRipple(e) {
    const rect = e.getBoundingClientRect();
    const containerRect = document.querySelector('.piano-keys').getBoundingClientRect();
    
    const ripple = document.createElement('div');
    ripple.className = 'ripple-effect';
    ripple.style.left = (e.offsetLeft + e.offsetWidth / 2) + 'px';
    ripple.style.top = (e.offsetTop + e.offsetHeight / 2) + 'px';
    ripple.style.transform = 'translate(-50%, -50%)';
    
    e.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 800);
}

// Display floating note
function showNoteDisplay(note, x, y) {
    const noteDisplay = document.createElement('div');
    noteDisplay.className = 'note-display';
    noteDisplay.textContent = note;
    noteDisplay.style.left = x + 'px';
    noteDisplay.style.top = y + 'px';
    
    document.body.appendChild(noteDisplay);
    
    setTimeout(() => noteDisplay.remove(), 800);
}

// Play note function with effects
function playNote(note, key) {
    // Trigger attack and release
    synth.triggerAttackRelease(note, '0.5');
    
    // Visual feedback
    const pianoKey = document.querySelector(`[data-note="${note}"]`);
    if (pianoKey) {
        // Add active state
        pianoKey.classList.add('active');
        
        // Add glow effect
        pianoKey.classList.add('glow');
        
        // Add pulse effect
        pianoKey.classList.add('pulse');
        
        // Create ripple effect
        createRipple(pianoKey);
        
        // Show floating note display
        const rect = pianoKey.getBoundingClientRect();
        showNoteDisplay(note, rect.left + rect.width / 2, rect.top - 30);
        
        // Remove effects after animation
        setTimeout(() => {
            pianoKey.classList.remove('active');
            pianoKey.classList.remove('glow');
            pianoKey.classList.remove('pulse');
        }, 600);
    }
}

// Add click listeners to all keys
keys.forEach(key => {
    key.addEventListener('click', () => {
        const note = key.getAttribute('data-note');
        playNote(note, key);
    });

    // Hover effect
    key.addEventListener('mousedown', () => {
        key.classList.add('active');
    });

    key.addEventListener('mouseup', () => {
        setTimeout(() => {
            key.classList.remove('active');
        }, 100);
    });

    key.addEventListener('mouseleave', () => {
        key.classList.remove('active');
    });
});

// Keyboard input
const pressedKeys = new Set();

document.addEventListener('keydown', (e) => {
    // Get the actual key character (considering shift)
    let key = e.key;
    
    // Handle space bar specially
    if (key === ' ') {
        e.preventDefault();
        if (keyboardMap[' '] && !pressedKeys.has(' ')) {
            pressedKeys.add(' ');
            const note = keyboardMap[' '];
            playNote(note, null);
        }
        return;
    }
    
    key = e.key.toLowerCase();
    
    // For shift + key combinations, use the uppercase letter
    if (e.shiftKey && /[a-z;]/.test(key)) {
        key = e.key; // Use the shift version
    }
    
    if (keyboardMap[key] && !pressedKeys.has(key)) {
        pressedKeys.add(key);
        const note = keyboardMap[key];
        playNote(note, null);
    }
});

document.addEventListener('keyup', (e) => {
    // Handle space bar
    if (e.key === ' ') {
        pressedKeys.delete(' ');
        return;
    }
    
    let key = e.key.toLowerCase();
    
    // For shift + key combinations, use the uppercase letter
    if (e.shiftKey && /[a-z;]/.test(key)) {
        key = e.key; // Use the shift version
    }
    
    pressedKeys.delete(key);
});

// Volume control
const volumeSlider = document.getElementById('volumeSlider');
const volumeBtn = document.getElementById('volumeBtn');

volumeSlider.addEventListener('input', (e) => {
    const volume = parseInt(e.target.value);
    // Convert 0-100 to -Infinity to 0 dB
    const dbVolume = (volume / 100) * 20 - 20;
    synth.volume.value = dbVolume;
    
    // Update button text
    updateVolumeIndicator(volume);
});

function updateVolumeIndicator(volume) {
    if (volume === 0) {
        volumeBtn.textContent = '🔇 Mute';
    } else if (volume < 33) {
        volumeBtn.textContent = '🔈 Quiet';
    } else if (volume < 66) {
        volumeBtn.textContent = '🔊 Normal';
    } else {
        volumeBtn.textContent = '🔉 Loud';
    }
}

// Initialize volume indicator
updateVolumeIndicator(50);

// Mute/Unmute
volumeBtn.addEventListener('click', () => {
    if (synth.volume.value > -Infinity) {
        synth.volume.value = -Infinity;
        volumeBtn.textContent = '🔇 Mute';
    } else {
        synth.volume.value = (parseInt(volumeSlider.value) / 100) * 20 - 20;
        updateVolumeIndicator(parseInt(volumeSlider.value));
    }
});

// Prevent text selection
document.documentElement.style.userSelect = 'none';

// Log ready state
console.log('🎹 Piano is ready! Use 10-finger keyboard layout:');
console.log('Left Hand (Octave 3): A, S, D, F, G');
console.log('Right Hand (Octave 3-4): H, J, K, L, ;');
console.log('Shift + Key for Sharp Notes (C#, D#, F#, G#, A#)');
console.log('📊 Volume control: Use slider or click volume button.');