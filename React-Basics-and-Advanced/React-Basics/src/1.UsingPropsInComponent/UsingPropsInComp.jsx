import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Header from "./components/Header";

export default function UsingPropsInComp() {
	return (
		<div>
			<Header name="Anna" color="purple" />
			<Nav />
			<Footer />
		</div>
	);
}
