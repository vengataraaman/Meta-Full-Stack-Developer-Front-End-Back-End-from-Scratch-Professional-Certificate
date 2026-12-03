import React, { memo, useState } from "react";

export default function UseMemo_Hooks_React() {
	const [name, setName] = useState("");
	const [address, setAddress] = useState("");
	return (
		<>
			<label>
				Name{": "}
				<input value={name} onChange={(e) => setName(e.target.value)} />
			</label>
			<label>
				Address{": "}
				<input value={address} onChange={(e) => setAddress(e.target.value)} />
			</label>
			<Greeting name={name} />
		</>
	);
}


// The Greeting component will re-render even if the name prop does not change and only the address changes.
// This happens because the parent component re-renders when its state changes. 

// By default, when a parent component re-renders, all of its child components also re-render,
// even if their props have not changed.

const Greeting = function Greeting({ name }) {
	console.log("Greeting was rendered at", new Date().toLocaleTimeString());
	return (
		<h3>
			Hello{name && ", "}
			{name}!
		</h3>
	);
};


// Here, The Greeting component will not re-render when address changes. Only re-renders when name changes 

// const Greeting = memo(function Greeting({ name }) {
// 	console.log("Greeting was rendered at", new Date().toLocaleTimeString());
// 	return (
// 		<h3>
// 			Hello{name && ", "}
// 			{name}!
// 		</h3>
// 	);
// });

