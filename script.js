const images = [
  "images/remy.jpg",
  "images/remy2.jpg",
  "images/remy3.jpg"
];

let index = 0;
let timerId = null;

function showNextImage() {
  const img = document.getElementById("change");
  if (!img) return;

  index = (index + 1) % images.length;
  img.src = images[index];
}

function resetToFirstImage() {
  const img = document.getElementById("change");
  if (!img) return;

  index = 0;
  img.src = images[0];
}

function startCycle() {
  if (timerId !== null) return;
  timerId = setInterval(showNextImage, 1000);
}

function stopCycle() {
  clearInterval(timerId);
  timerId = null;
}

function doSomething() {
  showNextImage();
}

window.onSpotifyIframeApiReady = (IFrameAPI) => {
  const element = document.getElementById("embed-iframe");
  const options = {
    uri: "spotify:track:2DkKddV2e952EAteyuV0wP",
    width: "100%",
    height: "80"
  };

  IFrameAPI.createController(element, options, (EmbedController) => {
    EmbedController.addListener("playback_update", (e) => {
      const { isPaused, position, duration } = e.data;
      const trackEnded = duration > 0 && position >= duration;

      if (trackEnded) {
        stopCycle();
        resetToFirstImage();
      } else if (!isPaused) {
        startCycle();
      } else {
        stopCycle();
      }
    });
  });
};