Cross-Cutting Concerns in React

Cross-cutting concerns are functionalities or features that are needed across multiple components,
pages, or modules in a React application.

2.  How to implement cross-cutting concerns in React
    React provides several approaches to handle cross-cutting concerns.

        A. Higher-Order Components (HOC)
            Higher-Order Component is a function that takes a component and returns a new component with additional functionality.

        B. Custom Hooks
            Custom hooks allow us to reuse stateful logic across multiple components.

        C. Context API
            Context API helps share common data across multiple components without passing props through every level.

        D. Axios Interceptors
            Interceptors help implement common HTTP request and response logic centrally.





The main difference is how they share the reusable logic.
- ---- HOC ----: Pass a component to a function and get an enhanced component back.
- ---- Render Props ---: Pass a function as a prop to a component, which uses that function to render UI.
