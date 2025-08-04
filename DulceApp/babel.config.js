// babel.config.js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      'nativewind/babel',
      // Reanimated plugin must be the last plugin
      'react-native-reanimated/plugin',
    ],
  };
};