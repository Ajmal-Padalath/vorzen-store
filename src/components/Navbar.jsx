import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { theme } from '../styles/theme';

const NavContainer = styled(motion.nav)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(10, 10, 15, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(0, 240, 255, 0.2);
  z-index: 1000;
  padding: 1rem 2rem;
`;

const NavContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled(Link)`
  font-family: ${theme.fonts.heading};
  font-size: 1.8rem;
  font-weight: 700;
  color: ${theme.colors.primary};
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 2px;
  text-shadow: ${theme.shadows.glow};

  &:hover {
    color: ${theme.colors.secondary};
    text-shadow: ${theme.shadows.glowSecondary};
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;

  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled(Link)`
  font-family: ${theme.fonts.body};
  font-size: 1rem;
  font-weight: 500;
  color: ${theme.colors.text};
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 1px;
  transition: color ${theme.transitions.fast};

  &:hover {
    color: ${theme.colors.primary};
  }
`;

const CartButton = styled(Link)`
  position: relative;
  background: ${theme.gradients.primary};
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: ${theme.borderRadius.full};
  color: ${theme.colors.dark};
  font-family: ${theme.fonts.body};
  font-weight: 600;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  transition: transform ${theme.transitions.fast}, box-shadow ${theme.transitions.fast};

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.button};
  }
`;

const CartCount = styled.span`
  background: ${theme.colors.secondary};
  color: ${theme.colors.light};
  font-size: 0.8rem;
  font-weight: 700;
  padding: 0.2rem 0.6rem;
  border-radius: ${theme.borderRadius.full};
  min-width: 24px;
  text-align: center;
`;

const MobileMenu = styled.button`
  display: none;
  background: none;
  border: none;
  color: ${theme.colors.primary};
  font-size: 1.5rem;
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;

const Navbar = () => {
  const { cartCount } = useCart();

  return (
    <NavContainer
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <NavContent>
        <Logo to="/">Vorzen</Logo>
        <NavLinks>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/hoodies">Hoodies</NavLink>
          <NavLink to="/tshirts">T-Shirts</NavLink>
          <NavLink to="/about">About</NavLink>
        </NavLinks>
        <CartButton to="/cart">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          <CartCount>{cartCount}</CartCount>
        </CartButton>
        <MobileMenu>☰</MobileMenu>
      </NavContent>
    </NavContainer>
  );
};

export default Navbar;
