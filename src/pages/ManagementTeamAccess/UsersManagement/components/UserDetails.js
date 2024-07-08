import { nanoid } from "nanoid";
import React from "react";

const UserDetails = ({ user }) => {
  return <li key={nanoid()}>{user.email}</li>;
};

export default UserDetails;
