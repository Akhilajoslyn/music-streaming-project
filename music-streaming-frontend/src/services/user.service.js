import api from "./api";

/*
====================================
Get All Users
====================================
*/

export const getUsers = () => {
  return api.get("/users");
};

/*
====================================
Search Users
====================================
*/

export const searchUsers = (query) => {
  return api.get(
    "/users/search",

    {
      params: {
        q: query,
      },
    },
  );
};

/*
====================================
Update User Role
====================================
*/

export const updateUserRole = (
  userId,

  role,
) => {
  return api.patch(
    `/users/${userId}/role`,

    {
      role,
    },
  );
};

/*
====================================
Toggle User Status
====================================
*/

export const toggleUserStatus = (userId) => {
  return api.patch(`/users/${userId}/status`);
};

/*
====================================
Delete User
====================================
*/

export const deleteUser = (userId) => {
  return api.delete(`/users/${userId}`);
};
