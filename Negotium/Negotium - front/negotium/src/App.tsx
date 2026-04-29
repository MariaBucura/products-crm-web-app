import { Route, Routes } from "react-router-dom";
import { Login } from "./pages/Login";
import { RouteList } from "./Routes";
import { Navbar } from "./components/Navbar/Navbar";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/auth" element={<Login />} />
        <Route element={<Navbar />}>
        {RouteList.map((item) => (
          <Route path={item.path} element={item.element} />
        ))}
        </Route>
      </Routes>
      
    </div>
  )
}

export default App