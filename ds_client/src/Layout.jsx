import { Outlet } from "react-router-dom";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop.jsx";
// import Quotes from "./components/Quotes/Quotes.jsx";

function Layout() {
  return (
    <div className="flex flex-col min-h-screen w-full overflow-x-clip bg-gray-100">
      {/* Scroll Management */}
      <ScrollToTop />

      {/* Navigation */}
      <Header />

      {/* Optional Quotes */}
      {/* <Quotes /> */}

      {/* Main Content */}
      <main className="flex-grow w-full">
        <div
          className="
            w-full
            max-w-screen-2xl
            mx-auto
            px-4
            sm:px-6
            md:px-8
            lg:px-10
            xl:px-12
            py-0
            sm:py-6
            lg:py-0
        "
        >
          <Outlet />
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Layout;
