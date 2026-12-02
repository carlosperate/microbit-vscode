import { describe, expect, it } from 'vitest';

import { MICROBIT_THEMES, modeContainer, modePins, modeSidebar, modeStarters, modeTheme, toMode, type Mode } from '../src/mode';

const MODES: Mode[] = ['micropython', 'cpp'];

describe('modeTheme', () => {
	it('picks purple Halo for MicroPython and pink Spark for C++', () => {
		expect(modeTheme('micropython', false)).toBe('micro:bit Halo Light');
		expect(modeTheme('micropython', true)).toBe('micro:bit Halo Dark');
		expect(modeTheme('cpp', false)).toBe('micro:bit Spark Light');
		expect(modeTheme('cpp', true)).toBe('micro:bit Spark Dark');
	});

	it('only ever names a theme the themes extension ships', () => {
		for (const mode of MODES) {
			for (const dark of [false, true]) expect(MICROBIT_THEMES.has(modeTheme(mode, dark))).toBe(true);
		}
	});
});

describe('modePins', () => {
	// Unpinned, the other language stays listed, unticked, in the activity bar's menu.
	it('pins the mode language and unpins the other one', () => {
		expect(modePins('micropython')).toMatchObject({
			'workbench.view.extension.bbcmicrobit-micropython': true,
			'workbench.view.extension.bbcmicrobit-cpp': false,
		});
		expect(modePins('cpp')).toMatchObject({
			'workbench.view.extension.bbcmicrobit-micropython': false,
			'workbench.view.extension.bbcmicrobit-cpp': true,
		});
	});

	it('pins Run and Debug in C++ mode only', () => {
		expect(modePins('cpp')['workbench.view.debug']).toBe(true);
		expect(modePins('micropython')['workbench.view.debug']).toBe(false);
	});
});

describe('modeContainer', () => {
	it("names the mode language's own activity bar container", () => {
		expect(modePins('micropython')[modeContainer('micropython')]).toBe(true);
		expect(modePins('cpp')[modeContainer('cpp')]).toBe(true);
		expect(modeContainer('cpp')).not.toBe(modeContainer('micropython'));
	});
});

describe('modeStarters', () => {
	it('looks for main.py in the MicroPython project folder', () => {
		expect(modeStarters('micropython', [])).toEqual([['main.py']]);
		expect(modeStarters('micropython', ['src'])).toEqual([['src', 'main.py']]);
	});

	// The C++ extension wrote main.cpp at the root before it moved it into source/.
	it('looks for main.cpp in source first, then at the root, whatever the Python folder is', () => {
		expect(modeStarters('cpp', ['src'])).toEqual([['source', 'main.cpp'], ['main.cpp']]);
	});
});

describe('modeSidebar', () => {
	it('opens the MicroPython sidebar, or the Explorer for C++', () => {
		expect(modeSidebar('micropython')).toBe('workbench.view.extension.bbcmicrobit-micropython');
		expect(modeSidebar('cpp')).toBe('workbench.view.explorer');
	});
});

describe('toMode', () => {
	// Links get typed by hand, so the case is not held against them.
	it('reads either mode, in any case', () => {
		expect(toMode('micropython')).toBe('micropython');
		expect(toMode('MicroPython')).toBe('micropython');
		expect(toMode('cpp')).toBe('cpp');
		expect(toMode('CPP')).toBe('cpp');
	});

	// `auto` is the projectLanguage setting's way of naming none.
	it('ignores anything else, a missing parameter and auto included', () => {
		expect(toMode(null)).toBeUndefined();
		expect(toMode(undefined)).toBeUndefined();
		expect(toMode('')).toBeUndefined();
		expect(toMode('auto')).toBeUndefined();
		expect(toMode('python')).toBeUndefined();
		expect(toMode(42)).toBeUndefined();
	});
});
