import React, { useRef } from "react";
import CustomHooksExample from "./CustomHooksExample";

export default function UseRefHookDemo() {
	const inputRef = useRef(null);

	const focusInputComp = (e) => {
		inputRef.current.focus();
	};

	return (
		<div>
			<div>UseRefHookDemo</div>
			<div>using useRef to access the underlying DOM</div>

			<input type="text" ref={inputRef} />

			<button onClick={focusInputComp}> Focuns Input </button>

			<CustomHooksExample />
		</div>
	);
}
