let songList = document.getElementById("songList");
let audio = new Audio();

let cover = document.getElementById("cover");
let title = document.getElementById("title");
let artist = document.getElementById("artist");
let progress = document.getElementById("progress");


async function fetchSongs(query = "arijit") {
    try {
      let res = await fetch(`https://deezerdevs-deezer.p.rapidapi.com/search?q=${query}`, {
        method: "GET",
        headers: {
          "X-RapidAPI-Key": "b5fa8dc8a2msh80e25d50a11b163p1c471ajsnd6b55399784a",
          "X-RapidAPI-Host": "deezerdevs-deezer.p.rapidapi.com"
        }
      });
  
      let data = await res.json();
      console.log(data);
  
      displaySongs(data.data);
  
    } catch (err) {
      console.error(err);
      songList.innerHTML = "<p>API failed</p>";
    }
  }
  


function displaySongs(songs) {
  songList.innerHTML = "";

  songs.forEach(song => {
    let div = document.createElement("div");
    div.classList.add("song");

    div.innerText = `${song.title} - ${song.artist.name}`;

    div.onclick = () => playSong(song);

    songList.appendChild(div);
  });
}


function playSong(song) {
  audio.src = song.preview;
  audio.play();

  title.innerText = song.title;
  artist.innerText = song.artist.name;
  cover.src = song.album.cover;
}


document.getElementById("play").onclick = () => audio.play();
document.getElementById("pause").onclick = () => audio.pause();

audio.ontimeupdate = () => {
  progress.value = (audio.currentTime / audio.duration) * 100 || 0;
};

progress.oninput = () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
};


document.getElementById("search").addEventListener("input", function () {
  fetchSongs(this.value);
});


fetchSongs();
