// Every screen already lays Arabic out right-to-left itself (`row-reverse`, `textAlign: 'right'`).
// On a phone set to Arabic, Android would mirror those rows a second time and put them back
// left-to-right, so turn the system mirroring off.
const { AndroidConfig, withAndroidManifest } = require('expo/config-plugins');

module.exports = function withLtrLayout(config) {
  return withAndroidManifest(config, (mod) => {
    const app = AndroidConfig.Manifest.getMainApplicationOrThrow(mod.modResults);
    app.$['android:supportsRtl'] = 'false';
    return mod;
  });
};
