import { useState } from "react";

// this is uncontrolled component
const ToDo = (props) => {
	return (
		<tr>
			<td>
				<label>{props.id}</label>
			</td>
			<td>
				<input />
			</td>
			<td>
				<label>{props.createdAt}</label>
			</td>
		</tr>
	);
};

function Keys_within_List_Component() {
	const [todos, setTodos] = useState([
		{ id: "todo1", createdAt: "18:00" },
		{ id: "todo2", createdAt: "20:30" },
	]);

	// here the complete list is reversed
	const reverseOrder = () => {
		// Reverse is a mutative operation , So we need to create a new arry
		setTodos([...todos].reverse());
	};

	console.log(todos);
	return (
		<div>
			<div>Keys_within_List_Component</div>
			<button onClick={reverseOrder}>Reverse</button>

			<table>
				<tbody>
					{todos.map((todo, index) => {
						return <ToDo key={todo.id} id={todo.id} createdAt={todo.createdAt} />;
					})}
				</tbody>
			</table>
		</div>
	);
}

export default Keys_within_List_Component;
