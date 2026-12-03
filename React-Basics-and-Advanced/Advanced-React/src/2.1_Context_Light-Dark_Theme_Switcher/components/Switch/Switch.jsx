import React from "react";
import "./Styles.css";
import { useTheme } from "../../ThemeContext";

export default function Switch() {
	const { theme, toggleTheme } = useTheme();
	return (
		<label className="switch">
			<input
				type="checkbox"
				checked={theme === "light"}
				onChange={() => {
					toggleTheme();
				}}
			/>
			<span className="slider round" />
		</label>
	);
}
