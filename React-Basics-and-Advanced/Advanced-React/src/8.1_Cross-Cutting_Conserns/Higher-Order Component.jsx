import React, { useEffect, useState } from "react";

// HOC (Higher-Order Component) is a function that takes a component and returns a new component with additional functionality.
// WrappedComponent is simply the original React component that you pass as an argument to a Higher-Order Component (HOC).

// Mouse HOC
// should start "with" ->  It expresses the enhancing nature of the technique.
const withMousePosition = (WrappedComponent) => {
	return (props) => {
		const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

		useEffect(() => {
			const handleMousePositionChange = (e) => {
				setMousePosition({ x: e.clientX, y: e.clientY });
			};

			window.addEventListener("mousemove", handleMousePositionChange);

			return () => {
				window.removeEventListener("mousemove", handleMousePositionChange);
			};
		}, []);

		return <WrappedComponent {...props} mousePosition={mousePosition} />;
	};
};

const PanelMouseLogger = ({ mousePosition }) => {
	if (!mousePosition) {
		return null;
	}

	return (
		<div className="BasicTracker">
			<p> Mouse position: </p>
			<dvi className="Row">
				<span> x: {mousePosition.x}</span>
				<span> y: {mousePosition.y}</span>
			</dvi>
		</div>
	);
};

const PointMouseLogger = ({ mousePosition }) => {
	if (!mousePosition) {
		return null;
	}

	return (
		<p>
			({mousePosition.x},{mousePosition.y})
		</p>
	);
};

const PointMouseTracker = withMousePosition(PointMouseLogger);
const PanelMouseTracker = withMousePosition(PanelMouseLogger);

export default function MouseLoggerHOC() {
	return (
		<div className="App">
			<div>MouseLoggerHOC</div>
			<header className="Header">Little Lemon Restarunt</header>

			<PanelMouseTracker />
			<PointMouseTracker />

			{/* <PanelMouseLogger />
			<PointMouseLogger /> */}
		</div>
	);
}
