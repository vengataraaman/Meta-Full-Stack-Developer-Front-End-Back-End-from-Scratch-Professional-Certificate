import React from "react";

export default function ModeToggler() {
	let darkModeOn = true;

	const darkMode = <h1> Dark Mode is On </h1>;
	const lightMode = <h1> Light Mode is On </h1>;

	// function handleClick() {
	// 	darkModeOn = !darkModeOn;
	// }

	function handleClick() {
		let randomNum = Math.floor(Math.random() * 3) + 1;
		console.log(randomNum);
		let userInput = prompt("type a number");
		alert(`Computer number: ${randomNum}, Your guess: ${userInput}`);
	}

	return (
		<>
			<div>ModeToggler</div>

			<div>
				{darkModeOn ? darkMode : lightMode}
				<button onClick={handleClick}>DarkMode</button>
			</div>
		</>
	);
}
