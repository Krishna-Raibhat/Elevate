import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ReactNode } from "react";

const MainLayout = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <Navbar />
      <main className="container py-10">{children}</main>
      <Footer />
    </>
  );
};

export default MainLayout;
