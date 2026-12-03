import React, { useState } from "react";

function GoalForm(props) {
	const [formData, setFormData] = useState({ goal: "", by: "" });

	// Update the object useState value
	// function changeHandler(e) {
	// 	setFormData({ ...formData, [e.target.name]: e.target.value });
	// }
	function changeHandler(e) {
		setFormData((prevState) => {
			return {
				...prevState,
				[e.target.name]: e.target.value,
			};
		});
	}

	function onSubmitHandler(e) {
		e.preventDefault();
		props.onAdd(formData);
		setFormData({ goal: "", by: "" });
	}

	return (
		<>
			<h1>My Little Lemon Goals</h1>
			<form onSubmit={onSubmitHandler}>
				<input type="text" name="goal" value={formData.goal} onChange={changeHandler} placeholder="Goal" />
				<input type="text" name="by" value={formData.by} onChange={changeHandler} placeholder="By..." />
				<button>Submit Goal</button>
			</form>
		</>
	);
}
function ListOfGoals(props) {
	return (
		<ul>
			{props.allGoals.map((goal) => {
				return (
					<li>
						My goal is to [{goal.goal}], by {goal.by}
					</li>
				);
			})}
		</ul>
	);
}

export default function GoalSetting() {
	const [allGoals, updateAllGoals] = useState([]);
	// Update the array useState value
	const addGoal = (goal) => {
		updateAllGoals([...allGoals, goal]);
	};

	return (
		<div>
			<h4>GoalSetting</h4>
			<GoalForm onAdd={addGoal} />
			<ListOfGoals allGoals={allGoals} />
		</div>
	);
}
