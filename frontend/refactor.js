const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    const full = path.join(dir, file);
    const stat = fs.statSync(full);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(full));
    } else if (full.endsWith('.js')) {
      results.push(full);
    }
  });
  return results;
}

const files = walk(path.join(__dirname, 'src'));

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf-8');
  if (!content.includes('Colors') && !content.includes('Shadows')) return;
  if (file.includes('colors.js') || file.includes('ThemeContext.js') || file.includes('index.js')) return;

  // Calculate relative path to theme
  const normalized = file.replace(/\\/g, '/');
  const depth = normalized.split('/src/')[1].split('/').length - 1;
  const rel = depth === 0 ? './theme/' : '../'.repeat(depth) + 'theme/';

  if (!content.includes('useTheme')) {
    // Add useTheme import
    content = content.replace(/import .*? from '.*?theme.*?';/, (match) => {
      return match + `\nimport { useTheme } from '${rel}ThemeContext';\nimport { makeShadows } from '${rel}colors';`;
    });
  }

  // Replace Stylesheet.create
  content = content.replace(/const styles = StyleSheet\.create\(\{/, 'const makeStyles = (colors, shadows) => StyleSheet.create({');

  // Inject hook into component
  // Case 1: export default function Name() {
  content = content.replace(/export default function (\w+)\((.*?)\) \{/, (match, name, args) => {
    return `${match}\n  const { colors, isDark } = useTheme();\n  const shadows = makeShadows(colors);\n  const styles = makeStyles(colors, shadows);`;
  });

  // Case 2: export function Name() {
  content = content.replace(/export function (\w+)\((.*?)\) \{/, (match, name, args) => {
    if (name[0] === name[0].toUpperCase()) { // component
      return `${match}\n  const { colors, isDark } = useTheme();\n  const shadows = makeShadows(colors);\n  const styles = makeStyles ? makeStyles(colors, shadows) : {};`;
    }
    return match;
  });

  // Global replace Colors and Shadows
  content = content.replace(/Colors\./g, 'colors.');
  content = content.replace(/Shadows\./g, 'shadows.');

  fs.writeFileSync(file, content);
  console.log('Refactored', file);
});
