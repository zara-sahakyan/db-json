import {NavLink} from 'react-router-dom';

function Nav () {
  return (
    <nav>
      <NavLink to="/">Registration</NavLink>
      <NavLink to="login">Login</NavLink>
      <NavLink to="profile">Profile</NavLink>
    </nav>
  );
}

export default Nav;
