import Header from "./ui/Header";
import Nav from "./ui/Nav";
import Main from "./ui/Main";
import { Outlet } from "react-router-dom";
import Footer from "./ui/Footer";

const Layout = () => (
  <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }} data-bs-theme="dark">
    <Header />
    <Nav />
    <Main>
      <Outlet />
    </Main>
    <Footer />
  </div>
);

export default Layout