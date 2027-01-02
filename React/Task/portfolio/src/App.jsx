import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./Components/Header";
import Login from "./Pages/Login";

const App = () => {
  const [userName, setUserName] = useState("");

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<Login setUserName={setUserName} />}
        />

        <Route
          path="/profile"
          element={<Header name={userName} />}
        />
      </Routes>
    </Router>
  );
};

export default App;