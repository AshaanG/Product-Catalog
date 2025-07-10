import Router from "./router/Router";
import { useAuthStore } from "./store/useAuthStore";
import { Toaster } from "react-hot-toast";
import { useEffect } from "react";
import CustomLoader from "./Components/customLoader/CustomLoader";

function App() {
  const { authUser, checkAuth, isCheckingAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isCheckingAuth && !authUser)
    return (
      <div className="flex justify-center items-center h-screen">
        <CustomLoader/>
      </div>
    );
  return (
    <div>
      <Router />
      <Toaster position="bottom-left" reverseOrder={false} />
    </div>
  );
}

export default App;
