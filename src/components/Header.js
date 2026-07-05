import React from "react";
import useMagnet from "../hooks/useMagnet";

export default function Header() {
  const magnet = useMagnet();

  const RocketIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M12 2C12 2 7 6.5 7 13H17C17 6.5 12 2 12 2Z"
      fill="#f1861e"
    />
    <path
      d="M9 13V17C9 17 10.5 18.5 12 18.5C13.5 18.5 15 17 15 17V13H9Z"
      fill="#f1861e"
    />
    <path
      d="M10.5 18.5L9 22H15L13.5 18.5"
      fill="#d9720f"
    />
    {/* Left flame */}
    <path d="M7 13C7 13 5 13.5 4.5 15.5C6 15 7 14 7 13Z" fill="#f1861e" opacity="0.7"/>
    {/* Right flame */}
    <path d="M17 13C17 13 19 13.5 19.5 15.5C18 15 17 14 17 13Z" fill="#f1861e" opacity="0.7"/>
    {/* Window */}
    <circle cx="12" cy="9.5" r="1.5" fill="white" opacity="0.9"/>
  </svg>
);

  return (
    <header>
      <nav>
        <div className="logo">
          <RocketIcon />STRATEGY
        </div>
        <div className="nav-links">
          <a href="#acerca">Quiénes somos</a>
          <a href="#proceso">Cómo trabajamos</a>
          <a href="#servicios">Servicios</a>
          <a href="#vision">Visión</a>
        </div>
        <a
          href="#cta"
          className="nav-btn mag"
          ref={magnet.ref}
          onMouseMove={magnet.onMouseMove}
          onMouseLeave={magnet.onMouseLeave}
        >
          Hablemos
        </a>
      </nav>
    </header>
  );
}
