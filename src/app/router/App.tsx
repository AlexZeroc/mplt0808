import React, { JSX } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../../pages/main";

export const App = (): JSX.Element => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );
};
