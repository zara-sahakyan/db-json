import {Routes, Route} from 'react-router-dom';
import Layout from '../Layout';
import Registration from '../registration/Registration';
import Login from '../login/Login';
import {useEffect, useState} from 'react';
import Profile from '../Profile/Profile';

function AppRouter () {
  const [usersData, setUsersData] = useState ([]);

  useEffect (() => {
    fetch ('http://localhost:3005/users_data')
      .then (response => response.json ())
      .then (result => setUsersData (result));
  }, []);

  console.log (usersData);
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Registration />} />
        <Route path="login" element={<Login />} />
        <Route path="profile" element={<Profile />} />
      </Route>
    </Routes>
  );
}

export default AppRouter;
