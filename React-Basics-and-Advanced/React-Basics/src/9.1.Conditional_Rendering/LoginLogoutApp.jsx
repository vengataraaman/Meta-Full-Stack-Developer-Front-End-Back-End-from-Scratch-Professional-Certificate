import React, { useState } from "react";

function LoginButton(props) {
  return <button onClick={props.onLogin}>LoginIn</button>;
}

function LogoutButton(props) {
  return <button onClick={props.onLogout}>Logout</button>;
}

function LoginLogoutApp() {
  const [loggedIn, setLoggedIn] = useState(true);

  const onLogin = () => {
    console.log("onLogin clicked");
    setLoggedIn(true);
  };
  const onLogout = () => {
    console.log("onLogout clicked");
    setLoggedIn(false);
  };

  return (
    <div>
      <div>---- LoginLogoutApp ----</div>
      {loggedIn ? (
        <>
          <div> Showing Home Page </div>
          <LogoutButton onLogout={onLogout} />
        </>
      ) : (
        <LoginButton onLogin={onLogin} />
      )}
    </div>
  );
}

export default LoginLogoutApp;
