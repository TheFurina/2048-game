window.__pluginManifest = {
    manifestVersion: 1,
    modules: [
        {
            name: 'difficultyTuner',
            src: 'difficulty-tuner/plugin.js',
            i18n: 'difficulty-tuner/i18n.js',
            styles: [
                { name: 'difficultyTunerCss', href: 'difficulty-tuner/style.css', required: false }
            ],
            export: 'difficultyTuner',
            check: 'difficultyTuner',
            domMode: 'unified',
            domMounts: ['#settings-module-difficultyTuner'],
            domIds: [
                'difficulty-tuner-easy-four',
                'difficulty-tuner-easy-multiplier',
                'difficulty-tuner-hard-multiplier',
                'difficulty-tuner-status',
                'difficulty-tuner-reset'
            ],
            init: 'init',
            settingsSection: {
                id: 'difficultyTuner',
                titleKey: 'difficultyTunerSection',
                icon: 'fa-solid fa-sliders',
                order: 15
            },
            moduleApiVersion: 2
        }
    ]
};
