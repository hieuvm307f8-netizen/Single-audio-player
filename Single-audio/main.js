const audio = document.getElementById("audio");
const playButton = document.getElementById("play-btn");
const pauseButton = document.getElementById("pause-btn");
const progress = document.getElementById("progress");
const currentTimeEl = document.querySelector("#current");
const durationEl = document.querySelector("#duration");
const volumeControl = document.getElementById("volume");

console.log(audio);

audio.src = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

/**
 *
 * audio.currentTime: Trả về hoặc thiết lập thời gian hiện tại (tính bằng giây) của âm thanh đang phát.
 * audio.duration: Trả về tổng thời lượng (tính bằng giây) của âm thanh.
 * audio.play(): Phương thức này bắt đầu hoặc tiếp tục phát âm thanh từ thời điểm hiện tại.
 * audio.pause(): Phương thức này tạm dừng việc phát âm thanh tại thời điểm hiện tại.
 * audio.volume: Thuộc tính này cho phép bạn thiết lập hoặc lấy mức âm lượng của âm thanh (giá trị từ 0.0 đến 1.0).
 */

/**
 *
 * audio.onloadedmetadata: Sự kiện này được kích hoạt khi siêu dữ liệu của âm thanh (như độ dài, kích thước, v.v.) đã được tải xong.
 * audio.ontimeupdate: Sự kiện này được kích hoạt khi thời gian hiện tại của âm thanh thay đổi trong quá trình phát.
 * audio.onended: Sự kiện này được kích hoạt khi âm thanh đã phát xong.
 */

audio.onloadedmetadata = () => {
  //   const minutes = Math.floor(audio.duration / 60);
  //   const seconds = Math.floor(audio.duration % 60);
  //   if (seconds < 10) {
  //     seconds = "0" + seconds;
  //   }
  //   console.log(`Duration: ${minutes}:${seconds}`);
  durationEl.innerText = formatTime(audio.duration);
};

//progress bar
/**
 *  audio.currentTime → thời gian hiện tại (giây)    
    audio.duration → tổng thời gian bài nhạc
    % tiến trình = currentTime / duration * 100
 */

function formatTime(time) {
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60)
    .toString()
    .padStart(2, "0");

  return `${minutes}:${seconds}`;
}

//cập nhật thanh tiến trình khi bài nhạc chạy
audio.ontimeupdate = () => {
  // const progressPercent = (audio.currentTime / audio.duration) * 100;
  // progress.value = progressPercent;
  // // durationTime.innerText = progressPercent
  // console.log(progressPercent);

  currentTimeEl.innerText = formatTime(audio.currentTime);
  const percent = (audio.currentTime / audio.duration) * 100;
  progress.value = percent || 0;
};

//kéo thả progress bar
progress.oninput = (e) => {
  const seekTime = (e.target.value / 100) * audio.duration;
  audio.currentTime = seekTime;
};

// play và pause nhạc
playButton.addEventListener("click", () => {
  audio.play();
  playButton.style.display = "none";
  pauseButton.style.display = "inline-block";
});

pauseButton.addEventListener("click", () => {
  audio.pause();
  playButton.style.display = "inline-block";
  pauseButton.style.display = "none";
});

//reset về trạng thái ban đầu khi bài nhạc kết thúc
audio.onended = () => {
  audio.currentTime = 0;
  progress.value = 0;
  playButton.style.display = "inline-block";
  pauseButton.style.display = "none";
};

//set volume
audio.volume = 0.5;

//thay đổi âm lượng
volumeControl.oninput = () => {
  audio.volume = volume.value / 100;
};

const mutebtn = document.querySelector(".fa-volume-high");
//lưu lại âm lượng trước khi mute
// để khi unmute có thể lấy lại âm lượng đó
let lastVolume = 1;


mutebtn.onclick = () => {
  if (audio.volume > 0) {
    // lưu lại âm lượng hiện tại
    lastVolume = audio.volume;
    // mute âm lượng 
    audio.volume = 0;
    volumeControl.value = 0;
  } else {
    audio.volume = lastVolume;
    volumeControl.value = lastVolume * 100;
  }
};
