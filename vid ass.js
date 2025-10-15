// 1. DOM Elements
const video = document.getElementById('myVideo');
const playOverlay = document.getElementById('playOverlay'); 
const centerPlayButton = playOverlay.querySelector('.center-play-button');
const playPauseButton = document.getElementById('playPauseButton');
const playIcon = playPauseButton.querySelector('.icon play-icon');
const pauseIcon = playPauseButton.querySelector('.icon pause-icon');
const muteButton = document.getElementById('muteButton');
const volumeSlider = document.getElementById('volumeSlider');
const volumeLevel = document.getElementById('volumeLevel');
const playlistContainer = document.getElementById('playlist');
const progressBar = document.getElementById('progressBar'); 




// Video Playlist Data
   const playlistData = [
    // Video 1
    { 
        title: 'Rick and Morty Episode 1:', 
        src: '/audioimage files/Rick_and_Morty_360P_S01_EP03.mp4', 
        
    },
    // Video 2
    { 
        title: 'Rick and morty Episode 2', 
        src: '/audioimage files/Rick_and_Morty_360P_S01_EP04.mp4', 
        
    },
    // Video 3 (Note: This path is the same as the first video)
    { 
        title: 'Rick and morty Episode 3:', 
        src: '/audioimage files/Rick_and_Morty_360P_S01_EP09.mp4', 
        
    },
];

let currentVideoIndex = 0;

// Function to load and play a specific video
function loadVideo(index) {
    document.querySelectorAll('.video-item').forEach(item => {
        item.classList.remove('active');
    });

    const videoData = playlistData[index];
    video.src = videoData.src;
    video.poster = videoData.poster;
    currentVideoIndex = index;
    
    document.getElementById(`video-item-${index}`).classList.add('active');

    video.load();
    video.play();
    
    // Hide the overlay when video starts playing
    playOverlay.style.display = 'none';
    // Update internal play/pause state
    playIcon.style.display = 'none';
    pauseIcon.style.display = 'inline-block';
}

// Function to dynamically build the playlist
function buildPlaylist() {
    playlistData.forEach((data, index) => {
        const item = document.createElement('div');
        item.className = 'video-item';
        item.id = `video-item-${index}`;
        item.setAttribute('data-index', index);
        
        item.innerHTML = `
            <span class="video-item-title">${data.title}</span>
        `;
        
        item.addEventListener('click', () => {
            loadVideo(index);
        });
        
        playlistContainer.appendChild(item);
    });

    document.getElementById(`video-item-${currentVideoIndex}`).classList.add('active');
    video.src = playlistData[currentVideoIndex].src;
    video.poster = playlistData[currentVideoIndex].poster;
}

// --- Player Control Logic ---

// Central Play Button Click
centerPlayButton.addEventListener('click', () => {
    if (video.paused || video.ended) {
        video.play();
    } else {
        video.pause
    }
});

// Video Events:
video.addEventListener('play', () => {
    playOverlay.style.display = 'none';
});

video.addEventListener('pause', () => {
    // Only show overlay if video is paused manually, not just buffering etc.
    if (!video.ended) {
        playOverlay.style.display = 'flex';
        // Make sure only the play icon is shown in the center button
        centerPlayButton.querySelector('.fa-play').style.display = 'inline-block';
        centerPlayButton.querySelector('.fa-pause').style.display = 'none';
       
    }
});

video.addEventListener('click', () =>{
    if (video.paused){
        video.play();
    } else {
        video.pause();
    }
});

video.addEventListener('ended', () => {
    playOverlay.style.display = 'flex'; // Show overlay when video ends
    // You might want to automatically load the next video here or reset.
});


// Mute/Unmute Functionality
const muteIcon = muteButton.querySelector('.mute-icon');
const unmuteIcon = muteButton.querySelector('.unmute-icon');

muteButton.addEventListener('click', () => {
    video.muted = !video.muted;
    if (video.muted) {
        muteIcon.style.display = 'none';
        unmuteIcon.style.display = 'inline-block';
    } else {
        muteIcon.style.display = 'inline-block';
        unmuteIcon.style.display = 'none';
    }
});

// Volume Control Functionality
volumeSlider.addEventListener('input', () => {
    video.volume = volumeSlider.value;
    const percentage = Math.round(video.volume * 100);
    volumeLevel.textContent = `${percentage}%`;
    
    // Update mute icon based on volume level
    if (video.volume === 0) {
        muteIcon.style.display = 'none';
        unmuteIcon.style.display = 'inline-block';
        video.muted = true;
    } else {
        muteIcon.style.display = 'inline-block';
        unmuteIcon.style.display = 'none';
        video.muted = false; // Ensure video is unmuted if volume > 0
    }
});

// Progress Bar functionality
video.addEventListener('timeupdate', () => {
    const progress = (video.currentTime / video.duration) * 100;
    progressBar.style.width = `${progress}%`;
});


// Initialize on load
buildPlaylist();
volumeLevel.textContent = `${Math.round(video.volume * 100)}%`;
muteIcon.style.display = 'inline-block'; // Ensure initial mute icon is correct
unmuteIcon.style.display = 'none';
playOverlay.style.display = 'flex'; // Ensure play overlay is visible on initial load

