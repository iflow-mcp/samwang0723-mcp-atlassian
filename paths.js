const moduleAlias = require('module-alias');
const path = require('path');

// Register the module alias for @/ - point to dist directory when running from root
const basePath = path.resolve(__dirname, 'dist');
moduleAlias.addAliases({
  '@': basePath,
});

// Log successful registration
console.log('Module aliases registered successfully:', basePath);