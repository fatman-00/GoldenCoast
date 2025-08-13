const NavBarConfig = {
  logo: "🚌TripsTracker",
  links: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label : 'Login' , href: "/login"},
    { label : 'Logout' , href: "/logout"}
  ],
  handleNavClick: (link) => {
    console.log("Navigating to:", link.href);
    // Add navigation logic here
  },
};

export default NavBarConfig;
