import { Home } from "./pages/Home";
import { Locations } from "./pages/Locations";
import { Products } from "./pages/Products";


export const RouteList = [
    {path: '/home', element: <Home />},
    {path: '/products', element: < Products/>},
    {path: '/locations', element: <Locations />}
]