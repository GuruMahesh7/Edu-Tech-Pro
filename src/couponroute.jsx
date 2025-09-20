import { Navigate } from "react-router-dom";
import Cookies from "js-cookie";

function CouponRoute({ children }) {
  const coupon = Cookies.get("coupon");

  if (!coupon) {
    return <Navigate to="/invalid-token" replace />;
  }

  return children;
}

export default CouponRoute;
