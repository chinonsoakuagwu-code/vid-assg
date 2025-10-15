// --- CORE ELEMENTS ---
const audio = document.getElementById('myAudio');
const audioPlayPauseButton = document.getElementById('audioPlayPauseButton');
const audioVolumeSlider = document.getElementById('audioVolumeSlider');
const audioProgressBar = document.getElementById('audioProgressBar');
const audioProgressContainer = document.querySelector('.audio-progress-container');
const audioMuteButton = document.getElementById('audioMuteButton');
const audioCurrentTimeDisplay = document.getElementById('audioCurrentTime');
const audioDurationDisplay = document.getElementById('audioDuration');
const audioTrackTitle = document.getElementById('audioTrackTitle');
const next = document.getElementById("nextbtn")

// Helper function to format time (0:00)
const formatTime = seconds => {
    const minutes = Math.floor(seconds / 60);
    const s = String(Math.floor(seconds % 60)).padStart(2, '0');
    return `${minutes}:${s}`;
};

// Function to update the volume/mute icon
const updateVolumeInterface = () => {
    const isMuted = audio.muted || audio.volume === 0;
    audioMuteButton.innerHTML = isMuted 
        ? '<i class="fas fa-volume-mute"></i>' 
        : '<i class="fas fa-volume-up"></i>';
};

// Function to toggle play/pause
const toggleAudioPlayPause = () => {
    const isPlaying = !audio.paused && !audio.ended;
    
    if (isPlaying) {
        audio.pause();
        audioPlayPauseButton.innerHTML = '<i class="fas fa-play"></i>';
    } else {
        audio.play().catch(e => console.error("Audio play failed:", e));
        audioPlayPauseButton.innerHTML = '<i class="fas fa-pause"></i>';
    }
};


// Toggle Play/Pause
audioPlayPauseButton.addEventListener('click', toggleAudioPlayPause);

// Mute and Volume control
audioVolumeSlider.addEventListener('input', () => {
    audio.volume = audioVolumeSlider.value;
    audio.muted = (audio.volume === 0);
    updateVolumeInterface();
});

// Mute button toggle
audioMuteButton.addEventListener('click', () => {
    audio.muted = !audio.muted;
    updateVolumeInterface();
});

// Time and Progress update
audio.addEventListener('loadedmetadata', () => {
    audioDurationDisplay.textContent = formatTime(audio.duration);
    audioTrackTitle.textContent = "24k Magic (Ready)";
    updateVolumeInterface();
});

audio.addEventListener('timeupdate', () => {
    if (isNaN(audio.duration)) return;
    audioProgressBar.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
    audioCurrentTimeDisplay.textContent = formatTime(audio.currentTime);
});

audio.addEventListener('ended', () => {
    audioPlayPauseButton.innerHTML = '<i class="fas fa-redo"></i>';
});

// Seeking (Clicking the progress bar)
audioProgressContainer.addEventListener('click', (e) => {
    if (isNaN(audio.duration)) return;
    const clickPosition = e.offsetX;
    const seekTime = (clickPosition / audioProgressContainer.offsetWidth) * audio.duration;
    audio.currentTime = seekTime;
    if (audio.paused) toggleAudioPlayPause();
});

/*const trackdata = [
    {
        title: "24k Magic",
        src: "/audioimage files/24K Magic.mp3",
    },
    {
        title: "Trust by NF",
        src: "NF_-_TRUST_Ft_Tech_N9ne_CeeNaija.com_.mp3",
    },
    
    {
        title: "IS it",
        src: "Tyla-IS-IT-(Macknaija.com).mp3"
    },
];
*/

// --- INITIALIZATION ---
window.onload = () => {
    audioVolumeSlider.value = audio.volume;
};