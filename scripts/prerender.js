// Runs after `react-scripts build`: renders the app to HTML and writes it into
// build/index.html, so the page text is available without JavaScript.
process.env.NODE_ENV = 'production';

const fs = require('fs');
const path = require('path');
const babel = require('@babel/core');

const root = path.resolve(__dirname, '..');
const srcDir = path.join(root, 'src') + path.sep;
const buildDir = path.join(root, 'build');
const indexPath = path.join(buildDir, 'index.html');
const EMPTY_ROOT = '<div id="root"></div>';

const { files } = JSON.parse(fs.readFileSync(path.join(buildDir, 'asset-manifest.json'), 'utf8'));

const loadJs = require.extensions['.js'];
require.extensions['.js'] = (module, filename) => {
  if (!filename.startsWith(srcDir)) {
    loadJs(module, filename);
    return;
  }
  const { code } = babel.transformFileSync(filename, {
    babelrc: false,
    configFile: false,
    presets: [
      ['@babel/preset-env', { targets: { node: 'current' } }],
      ['@babel/preset-react', { runtime: 'automatic' }],
    ],
  });
  module._compile(code, filename);
};

require.extensions['.css'] = () => {};

// Images must resolve to the same hashed URLs as in the browser bundle.
['.jpg', '.png', '.svg'].forEach((extension) => {
  require.extensions[extension] = (module, filename) => {
    const url = files[`static/media/${path.basename(filename)}`];
    if (!url) {
      throw new Error(`No built asset found for ${filename}`);
    }
    module.exports = url;
  };
});

const React = require('react');
const { renderToString } = require('react-dom/server');
const App = require('../src/App').default;

const html = fs.readFileSync(indexPath, 'utf8');
if (!html.includes(EMPTY_ROOT)) {
  throw new Error(`Expected ${EMPTY_ROOT} in ${indexPath}`);
}

const markup = renderToString(React.createElement(App));
fs.writeFileSync(indexPath, html.replace(EMPTY_ROOT, () => `<div id="root">${markup}</div>`));
console.log(`Prerendered ${markup.length} characters into build/index.html`);
