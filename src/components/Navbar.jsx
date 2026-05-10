

import React from "react"

function Navbar() {
  return (
    <nav>
      <div className="nav-inner">
        <div className="brand">Creative Studio</div>

        <div className="nav-links">
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
