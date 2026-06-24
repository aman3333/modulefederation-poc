import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { BrowserRouter, NavLink, Route, Routes, useInRouterContext } from "react-router-dom";
import { AppButton, InfoCard } from "@mf/ui";
import { addByAmount, decrement, selectCount } from "shell/store";

function ValidateHome() {
  const dispatch = useDispatch();
  const count = useSelector(selectCount);

  return (
    <InfoCard title="Validate Home">
      <p>Validate screens also consume Redux state from shell.</p>
      <p>
        Shared count: <strong>{count}</strong>
      </p>
      <div style={{ display: "flex", gap: "10px" }}>
        <AppButton variant="secondary" onClick={() => dispatch(decrement())}>
          Decrement From Validate
        </AppButton>
        <AppButton onClick={() => dispatch(addByAmount(5))}>Add 5</AppButton>
      </div>
    </InfoCard>
  );
}

function ValidateChecks() {
  const count = useSelector(selectCount);

  return (
    <InfoCard title="Validate Checks">
      <p>Validation status route in validate app.</p>
      <p>Count is {count >= 0 ? "valid (non-negative)" : "invalid (negative)"}.</p>
    </InfoCard>
  );
}

function ValidateRoutes() {
  return (
    <div>
      <h2>Validate App</h2>
      <nav style={{ display: "flex", gap: "12px", marginBottom: "14px" }}>
        <NavLink to="/">Overview</NavLink>
        <NavLink to="/checks">Checks</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<ValidateHome />} />
        <Route path="/checks" element={<ValidateChecks />} />
      </Routes>
    </div>
  );
}

export default function ValidateApp() {
  const inRouter = useInRouterContext();
  if (inRouter) {
    return <ValidateRoutes />;
  }

  return (
    <BrowserRouter>
      <ValidateRoutes />
    </BrowserRouter>
  );
}
