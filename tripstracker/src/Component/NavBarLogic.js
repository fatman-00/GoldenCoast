import { useCallback } from 'react';
import NavBarConfig from '../Data/NavbarConfigs';
export const useNavBarLogic = () => {
  const { logo, links, handleNavClick } = NavBarConfig;

  const onClick = useCallback((link) => {
    console.log('The button is beiong clicked');
    handleNavClick(link);
  }, [handleNavClick]);

  return {
    logo,
    links,
    onClick,
  };
};