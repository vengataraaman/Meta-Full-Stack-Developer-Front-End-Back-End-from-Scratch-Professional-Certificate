import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import TransformingLists from "./1.1_Transforming_List/TransformingLists";
import UncontrolledVsControlledForm from "./1.2_UncontrolledVsControlledForms/UncontrolledVsControlledForm";
import FeedbackForm from "./1.3_Feedback_ControlledFormComponent/FeedbackForm";
import RegistrationForm from "./1.4_Create_Registration_Form/RegistrationForm";
import LightDarkThemeSwitcher from "./2.1_Context_Light-Dark_Theme_Switcher/LightDarkThemeSwitcher";
import UseMemo_Hooks_React from "./3.1_Memo/UseMemo_Hooks_React";
import GoalSetting from "./3.2_UseStateHooks/GoalSetting";
import UseEffectHooksDemo from "./3.3_UseEffectHooks/UseEffectHooksDemo";
import FetchingData from "./4.1_Fetching_Data_With_Hooks/FetchingData";
import UseReducerHooksDemo from "./5.1_useReducer_Hooks/UseReducerHooksDemo";
import UseRefHookDemo from "./6.1_useRef_Hooks/UseRefHookDemo";
import LiveOrders from "./7.1_Manipulating_children_dynamically/LiveOrders";
import MouseLoggerHOC from "./8.1_Cross-Cutting_Conserns/Higher-Order Component";
import RenderProps from "./8.1_Cross-Cutting_Conserns/RenderProps";
import MouseLoggerUsingRenderProps from "./8.1_Cross-Cutting_Conserns/MouseLoggerUsingRenderProps";

function App() {
	const [count, setCount] = useState(0);

	return (
		// <TransformingLists />
		// <UncontrolledVsControlledForm />
		// <FeedbackForm />
		// <RegistrationForm />
		// <LightDarkThemeSwitcher />
		// <UseMemo_Hooks_React />
		// <GoalSetting />
		// <UseEffectHooksDemo />
		// <FetchingData />
		// <UseReducerHooksDemo />
		// <UseRefHookDemo />
		// <LiveOrders />
		// <MouseLoggerHOC />
		// <RenderProps />
		<MouseLoggerUsingRenderProps />

		// <>
		//   <section id="center">
		//     <div className="hero">
		//       <img src={heroImg} className="base" width="170" height="179" alt="" />
		//       <img src={reactLogo} className="framework" alt="React logo" />
		//       <img src={viteLogo} className="vite" alt="Vite logo" />
		//     </div>
		//     <div>
		//       <h1>Get started</h1>
		//       <p>
		//         Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
		//       </p>
		//     </div>
		//     <button
		//       type="button"
		//       className="counter"
		//       onClick={() => setCount((count) => count + 1)}
		//     >
		//       Count is {count}
		//     </button>
		//   </section>

		//   <div className="ticks"></div>

		//   <section id="next-steps">
		//     <div id="docs">
		//       <svg className="icon" role="presentation" aria-hidden="true">
		//         <use href="/icons.svg#documentation-icon"></use>
		//       </svg>
		//       <h2>Documentation</h2>
		//       <p>Your questions, answered</p>
		//       <ul>
		//         <li>
		//           <a href="https://vite.dev/" target="_blank">
		//             <img className="logo" src={viteLogo} alt="" />
		//             Explore Vite
		//           </a>
		//         </li>
		//         <li>
		//           <a href="https://react.dev/" target="_blank">
		//             <img className="button-icon" src={reactLogo} alt="" />
		//             Learn more
		//           </a>
		//         </li>
		//       </ul>
		//     </div>
		//     <div id="social">
		//       <svg className="icon" role="presentation" aria-hidden="true">
		//         <use href="/icons.svg#social-icon"></use>
		//       </svg>
		//       <h2>Connect with us</h2>
		//       <p>Join the Vite community</p>
		//       <ul>
		//         <li>
		//           <a href="https://github.com/vitejs/vite" target="_blank">
		//             <svg
		//               className="button-icon"
		//               role="presentation"
		//               aria-hidden="true"
		//             >
		//               <use href="/icons.svg#github-icon"></use>
		//             </svg>
		//             GitHub
		//           </a>
		//         </li>
		//         <li>
		//           <a href="https://chat.vite.dev/" target="_blank">
		//             <svg
		//               className="button-icon"
		//               role="presentation"
		//               aria-hidden="true"
		//             >
		//               <use href="/icons.svg#discord-icon"></use>
		//             </svg>
		//             Discord
		//           </a>
		//         </li>
		//         <li>
		//           <a href="https://x.com/vite_js" target="_blank">
		//             <svg
		//               className="button-icon"
		//               role="presentation"
		//               aria-hidden="true"
		//             >
		//               <use href="/icons.svg#x-icon"></use>
		//             </svg>
		//             X.com
		//           </a>
		//         </li>
		//         <li>
		//           <a href="https://bsky.app/profile/vite.dev" target="_blank">
		//             <svg
		//               className="button-icon"
		//               role="presentation"
		//               aria-hidden="true"
		//             >
		//               <use href="/icons.svg#bluesky-icon"></use>
		//             </svg>
		//             Bluesky
		//           </a>
		//         </li>
		//       </ul>
		//     </div>
		//   </section>

		//   <div className="ticks"></div>
		//   <section id="spacer"></section>
		// </>
	);
}

export default App;
