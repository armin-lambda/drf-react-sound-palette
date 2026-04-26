import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import SiteHeader from "./components/site-header/SiteHeader";
import routes from "./routes";


const App = () => {
    return (
        <Router>
            <div className="page-layout">
                <SiteHeader />
                <Routes>
                    {routes.map((route, index) => (
                        <Route
                            key={index}
                            path={route.path}
                            element={route.element}
                        />
                    ))}
                </Routes>
            </div>
        </Router>
    );
};

export default App;
