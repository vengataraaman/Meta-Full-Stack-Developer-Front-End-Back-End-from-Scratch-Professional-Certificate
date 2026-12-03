// Just include the CSS here it will be taken by react app
import "./PropsAndChildren.css";
import Bag from "./components/Bag";
import Apples from "./components/Apples";
import Pears from "./components/Pears";

const styles = {
	color: "tomato",
	fontSize: "40px",
};

/* --------- Using Arrow Functions --------- */
const ArrowFuncComponent1 = function (props) {
	return <h4>ArrowFuncComponent1 - {props.first}</h4>;
};

const ArrowFuncComponent2 = (props) => {
	return <h4>ArrowFuncComponent2 - {props.first}</h4>;
};

const ArrowFuncComponent3 = (props) => <h4>ArrowFuncComponent3 - {props.first}</h4>;

const OneLinerComp = () => <h4>OneLinerComp</h4>;

/* -------------------------------------------- */

/* --------- Embedded JSX expressions --------- */
const EmbeddedJSXExpression = function (props) {
	const getRandomNum = () => Math.floor(Math.random() * 10) + 1;

	// Using ternary expressions in JSX
	return (
		<>
			<h4>EmbeddedJSXExpression {Math.random() >= 0.5 ? "Over 0.5" : "Under 0.5"}</h4>
			<h4>EmbeddedJSXExpression2 {getRandomNum()}</h4>
		</>
	);
};
/* -------------------------------------------- */

function Logo() {
	const avathar = "../../public/favicon.svg";
	const userPic = <img src={avathar} style={{ width: "20px", height: "20px" }} />;
	return userPic;
}

export default function PropsAndChildren() {
	return (
		<div>
			<h3>PropsAndChildren</h3>
			{/* <link rel="stylesheet" href="styles.css" /> */}

			{/* inline styles in JSX  */}
			{/* style object literal  */}

			{/* <h2 style={{ color: "tomato", fontSize: "40px", fontWeight: "bold" }}>PropsAndChildren</h2> */}
			{/* <h2 style={styles}>PropsAndChildren</h2> */}
			<h2 className="title-section">PropsAndChildren</h2>

			<div style={{ border: "1px solid gray", width: "50%", justifyContent: "center" }}>
				<ArrowFuncComponent1 first="Alice" />
				<ArrowFuncComponent2 first="Bob" />
				<ArrowFuncComponent3 first="Tom" />
				<OneLinerComp />
			</div>

			<EmbeddedJSXExpression />

			<Logo />

			<Bag>
				<Apples color="yellow" number="5" />
				<Pears friend="Vengat" />
			</Bag>
		</div>
	);
}
