import { Route, Routes } from "react-router-dom"
import HomePage from "./pages/public_page/Home"
import HalamanBarangHilangPublic from "./pages/public_page/BarangHilangPublic"
import { Toaster } from "react-hot-toast"
import HalamanLogin from "./pages/auth_page/Login"
import Halaman404 from "./components/not_found/NotFound"
import GuestRoute from "./route/GuestRoute"
import PrivateRoute from "./route/PrivateRoute"
import HalamanBarangHilangAdmin from "./pages/admin_page/HalamanBarangHilangAdmin"
import DetailBarangHilangAdmin from "./pages/admin_page/DetailBarangHilangAdmin"
import DetailBarangHilangPublic from "./pages/public_page/DetailBarangHilangPublic"
import HalamanAdminManagementSuperAdmin from "./pages/admin_page/HalamanAdminManagementSuperAdmin"
import SuperAdminRoute from "./route/SuperAdminRoute"

function App() {
  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />

      <Routes>
        <Route element={<GuestRoute />}>
          <Route path="/portal-website-mbg-kampus/masuk" element={<HalamanLogin />} />
          <Route path="/barang-hilang" element={<HalamanBarangHilangPublic />} />
          <Route path="/barang-hilang/:id" element={<DetailBarangHilangPublic />} />
        </Route>

        <Route path="/" element={<HomePage />} />

        <Route element={<PrivateRoute />}>
          <Route path="/portal-akses-admin-mbg-kampus/barang-hilang" element={<HalamanBarangHilangAdmin />} />
          <Route path="/portal-akses-admin-mbg-kampus/barang-hilang/:id" element={<DetailBarangHilangAdmin />} />
        </Route>

        <Route element={< SuperAdminRoute />}>
          <Route path="/portal-akses-admin-mbg-kampus/petugas-admin" element={<HalamanAdminManagementSuperAdmin />} />
        </Route>

        <Route path="*" element={<Halaman404 />} />
      </Routes>
    </>
  )
}

export default App
