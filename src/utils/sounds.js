// Sound effects utility

let soundsEnabled = true;

export const setSoundsEnabled = (enabled) => {
  soundsEnabled = enabled;
};

export const playSound = (type) => {
  if (!soundsEnabled) return;
  
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    let frequency = 440;
    let duration = 0.1;
    
    switch (type) {
      case 'correct':
        frequency = 600;
        duration = 0.05;
        break;
      case 'incorrect':
        frequency = 200;
        duration = 0.1;
        break;
      case 'complete':
        frequency = 800;
        duration = 0.3;
        break;
      default:
        break;
    }
    
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
  } catch (error) {
    console.error('Error playing sound:', error);
  }
};

export const vibrate = (pattern = [100]) => {
  if ('vibrate' in navigator) {
    try {
      navigator.vibrate(pattern);
    } catch (error) {
      console.error('Error vibrating:', error);
    }
  }
};


