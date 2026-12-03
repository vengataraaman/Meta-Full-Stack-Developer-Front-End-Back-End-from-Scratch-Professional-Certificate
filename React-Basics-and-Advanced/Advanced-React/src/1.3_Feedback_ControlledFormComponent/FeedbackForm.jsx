import "./FeedbackForm.css";
import React, { useState } from "react";

function FeedbackForm() {
	const [score, setScore] = useState(0);
	const [comment, setComment] = useState("");

	const handleSubmit = (e) => {
		e.preventDefault();

		if (Number(score) <= 5 && comment.length <= 10) {
			alert("Please prived a comment explaining why the experince");
		}
		console.log("Form Submitted: ", "Score:", score);
	};

	return (
		<div className="FeedbackForm">
			<form onSubmit={handleSubmit}>
				<fieldset>
					<h2>FeedbackForm</h2>
					<div className="Field">
						<label>Score: {score} ⭐</label>
						<input type="range" min={0} max={10} value={score} onChange={(e) => setScore(e.target.value)}></input>
					</div>
					<div className="Field">
						<label>Comment:</label>
						<textarea value={comment} onChange={(e) => setComment(e.target.value)} />
					</div>
					<button type="submit">Submit</button>
				</fieldset>
			</form>
		</div>
	);
}

export default FeedbackForm;
