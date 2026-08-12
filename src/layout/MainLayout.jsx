import { Navbar } from "../components/Navbar";
import Footer from "../components/Footer";
import { Outlet } from "react-router";
import { PageTransition } from "../components/motion/page-transition";

const MainLayout = () => {
  return (
    <>
      <PageTransition>
        <Navbar />
        <main>
          <Outlet />
        </main>
        <Footer />
      </PageTransition>
    </>
  );
};

export default MainLayout;
