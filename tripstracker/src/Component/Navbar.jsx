import React from 'react';
import { useNavBarLogic } from './NavBarLogic';
import NavBarView from './NavBarView';

const NavBar = () => {
  const { logo, links, onClick } = useNavBarLogic();

  return (
    <NavBarView logo={logo} links={links} onClick={onClick} />
  );
};

export default NavBar;
