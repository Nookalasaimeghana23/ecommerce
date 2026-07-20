import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { authUser } from "../../Context/authContext";

const Menu = () => {
  const obj = useContext(authUser);
  const { userdata, Logout } = obj;

  console.log(userdata);

  function invalidUser() {
    return (
      <>
        <li className="text-black">
          <NavLink to="/register">Register</NavLink>
        </li>
        <li className="text-black">
          <NavLink to="/login">Login</NavLink>
        </li>
      </>
    );
  }

  function validUser() {
    return (
      <>
        <li className="text-black">
          <NavLink to="#">
            {userdata.displayName}
          </NavLink>
        </li>

        <li>
          <button onClick={Logout}>Logout</button>
        </li>
      </>
    );
  }

  return (
    <>
      <nav>
        <ul className="flex gap-10">
          <li>
            <NavLink to="/">Home</NavLink>
          </li>

          <li>
            <NavLink to="/About">About</NavLink>
          </li>

          {userdata?.emailVerified ? validUser() : invalidUser()}
        </ul>
      </nav>
    </>
  );
};

export default Menu;