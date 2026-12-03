import { ButtonComp, ButtonCompEmbeddingExpression, ButtonCompMouseOver } from "./components/ButtonComp";
import ModeToggler from "./components/ModeToggler";

function EventHandlingInReact() {
	return (
		<>
			<div>EventHandlingInReact On Click</div>

			<div>
				<ButtonComp title="Click Me" />
				<ButtonCompMouseOver title="Mouse Hover" />
			</div>

			<div>
				<ButtonCompEmbeddingExpression />
			</div>

			<ModeToggler />
		</>
	);
}

export default EventHandlingInReact;
