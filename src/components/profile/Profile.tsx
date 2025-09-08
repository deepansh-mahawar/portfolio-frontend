"use client";

import React from "react";
import {
  ProfileContainer,
  ProfileImage,
  ProfileImageContainer,
} from "./styled";

const Profile = () => {
  return (
    <ProfileContainer>
      <div>
        <h1>Deepanshu Mahawar</h1>
        <h3>Junior Software Engineer</h3>
      </div>
      <ProfileImageContainer>
        <ProfileImage src="/profile.png" alt="Deepanshu Mahawar" />
      </ProfileImageContainer>
    </ProfileContainer>
  );
};

export default Profile;
