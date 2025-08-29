import React from 'react'

function Header() {
  return (
    <>
      <nav class="navbar bg-dark navbar-dark navbar-expand-md fixed-top">
        <div class="container-fluid">
          <a href="" class="navbar-brand">
            <img src="https://pn-paul.netlify.app/image/ff-logo-02.png" alt="" class="weblogo"/>
          </a>
           {/* menu-div start  */}
          <div class="menu">
            <ul class="navbar-nav">
              <li><a href="" class="nav-link">Home</a></li>
              <li><a href="" class="nav-link">About</a></li>
              <li><a href="" class="nav-link">Brand</a></li>
              <li><a href="" class="nav-link">OurTeam</a></li>
              <li><a href="" class="nav-link">Contact</a></li>
              <li><a href="" class="nav-link">PressRelease</a></li>
              <li><a href="" class="nav-link">Carrers</a></li>
            </ul>
          </div>
        </div>
        {/* menu-div end  */}

      </nav>
    </>
  )
}

export default Header