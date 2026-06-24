import React, { Suspense } from "react";
import { NavLink, Route, Routes } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AppButton, InfoCard } from "@mf/ui";
import { decrement, increment, selectCount } from "./store";

const SurfaceApp = React.lazy(() => import("surface/SurfaceApp"));
const ValidateApp = React.lazy(() => import("validate/ValidateApp"));

function HomePage() {
  const dispatch = useDispatch();
  const count = useSelector(selectCount);

  return (
    <InfoCard title="Shell Dashboard">
      <p>This shell owns Redux state, global layout, and host routing.</p>
      <p>
        Shared counter from shell store: <strong>{count}</strong>
      </p>
      <div className="button-row">
        <AppButton onClick={() => dispatch(increment())}>Increment</AppButton>
        <AppButton variant="secondary" onClick={() => dispatch(decrement())}>
          Decrement
        </AppButton>
      </div>
    </InfoCard>
  );
}

export default function App() {
  return (
    <div className="shell-layout">
      <header className="shell-header">Module Federation Shell</header>
      <aside className="shell-drawer">
        <nav>
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/surface">Surface App</NavLink>
          <NavLink to="/validate">Validate App</NavLink>
        </nav>
      </aside>
      <main className="shell-content">
        <Suspense fallback={<p>Loading remote app...</p>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/surface/*" element={<SurfaceApp />} />
            <Route path="/validate/*" element={<ValidateApp />} />
          </Routes>
        </Suspense>
      </main>
      <footer className="shell-footer">Shared footer from shell</footer>
    </div>
  );
}
