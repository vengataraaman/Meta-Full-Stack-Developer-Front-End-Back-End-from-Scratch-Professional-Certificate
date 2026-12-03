import React, { useEffect, useState } from "react";

// The code you place inside the useEffect hook always runs after your component mounts or,
// in other words, after React has updated the DOM.

export default function UseEffectHooksDemo() {
	const [title, setTitle] = useState("Vengat Welcomes");

	useEffect(() => {
		// document.title = "Vengat Welcome";
		document.title = title;
	}, [title]);

	return (
		<div>
			<p>UseEffectHooksDemo</p>
			<input
				type="text"
				value={title}
				onChange={(e) => {
					setTitle(e.target.value);
				}}
			/>
		</div>
	);
}
