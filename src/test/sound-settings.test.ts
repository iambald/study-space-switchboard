import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';

const page = readFileSync('public/arcade.html', 'utf8');
const settingsCode = page.slice(page.indexOf('  const SETTINGS_KEY'), page.indexOf('  // The arcade usually'));
const musicCode = page.slice(page.indexOf('  const musicFor ='), page.indexOf("  musicPlayer.addEventListener('ended'"));
const uiCode = page.slice(page.indexOf('  function syncUISounds()'), page.indexOf('  function blip()'));
function setup(saved: Record<string, unknown>) {
  const musicPlayer = { volume: 0, loop: false, src: '', play: () => Promise.resolve(), pause() {} };
  const uiSounds = { enabled: true, volume: 0 };
  const scope = { localStorage: { getItem: () => JSON.stringify(saved), setItem() {} }, matchMedia: () => ({ matches: false }), musicPlayer, uiSounds,
    MUSIC: { neon: ['neon.mp3'], chill: ['rain.mp3', 'lofi.mp3'] }, sound: { list: [], index: 0, unlocked: true, src: '' }, document: { hidden: false },
    $: (id: string) => id === 'player' ? { hidden: true } : { textContent: '' } };
  const settings = runInNewContext(settingsCode + musicCode + uiCode + '\nsyncMusic(); syncUISounds(); settings;', scope);
  return { settings, musicPlayer, uiSounds, sync: () => runInNewContext('syncMusic(); syncUISounds();', scope) };
}
describe('separate sound volumes', () => {
  it('keeps music volume independent of clicks and rollovers', () => {
    const state = setup({ musicVolume: 20, clickVolume: 75 });
    expect(state.musicPlayer.volume).toBe(0.2);
    expect(state.uiSounds.volume).toBe(0.75);
    state.settings.musicVolume = 0; state.sync();
    expect(state.musicPlayer.volume).toBe(0);
    expect(state.uiSounds.volume).toBe(0.75);
  });
  it('keeps click and rollover volume independent of music', () => {
    const state = setup({ musicVolume: 60, clickVolume: 15 });
    expect(state.uiSounds.volume).toBe(0.15);
    state.settings.clickVolume = 0; state.sync();
    expect(state.uiSounds.volume).toBe(0);
    expect(state.musicPlayer.volume).toBe(0.6);
  });
  it('preserves the old shared volume when upgrading settings', () => {
    const { settings } = setup({ volume: 65 });
    expect(settings.musicVolume).toBe(65);
    expect(settings.clickVolume).toBe(65);
  });
  it('cycles through both supplied Chill tracks', () => {
    const catalog = runInNewContext(page.slice(page.indexOf('  const MUSIC ='), page.indexOf('  // ============================================================', page.indexOf('  const MUSIC ='))) + '\nMUSIC;');
    expect(catalog.chill).toHaveLength(2);
    for (const file of ['chill-minecraft-rain.mp3', 'chill-lofi-nap.mp3']) {
      const pointer = JSON.parse(readFileSync(`src/assets/music/${file}.asset.json`, 'utf8'));
      expect(catalog.chill).toContain(pointer.url);
    }
  });
});
