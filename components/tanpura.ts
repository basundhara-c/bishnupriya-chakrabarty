// Four plucked strings (Pa, Sa, Sa, lower Sa), with gently beating partials.
export function playDrone() {
  const audio = new AudioContext();
  const output = audio.createGain();
  output.gain.value = 0;
  output.connect(audio.destination);
  output.gain.linearRampToValueAtTime(0.16, audio.currentTime + 0.65);
  const sequence = [147, 196, 196.35, 98];
  let next = audio.currentTime;
  let i = 0;
  function schedule() {
    while (next < audio.currentTime + 1.5) {
      const pitch = sequence[i % 4];
      for (const [index, volume] of [
        0.48, 0.29, 0.18, 0.12, 0.1, 0.08, 0.045, 0.03, 0.02, 0.015,
      ].entries()) {
        const oscillator = audio.createOscillator();
        const envelope = audio.createGain();
        oscillator.frequency.value = pitch * (index + 1) * (1 + index * 0.00012);
        envelope.gain.setValueAtTime(0, next);
        envelope.gain.linearRampToValueAtTime(volume, next + 0.04 + index * 0.009);
        envelope.gain.exponentialRampToValueAtTime(0.0001, next + 6 - index * 0.32);
        oscillator.connect(envelope).connect(output);
        oscillator.start(next);
        oscillator.stop(next + 6.1);
      }
      next += i % 4 === 3 ? 1.55 : 0.95;
      i++;
    }
  }
  schedule();
  const timer = window.setInterval(schedule, 500);
  return () => {
    window.clearInterval(timer);
    output.gain.cancelScheduledValues(audio.currentTime);
    output.gain.setTargetAtTime(0, audio.currentTime, 0.05);
    window.setTimeout(() => audio.close(), 350);
  };
}
