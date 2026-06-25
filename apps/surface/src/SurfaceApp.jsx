import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { BrowserRouter, NavLink, Route, Routes, useInRouterContext } from "react-router-dom";
import { AppButton, InfoCard } from "@mf/ui";
import { increment, selectCount } from "shell/store";

function SurfaceHome() {
  const count = useSelector(selectCount);
  const dispatch = useDispatch();

  return (
    <InfoCard title="Surface Home">
      <p>Surface page consuming Redux state from shell.</p>
      <p>
        Shared count: <strong>{count}</strong>
      </p>
      <AppButton onClick={() => dispatch(increment())}>Increment From Surface</AppButton>
    </InfoCard>
  );
}

function SurfaceInsights() {
  const count = useSelector(selectCount);

  return (
    <InfoCard title="Surface Insights">
      <p>Derived information on a sub-route in the surface app.</p>
      <p>Double checking hot ++ new cuiskojsldl refresh count view: {count * 2}</p>
    </InfoCard>
  );
}

function SurfaceRoutes() {
  return (
    <div>
      <h2>Surface App</h2>
      <nav style={{ display: "flex", gap: "12px", marginBottom: "14px" }}>
        <NavLink to="/">Overview</NavLink>
        <NavLink to="/surface/insights">Insights</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<SurfaceHome />} />
        <Route path="/insights" element={<SurfaceInsights />} />
      </Routes>
    </div>
  );
}

export default function SurfaceApp() {
  const inRouter = useInRouterContext();
  if (inRouter) {
    return <SurfaceRoutes />;
  }

  return (
    <BrowserRouter>
      <SurfaceRoutes />
    </BrowserRouter>
  );
}
