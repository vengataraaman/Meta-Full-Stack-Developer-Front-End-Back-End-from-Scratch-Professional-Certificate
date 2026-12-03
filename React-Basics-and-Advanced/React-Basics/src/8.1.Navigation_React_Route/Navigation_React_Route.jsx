import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import "./Navigation_React_Route.css";

function Home() {
  return <h1>Home Page</h1>;
}

function About() {
  return <h1>About Page</h1>;
}

function Contact() {
  return <h1>Contact Page</h1>;
}
const menuStyle = {};

function Navigation_React_Route() {
  return (
    // BrowserRouter is a wrapper that enables React Router to manage navigation using the browser's History API and URL.
    // Think of it like a navigation manager for your React application.
    // Routes and Route can be used only inside this 
    <BrowserRouter>
      <nav>
        {/*         
            1. Using a normal anchor tag (<a>) works in React!
            However, when you click the link:
            - The browser normally makes a new page request.
            - The current document reloads.
            - React may need to initialize the application again.
            - The user experience can feel slower.        
        */}

        {/* <a href="#">Home</a>
        <a href="/about">About</a>
        <a href="#">Contact</a> */}

        {/* 
            2. Using React Router (Link)
            Benefits:
            - Navigation happens without a full page reload.
            - React can update the displayed component.
            - Application state can be preserved.
            - Navigation feels smoother.
        */}

        <Link className="nav-item" to="/">Home</Link>
        <Link className="nav-item" to="/about">About</Link>
        <Link className="nav-item" to="/contact">Contact</Link>

        {/*             Difference between <a> and <Link>
            Feature                    <a>                  <Link>
            ------------------------------------------------------------
            Internal navigation        Yes                  Yes
            Full page reload            Normally yes         No
            React Router integration    No                   Yes
            Preserves app state         Not necessarily      Usually
            External websites           Yes                  Not intended for this 
        */}
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Navigation_React_Route;
