import React from "react";
import ReactDOM from "react-dom/client";
import Restaurants from "./component/Resturent";
import Home from "./component/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Resturentmenu from "./component/Resturentmenu";
import Secondaryhome from "./component/Secondaryhome";
import { Provider } from "react-redux";
import store from "./component/store";
function App() {
  return (
    <Provider store={store}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route element={<Secondaryhome/>} >
        <Route path="/restaurants" element={<Restaurants/>} />
        <Route path="/city/delhi/:id" element={<Resturentmenu/>} />
        </Route>
      </Routes>
    </BrowserRouter>
    </Provider>        
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);         