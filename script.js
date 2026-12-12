
// ========================================
// SONGS PLAYLIST
// ========================================


const songs = [
    {
        title: "SoundHelix Song 1",
        artist: "SoundHelix",
        cover: "assets/images/cover1.jpg",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        title: "SoundHelix Song 2",
        artist: "SoundHelix",
        cover: "assets/images/cover1.jpg",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        title: "SoundHelix Song 3",
        artist: "SoundHelix",
        cover: "assets/images/cover1.jpg",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    },
    {
        title: "SoundHelix Song 4",
        artist: "SoundHelix",
        cover: "assets/images/cover1.jpg",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
    },
    {
        title: "SoundHelix Song 5",
        artist: "SoundHelix",
        cover: "assets/images/cover1.jpg",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
    },
    {
        title: "SoundHelix Song 6",
        artist: "SoundHelix",
        cover: "assets/images/cover1.jpg",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
    },
    {
        title: "SoundHelix Song 7",
        artist: "SoundHelix",
        cover: "assets/images/cover1.jpg",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"
    }
];



// ========================================
// HTML ELEMENTS
// ========================================

const audio = document.getElementById("audioPlayer");

const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const currentTitle = document.getElementById("currentTitle");
const currentArtist = document.getElementById("currentArtist");
const currentCover = document.getElementById("currentCover");

const progressBar = document.getElementById("progressBar");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");
const volumeBar = document.getElementById("volumeBar");

const songList = document.getElementById("songList");
const favoriteList = document.getElementById("favoriteList");

const searchInput = document.getElementById("searchInput");

const featuredPlay = document.getElementById("featuredPlay");


// ========================================
// VARIABLES
// ========================================

let songIndex = 0;

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

let isPlaying = false;


// ========================================
// RENDER MAIN PLAYLIST
// ========================================

function renderSongs() {

    songList.innerHTML = "";

    if (!songs.length) {

        songList.innerHTML = `
            <div class="empty-playlist">
                <i class="fa-solid fa-music"></i>
                <h3>Your playlist is waiting</h3>
                <p>Your favorite tracks will appear here.</p>
            </div>
        `;

        return;
    }

    songs.forEach((song, index) => {

        const card = document.createElement("div");

        card.className = "song-card";

        card.innerHTML = `
            <img src="${song.cover}" alt="${song.title}">
            <h4>${song.title}</h4>
            <p>${song.artist}</p>

            <i class="fa-${favorites.includes(index) ? "solid" : "regular"} fa-heart favorite-heart"></i>
        `;

        // Favorite button

        card.querySelector(".favorite-heart").addEventListener("click", (event) => {

            event.stopPropagation();

            toggleFavorite(index);

        });

        // Play selected song

        card.addEventListener("click", () => {

            songIndex = index;

            loadSong(songIndex);

            playSong();

        });

        songList.appendChild(card);

    });

}


// ========================================
// SEARCH SONGS
// ========================================

searchInput.addEventListener("input", () => {

    const searchText = searchInput.value.toLowerCase().trim();

    const filteredSongs = songs.filter(song =>

        song.title.toLowerCase().includes(searchText) ||

        song.artist.toLowerCase().includes(searchText)

    );

    renderFilteredSongs(filteredSongs);

});


// ========================================
// SAVE FAVORITES
// ========================================

function saveFavorites() {

    localStorage.setItem("favorites", JSON.stringify(favorites));

}


// ========================================
// ADD / REMOVE FAVORITES
// ========================================

function toggleFavorite(index) {

    if (favorites.includes(index)) {

        favorites = favorites.filter(id => id !== index);

    } else {

        favorites.push(index);

    }

    saveFavorites();

    renderSongs();

    renderFavorites();

    // Preserve current search results

    if (searchInput.value.trim() !== "") {

        const searchText = searchInput.value.toLowerCase().trim();

        const filteredSongs = songs.filter(song =>

            song.title.toLowerCase().includes(searchText) ||

            song.artist.toLowerCase().includes(searchText)

        );

        renderFilteredSongs(filteredSongs);

    }

}


// ========================================
// RENDER FAVORITES
// ========================================

function renderFavorites() {

    favoriteList.innerHTML = "";

    if (!favorites.length) {

        favoriteList.innerHTML = `
            <p class="empty-favorites">No favorite songs yet.</p>
        `;

        return;
    }

    favorites.forEach(index => {

        const song = songs[index];

        if (!song) return;

        const card = document.createElement("div");

        card.className = "song-card";

        card.innerHTML = `
            <img src="${song.cover}" alt="${song.title}">
            <h4>${song.title}</h4>
            <p>${song.artist}</p>

            <i class="fa-solid fa-heart favorite-heart"></i>
        `;

        // Remove from favorites

        card.querySelector(".favorite-heart").addEventListener("click", (event) => {

            event.stopPropagation();

            toggleFavorite(index);

        });

        // Play favorite song

        card.addEventListener("click", () => {

            songIndex = index;

            loadSong(songIndex);

            playSong();

        });

        favoriteList.appendChild(card);

    });

}


