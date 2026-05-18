// Audio system is temporarily disabled to diagnose the black screen issue
export const playBassDrop = () => {
  // Disabled
};

export const playHeartbeat = () => {
  // Disabled
};

export const playGlitch = () => {
  // Disabled
};

export const playGlassShatter = () => {
  // Disabled
};

let tornadoAudio = null;
let catBounceAudio = null;
let roastAudio = null;

export const playTornado = () => {
  if (typeof window !== 'undefined') {
    if (!tornadoAudio) {
      // Assuming the user saves the audio file as 'tornado.mp3' in the public folder
      tornadoAudio = new Audio('./tornado.mp3');
      tornadoAudio.loop = true;
    }
    tornadoAudio.currentTime = 0;
    tornadoAudio.play().catch(e => console.log('Audio play blocked', e));
  }
};

export const stopTornado = () => {
  if (tornadoAudio) {
    tornadoAudio.pause();
    tornadoAudio.currentTime = 0;
  }
};

export const playCatBounce = () => {
  if (typeof window !== 'undefined') {
    if (!catBounceAudio) {
      // Assuming the user saves the audio file as 'catbounce.mp3' in the public folder
      catBounceAudio = new Audio('./catbounce.mp3');
      catBounceAudio.loop = false;
    }
    catBounceAudio.currentTime = 0;
    catBounceAudio.play().catch(e => console.log('Audio play blocked', e));
  }
};

export const stopCatBounce = () => {
  if (catBounceAudio) {
    catBounceAudio.pause();
    catBounceAudio.currentTime = 0;
  }
};

export const playRoastAudio = () => {
  if (typeof window !== 'undefined') {
    if (!roastAudio) {
      // Assuming the user saves the audio file as 'roast.mp3' in the public folder
      roastAudio = new Audio('./roast.mp3');
      roastAudio.loop = false;
    }
    roastAudio.currentTime = 0;
    roastAudio.play().catch(e => console.log('Audio play blocked', e));
  }
};

export const stopRoastAudio = () => {
  if (roastAudio) {
    roastAudio.pause();
    roastAudio.currentTime = 0;
  }
};
