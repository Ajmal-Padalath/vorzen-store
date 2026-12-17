import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { theme } from '../styles/theme';

const CardContainer = styled(motion.div)`
  background: ${theme.gradients.card};
  border: 1px solid rgba(0, 240, 255, 0.2);
  border-radius: ${theme.borderRadius.lg};
  overflow: hidden;
  cursor: pointer;
  transition: all ${theme.transitions.normal};

  &:hover {
    border-color: ${theme.colors.primary};
    box-shadow: ${theme.shadows.glow};
    transform: translateY(-8px);
  }
`;

const ProductImage = styled.div`
  width: 100%;
  height: 300px;
  background: ${theme.colors.gray};
  position: relative;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform ${theme.transitions.normal};
  }

  &:hover img {
    transform: scale(1.1);
  }
`;

const ProductInfo = styled.div`
  padding: 1.5rem;
`;

const ProductName = styled.h3`
  font-family: ${theme.fonts.heading};
  font-size: 1.1rem;
  color: ${theme.colors.text};
  margin: 0 0 0.5rem;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const ProductCategory = styled.span`
  font-family: ${theme.fonts.body};
  font-size: 0.85rem;
  color: ${theme.colors.primary};
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const ProductPrice = styled.p`
  font-family: ${theme.fonts.body};
  font-size: 1.3rem;
  color: ${theme.colors.light};
  font-weight: 700;
  margin: 0.5rem 0;
`;

const FeaturedBadge = styled.span`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: ${theme.gradients.secondary};
  color: ${theme.colors.light};
  padding: 0.3rem 0.8rem;
  border-radius: ${theme.borderRadius.full};
  font-family: ${theme.fonts.body};
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const ProductCard = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`}>
      <CardContainer
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
        <ProductImage>
          <img src={product.image} alt={product.name} />
          {product.featured && <FeaturedBadge>Featured</FeaturedBadge>}
        </ProductImage>
        <ProductInfo>
          <ProductCategory>{product.category}</ProductCategory>
          <ProductName>{product.name}</ProductName>
          <ProductPrice>${product.price.toFixed(2)}</ProductPrice>
        </ProductInfo>
      </CardContainer>
    </Link>
  );
};

export default ProductCard;
