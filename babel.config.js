module.exports = {
  presets: ['module:@react-native/babel-preset', 'nativewind/babel'],
  plugins: [
    'react-native-reanimated/plugin',
    [
      'module-resolver',
      {
        root: ['./app', './components', './constants', './hooks', './lib', './stores', './type'],
        alias: {
          '@assets': './assets',
          '@components': './components',
          '@constants': './constants',
          '@hooks': './hooks',
          '@lib': './lib',
          '@stores': './stores',
          '@type': './type',
        },
      },
    ],
  ],
};
