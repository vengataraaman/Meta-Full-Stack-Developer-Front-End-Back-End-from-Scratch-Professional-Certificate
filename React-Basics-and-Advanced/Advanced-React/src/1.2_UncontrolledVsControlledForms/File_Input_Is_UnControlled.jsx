import React, { useRef } from "react";

// The file input type
// There are some specific form inputs that are always uncontrolled, like the file input tag.

// In React, an <input type="file" /> is always an uncontrolled component because its value is read-only
// and can't be set programmatically.

function File_Input_Is_UnControlled() {
	const fileInput = useRef(null);

	const handleSubmit = (e) => {
		e.preventDefault();
		const files = fileInput.current.files;

		console.log(files);
		// Do something with the files here
	};

	return (
		<div>
			<div>File_Input_Is_UnControlled</div>

			<form onSubmit={handleSubmit}>
				<input ref={fileInput} type="file" />

				{/* handleSubmit is called only when the button with type submit is clicked */}
				<button type="submit">Upload File</button>
			</form>
		</div>
	);
}

export default File_Input_Is_UnControlled;
