Conditional Rendering in React

This project demonstrates the concept of conditional rendering in React by toggling between two components: a Login page and a Logout page. The app uses React state (useState) to track whether a user is logged in or not, and dynamically switches the displayed component based on that state.

Features
Login Component: 
1. Accepts username and email inputs.
2. Validates that fields are not empty before proceeding.
3. On successful login, switches to the Logout component.

Logout Component:
1. Displays a simple message confirming login.
2. Provides a logout button that resets state and returns to the Login component.


Conditional Rendering:
Controlled entirely through a useState (isLogged).

