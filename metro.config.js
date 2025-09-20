const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Fix the resolver to look in the correct directory
config.resolver.platforms = ['ios', 'android', 'native', 'web'];

module.exports = config;

