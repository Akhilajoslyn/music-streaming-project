import api from "./api";

/*
====================================
Get Profile
====================================
*/

export const getProfile = () => {
  return api.get("/profile");
};

/*
====================================
Update Profile
====================================
*/

export const updateProfile = (data) => {
  return api.put(
    "/profile",

    data,
  );
};

/*
====================================
Change Password
====================================
*/

export const changePassword = (data) => {
  return api.put(
    "/profile/password",

    data,
  );
};

/*
====================================
Update Profile Image
====================================
*/

export const updateProfileImage = (formData) => {
  return api.put(
    "/profile/image",

    formData,

    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );
};
