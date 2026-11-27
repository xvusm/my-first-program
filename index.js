import "react-native-gesture-handler";
import "./setup-nativewind.js";
import "./global.css";
import "react-native-screens";

import { registerRootComponent } from "expo";

import App from "./App";

registerRootComponent(App);
