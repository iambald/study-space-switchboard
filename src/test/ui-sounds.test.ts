import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';

function setup() {
  let played = 0;
  const parameter = { setValueAtTime() {}, exponentialRampToValueAtTime() {} };
  const context = {
    state: 'running', currentTime: 1, destination: {},
    createOscillator: () => ({ frequency: parameter, connect() {}, disconnect() {}, start() { played++; }, stop() {} }),
    createGain: () => ({ gain: parameter, connect() {}, disconnect() {} }),
  };
  const sound = runInNewContext(readFileSync('public/ui-sounds.js', 'utf8') + '\nnew UISounds()', {
    window: { AudioContext: function () { return context; } }, document: { hidden: false },
  });
  return { sound, context, played: () => played };
}

describe('UI sounds', () => {
  it('waits for a user action to unlock audio', () => {
    const { sound, played } = setup();
    sound.play('hover');
    expect(played()).toBe(0);
    sound.unlock();
    sound.play('click');
    expect(played()).toBe(1);
  });
  it('mutes clicks and game rollover sounds', () => {
    const { sound, played } = setup();
    sound.unlock();
    sound.enabled = false;
    sound.play('click'); sound.play('hover');
    expect(played()).toBe(0);
    sound.enabled = true;
    sound.volume = 0;
    sound.play('click'); sound.play('hover');
    expect(played()).toBe(0);
  });
  it('limits rapid rollovers without blocking clicks', () => {
    const { sound, context, played } = setup();
    sound.unlock();
    sound.play('hover'); sound.play('hover'); sound.play('click');
    expect(played()).toBe(2);
    context.currentTime += 0.1;
    sound.play('hover');
    expect(played()).toBe(3);
  });
});