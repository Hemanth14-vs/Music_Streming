import React from "react";
import AppRoutes from "./AppRoutes";
import { Header } from "./components";
import { Footer } from "./components";
import { PlayerBar } from "./components";

export default function App() {
  return (
    <div className="app-root" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header />
      <main style={{ flex: 1 }}>
        <AppRoutes />
      </main>
      <Footer />
      <PlayerBar />
    </div>
  );
}
