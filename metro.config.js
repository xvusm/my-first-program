const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add custom resolver and transformer for react-native-reanimated web compatibility
config.resolver.resolverMainFields.unshift('react-native', 'browser', 'main');
config.resolver.extraNodeModules = {
  'react-native-reanimated': require.resolve('react-native-reanimated'),
};
config.transformer.getTransformOptions = async () => ({
  transform: {
    experimentalImportSupport: false,
    inlineRequires: true,
  },
});

module.exports = config;