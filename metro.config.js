const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);

// Add 'cjs' extension if not included
config.resolver.sourceExts = config.resolver.sourceExts || [];
if (!config.resolver.sourceExts.includes("cjs")) {
  config.resolver.sourceExts.push("cjs");
}

config.resolver.unstable_enablePackageExports = false;

// Wrap with NativeWind after the above changes
const nativeWindConfig = withNativeWind(config, { input: './app/global.css' });

module.exports = nativeWindConfig;
