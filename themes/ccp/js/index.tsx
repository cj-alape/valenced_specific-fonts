/// <reference types="@valenced/themes-api" />

import manifest from '../manifest.json'
import { readLook, refreshColors, wallpaperPath } from './look'
import palette from './palette.json'

let Settings: ((props: any) => any) | undefined

export default plugin<{ jsonStorage: Record<string, never> }>({
	jsonStorage: { load: true, default: {} },
	preInit({ themes }) {
		const look = readLook()
		themes.registerGroup('ccp', {
			name: 'CCP Theme',
			description: '+100.000 Social Credits',
		})
		themes.registerTheme('ccp', 'ccp', {
			name: 'CCP Theme',
			description:
				"+100.000 Social Credits",
			getColors: () => palette,
			...(look.wallpaper
				? {
						background: {
							path: wallpaperPath,
							opacity: look.brightness,
							blur: look.blur,
							dimming: look.dimming,
						},
					}
				: {}),
		})
		themes.registerIconPack('ccp', 'icon', {
			name: 'Communist Symbol',
			description: 'Just a hammer and a schyther',
			icons: { ClydeIcon: 'assets/flag.png', HomeIcon: 'assets/flag.png' },
		})
	},
	async init() {
		Settings = (await import('./settings')).default
	},
	async start({ cleanup, plugin: instance }) {
		void refreshColors(manifest.id, palette)
		const { startAppearance } = await import('./layout')
		cleanup(startAppearance((error: unknown) => instance.reportError(error)))
		if (instance.startedLate) instance.requireReload()
	},
	SettingsComponent: props => (Settings ? <Settings {...props} /> : null),
})
