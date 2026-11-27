const fs = require('fs');
const file = 'c:/Users/user/Desktop/biohack-app/screens/SupplementsScreen.js';
let content = fs.readFileSync(file, 'utf8');

// 1. Add useTheme import
content = content.replace(
  'import { Plus, Pencil, Check } from "lucide-react-native";\nimport Haptics from "expo-haptics";',
  'import { Plus, Pencil, Check } from "lucide-react-native";\nimport Haptics from "expo-haptics";\nimport { useTheme } from "../utils/ThemeContext";'
);

// 2. Remove NEON_GREEN constant
content = content.replace('const NEON_GREEN = "#2AFA82";\n', '');

// 3. Update PillCard
content = content.replace(
  'const PillCard = ({ item, onAdjust, onEdit }) => {',
  'const PillCard = ({ item, onAdjust, onEdit }) => {\n  const { currentStyles, theme } = useTheme();'
);

// 4. Update SupplementsScreen
content = content.replace(
  'export default function SupplementsScreen() {',
  'export default function SupplementsScreen() {\n  const { currentStyles, theme } = useTheme();'
);

// 5. Replace colors globally
content = content.replace(/NEON_GREEN/g, 'currentStyles.accent');
content = content.replace(/"#000000"/g, 'currentStyles.background');
content = content.replace(/"#111111"/g, 'currentStyles.cards');
content = content.replace(/"#0A0A0A"/g, 'currentStyles.cards');
content = content.replace(/"#FFFFFF"/g, 'currentStyles.text');
content = content.replace(/"#6B7280"/g, 'currentStyles.subtext');
content = content.replace(/"#525252"/g, 'currentStyles.subtext');
content = content.replace(/"#A3A3A3"/g, 'currentStyles.subtext');
content = content.replace(/"#737373"/g, 'currentStyles.subtext');
content = content.replace(/color="#737373"/g, 'color={currentStyles.subtext}');
content = content.replace(/color="#050505"/g, "color={currentStyles.background === '#000000' ? '#050505' : '#FFFFFF'}");
content = content.replace(/"#050505"/g, "(currentStyles.background === '#000000' ? '#050505' : '#FFFFFF')");
content = content.replace(/"rgba\(255, 255, 255, 0.08\)"/g, "(theme === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)')");
content = content.replace(/"rgba\(255, 255, 255, 0.04\)"/g, "(theme === 'dark' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.04)')");
content = content.replace(/"rgba\(255, 255, 255, 0.03\)"/g, "(theme === 'dark' ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.03)')");
content = content.replace(/"#333333"/g, "(theme === 'dark' ? '#333333' : '#E5E5E5')");
content = content.replace(/"#1A1A1A"/g, "(theme === 'dark' ? '#1A1A1A' : '#E5E5E5')");

fs.writeFileSync(file, content);
console.log('Done refactoring SupplementsScreen.js inline styles to Context!');
