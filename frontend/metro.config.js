const { getDefaultConfig } = require("expo/metro-config");
const path = require("path");

const config = getDefaultConfig(__dirname);

// Add custom resolver for web compatibility
config.resolver.resolverMainFields = ["react-native", "browser", "main"];
config.resolver.platforms = ["web", "ios", "android", "native"];

// Add alias for React Native utilities that don't exist in web
if (process.env.EXPO_PLATFORM === "web") {
  config.resolver.alias = {
    "../Utilities/Platform": path.resolve(
      __dirname,
      "node_modules/react-native-web/dist/exports/Platform"
    ),
    "../Utilities/Dimensions": path.resolve(
      __dirname,
      "node_modules/react-native-web/dist/exports/Dimensions"
    ),
    "../Utilities/PixelRatio": path.resolve(
      __dirname,
      "node_modules/react-native-web/dist/exports/PixelRatio"
    ),
  };
}

module.exports = config;