// ========================================
// RENDER SEARCH RESULTS
// ========================================

function renderFilteredSongs(filteredSongs) {

    songList.innerHTML = "";

    if (!filteredSongs.length) {

        songList.innerHTML = `
            <div class="empty-playlist">
                <h3>No songs found</h3>
                <p>Try searching another song or artist.</p>
            </div>
        `;

        return;
    }

    filteredSongs.forEach(song => {

        const originalIndex = songs.indexOf(song);

        const card = document.createElement("div");

        card.className = "song-card";

        card.innerHTML = `
            <img src="${song.cover}" alt="${song.title}">
            <h4>${song.title}</h4>
            <p>${song.artist}</p>

            <i class="fa-${favorites.includes(originalIndex) ? "solid" : "regular"} fa-heart favorite-heart"></i>
        `;

        // Favorite button in search results

        card.querySelector(".favorite-heart").addEventListener("click", (event) => {

            event.stopPropagation();

            toggleFavorite(originalIndex);

        });

        // Play searched song

        card.addEventListener("click", () => {

            songIndex = originalIndex;

            loadSong(songIndex);

            playSong();

        });

        songList.appendChild(card);

    });

}


// ========================================
// FORMAT SONG TIME
// ========================================

function formatTime(seconds) {

    if (!Number.isFinite(seconds)) return "0:00";

    const mins = Math.floor(seconds / 60);

    const secs = Math.floor(seconds % 60);

    return `${mins}:${secs.toString().padStart(2, "0")}`;

}


// ========================================
// LOAD SONG
// ========================================

function loadSong(index) {

    if (!songs.length) return;

    const song = songs[index];

    audio.src = song.audio;

    currentTitle.textContent = song.title;

    currentArtist.textContent = song.artist;

    currentCover.src = song.cover;

    progressBar.value = 0;

    currentTime.textContent = "0:00";

    duration.textContent = "0:00";

}


// ========================================
// PLAY SONG
// ========================================

async function playSong() {

    if (!songs.length) {

        alert("Songs will be added soon!");

        return;
    }

    try {

        await audio.play();

    } catch (error) {

        console.error("Playback failed:", error);

    }

}


// ========================================
// PAUSE SONG
// ========================================

function pauseSong() {

    audio.pause();

}


// ========================================
// PLAY / PAUSE BUTTON
// ========================================

playBtn.addEventListener("click", () => {

    if (isPlaying) {

        pauseSong();

    } else {

        if (!audio.src && songs.length) {

            loadSong(songIndex);

        }

        playSong();

    }

});


// ========================================
// AUDIO PLAY / PAUSE STATE
// ========================================

audio.addEventListener("play", () => {

    isPlaying = true;

    playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';

});


audio.addEventListener("pause", () => {

    isPlaying = false;

    playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';

});


// ========================================
// NEXT SONG
// ========================================

function nextSong() {

    if (!songs.length) return;

    songIndex = (songIndex + 1) % songs.length;

    loadSong(songIndex);

    playSong();

}


// ========================================
// PREVIOUS SONG
// ========================================

function prevSong() {

    if (!songs.length) return;

    songIndex = (songIndex - 1 + songs.length) % songs.length;

    loadSong(songIndex);

    playSong();

}


nextBtn.addEventListener("click", nextSong);

prevBtn.addEventListener("click", prevSong);


// ========================================
// UPDATE PROGRESS BAR
// ========================================

audio.addEventListener("timeupdate", () => {

    if (!audio.duration) return;

    const progress = (audio.currentTime / audio.duration) * 100;

    progressBar.value = progress;

    currentTime.textContent = formatTime(audio.currentTime);

    duration.textContent = formatTime(audio.duration);

});


// ========================================
// SEEK SONG
// ========================================

progressBar.addEventListener("input", () => {

    if (!audio.duration) return;

    audio.currentTime = (progressBar.value / 100) * audio.duration;

});


// ========================================
// VOLUME CONTROL
// ========================================

volumeBar.addEventListener("input", () => {

    audio.volume = Number(volumeBar.value);

});

audio.volume = 0.7;


// ========================================
// AUTOMATICALLY PLAY NEXT SONG
// ========================================

audio.addEventListener("ended", nextSong);


// ========================================
// FEATURED PLAY BUTTON
// ========================================

featuredPlay.addEventListener("click", () => {

    if (songs.length) {

        loadSong(songIndex);

        playSong();

    } else {

        alert("Our music collection is coming soon!");

    }

});


// ========================================
// INITIAL RENDER
// ========================================

renderSongs();

renderFavorites();
