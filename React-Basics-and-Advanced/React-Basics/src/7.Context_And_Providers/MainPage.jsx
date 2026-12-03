import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContextProvider";

export default function MainPage() {
	const { theme, toggleTheme } = useContext(ThemeContext);

	return (
		<>
			<div>MainPage {theme}</div>

			<div
				style={{
					background: theme === "light" ? "white" : "#222",
					color: theme === "light" ? "black" : "white",
					minHeight: "100vh",
					padding: "20px",
				}}
			>
				{/* <Navbar /> */}

				<h1>Hello React!</h1>
				<p>This is my theme example.</p>

				<button onClick={toggleTheme}>Change Theme</button>
			</div>
		</>
	);
}
