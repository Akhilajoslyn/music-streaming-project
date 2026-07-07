import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword";

import Home from "../pages/user/Home";
import Search from "../pages/user/Search";
import Playlist from "../pages/user/Playlist";
import Favorites from "../pages/user/Favorites";
import History from "../pages/user/History";
import Profile from "../pages/user/Profile";

import Dashboard from "../pages/admin/Dashboard";
import Songs from "../pages/admin/Songs";
import Artists from "../pages/admin/Artists";
import Albums from "../pages/admin/Albums";
import Genres from "../pages/admin/Genres";

import NotFound from "../pages/NotFound";

import AuthLayout from "../layouts/AuthLayout";

import ProtectedRoute from "./ProtectedRoute";
import AdminRoute from "./AdminRoute";

import AdminLayout from "../layouts/AdminLayout";

import Users from "../pages/admin/Users";

import PlaylistDetails from "../pages/user/PlaylistDetails";

import ArtistDetails from "../pages/user/ArtistDetails";

import AlbumDetails from "../pages/user/AlbumDetails";

function AppRoutes() {
  return (
    <Routes>
      {/* ==========================
                Public Routes
            ========================== */}

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route path="/reset-password/:token" element={<ResetPassword />} />
      </Route>

      {/* ==========================
                Protected User Routes
            ========================== */}

      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />

          <Route path="/search" element={<Search />} />

          <Route path="/playlist" element={<Playlist />} />

          <Route path="/playlist/:playlistId" element={<PlaylistDetails />} />

          <Route path="/artists/:artistId" element={<ArtistDetails />} />

          <Route path="/albums/:albumId" element={<AlbumDetails />} />

          <Route path="/favorites" element={<Favorites />} />

          <Route path="/history" element={<History />} />

          <Route path="/profile" element={<Profile />} />
        </Route>
      </Route>
      {/* ==========================
    Admin Routes
========================== */}

      <Route element={<AdminRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<Dashboard />} />

          <Route path="/admin/songs" element={<Songs />} />

          <Route path="/admin/artists" element={<Artists />} />

          <Route path="/admin/albums" element={<Albums />} />

          <Route path="/admin/genres" element={<Genres />} />

          <Route path="/admin/users" element={<Users />} />
        </Route>
      </Route>
      {/* ==========================
                404
            ========================== */}

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
