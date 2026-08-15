import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Har baar jab path change ho, top par scroll kar do
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;