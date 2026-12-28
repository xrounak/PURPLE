import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Login } from "./pages/login/Login";
import Project from "./pages/projects/Project";
import HomeLayout from "./components/layouts/HomeLayout";
import { useEffect,useState } from "react";
import { useAuth } from "./store/auth.context";
import { refreshRequest } from "./api/auth.api";
import HomePage from "./pages/Home/HomePage";

function App() {
  const { setAuth,clearAuth } = useAuth();
  const [loading,setLoading] = useState(true);

  useEffect(() => {

    console.log("fetching acesstoken")
    
    const initAuth = async () => {
      try {
        const { accessToken, user } = await refreshRequest();
        setAuth(user, accessToken);
      } catch {
        clearAuth();
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  if(loading)return( <div>Loading...</div>)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeLayout />}>
        <Route path="/" element={<HomePage/>}/>
          <Route path="/project" element={<Project />} />
          <Route path="/login" element={<Login />}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
