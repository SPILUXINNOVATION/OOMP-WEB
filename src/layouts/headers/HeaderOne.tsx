'use client'

import UseSticky from '@/hooks/UseSticky';
import Link from 'next/link';
import NavMenu from './NavMenu';
import MobileMenus from './mobile-menus';
import React, { useCallback, useEffect, useState } from 'react';

import light_logo from "/assets/img/core-img/logo.png";
import dark_logo from "/assets/img/core-img/logo-white.png";


const HeaderOne = () => {

  const {sticky} = UseSticky()
  const [openMenu, setOpenMenu] = useState(false) 

  const handleResize = useCallback(() => {
    if (window.innerWidth <= 990) {
      setOpenMenu(false);
    }
  }, []);

  useEffect(() => { 
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [handleResize]);

  if(typeof window !== 'undefined') {
    require('bootstrap/dist/js/bootstrap');
  }


  return (
    <>

      <header className={`header-area ${sticky ? 'sticky-on' : ''} ${openMenu? 'mobile-menu-open' : ''}`}>
        <nav className="navbar navbar-expand-lg">
          <div className="container">

            <Link className="navbar-brand" href="/">
              <img className="light-logo" src="/assets/img/core-img/logo.png" alt="" />
              <img className="dark-logo" src="/assets/img/core-img/logo-white.png" alt="" />

            </Link>

            <button onClick={() => setOpenMenu(!openMenu)} className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#openoceanNav" aria-controls="openoceanNav" aria-expanded="false" aria-label="Toggle navigation"><i className="bi bi-grid"></i>
            </button>
            {openMenu && 
            <MobileMenus openMenu={openMenu} setOpenMenu={setOpenMenu} />
            }


            <div className="collapse navbar-collapse d-none d-xl-block" id="openoceanNav">
              <NavMenu />
              <div className="header-meta d-flex align-items-center ms-lg-auto">
                <Link className="btn btn-warning btn-sm rounded-pill" href="/connect-wallet">Connect Wallet</Link>

              </div>
            </div>


          </div>
        </nav>
      </header>

      
    </>
  );
};

export default HeaderOne;