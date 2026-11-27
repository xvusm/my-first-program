import { StyleSheet } from "nativewind";

try {
  StyleSheet.setFlag('darkMode', 'class');
  if (StyleSheet && typeof StyleSheet.setOutput === "function") {
    StyleSheet.setOutput({ default: "native" });
  }
} catch (e) {
  console.warn("NativeWind setup warning:", e.message);
}
