import { BrowserRouter } from "react-router-dom";
import { useEffect } from "react";
import { useAuth } from "./store/auth.context";
import { refreshRequest } from "./api/auth.api";
import { AppRoutes } from "./routes/appRoutes";

function App() {
  const { setAuth, clearAuth, isLoading, setIsLoading } = useAuth();

  useEffect(() => {
    console.log("fetching acesstoken");

    const initAuth = async () => {
      try {
        const { accessToken, user } = await refreshRequest();
        setAuth(user, accessToken);
      } catch {
        clearAuth();
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  if (isLoading)
    return (
      <div className="flex h-screen items-center justify-center text-ink">
        Loading editor...
      </div>
    );

  return (
    <BrowserRouter>
      <AppRoutes></AppRoutes>
    </BrowserRouter>
  );
}

export default App;
