import MainContent from "./components/MainContent/MainContent";
import "./Styles.css";
import { ThemeProvider } from "./ThemeContext";

function LightDarkThemeSwitcher() {
	return (
		<ThemeProvider>
			<MainContent />
		</ThemeProvider>
	);
}

export default LightDarkThemeSwitcher;
