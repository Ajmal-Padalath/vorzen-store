import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { theme } from '../styles/theme';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';

const ProductDetailContainer = styled.div`
  min-height: 100vh;
  padding: 100px 2rem 2rem;
`;

const BackButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: ${theme.colors.primary};
  text-decoration: none;
  font-family: ${theme.fonts.body};
  font-size: 1rem;
  margin-bottom: 2rem;
  transition: color ${theme.transitions.fast};

  &:hover {
    color: ${theme.colors.secondary};
  }
`;

const ProductContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ProductImage = styled(motion.div)`
  background: ${theme.colors.gray};
  border-radius: ${theme.borderRadius.lg};
  overflow: hidden;
  border: 1px solid rgba(0, 240, 255, 0.2);

  img {
    width: 100%;
    height: 600px;
    object-fit: cover;
  }

  @media (max-width: 768px) {
    img {
      height: 400px;
    }
  }
`;

const ProductInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const ProductCategory = styled.span`
  font-family: ${theme.fonts.body};
  font-size: 0.9rem;
  color: ${theme.colors.primary};
  text-transform: uppercase;
  letter-spacing: 2px;
  margin-bottom: 0.5rem;
`;

const ProductName = styled.h1`
  font-family: ${theme.fonts.heading};
  font-size: 2.5rem;
  color: ${theme.colors.light};
  margin: 0 0 1rem;
  text-transform: uppercase;
  letter-spacing: 2px;
`;

const ProductPrice = styled.p`
  font-family: ${theme.fonts.body};
  font-size: 2rem;
  color: ${theme.colors.light};
  font-weight: 700;
  margin-bottom: 1.5rem;
`;

const ProductDescription = styled.p`
  font-family: ${theme.fonts.body};
  font-size: 1.1rem;
  color: ${theme.colors.textDark};
  line-height: 1.8;
  margin-bottom: 2rem;
`;

const OptionsSection = styled.div`
  margin-bottom: 2rem;
`;

const OptionLabel = styled.label`
  font-family: ${theme.fonts.body};
  font-size: 1rem;
  color: ${theme.colors.text};
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 0.75rem;
  display: block;
`;

const OptionsContainer = styled.div`
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

const OptionButton = styled(motion.button)`
  background: ${props => props.selected ? theme.gradients.primary : 'transparent'};
  border: 1px solid ${props => props.selected ? theme.colors.primary : 'rgba(0, 240, 255, 0.3)'};
  color: ${props => props.selected ? theme.colors.dark : theme.colors.primary};
  padding: 0.75rem 1.5rem;
  border-radius: ${theme.borderRadius.md};
  font-family: ${theme.fonts.body};
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition: all ${theme.transitions.fast};

  &:hover {
    border-color: ${theme.colors.primary};
  }
`;

const AddToCartButton = styled(motion.button)`
  background: ${theme.gradients.primary};
  border: none;
  color: ${theme.colors.dark};
  padding: 1.2rem 2rem;
  border-radius: ${theme.borderRadius.md};
  font-family: ${theme.fonts.body};
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  cursor: pointer;
  transition: all ${theme.transitions.normal};
  box-shadow: ${theme.shadows.button};
  margin-top: 1rem;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 24px rgba(0, 240, 255, 0.4);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

const ErrorMessage = styled.div`
  color: ${theme.colors.error};
  font-family: ${theme.fonts.body};
  font-size: 0.9rem;
  margin-top: 0.5rem;
`;

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [error, setError] = useState('');
  const [added, setAdded] = useState(false);

  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <ProductDetailContainer>
        <ProductContent>
          <div>Product not found</div>
        </ProductContent>
      </ProductDetailContainer>
    );
  }

  const handleAddToCart = () => {
    if (!selectedColor || !selectedSize) {
      setError('Please select color and size');
      return;
    }

    addToCart({
      ...product,
      selectedColor,
      selectedSize,
    });

    setAdded(true);
    setError('');
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <ProductDetailContainer>
      <BackButton to="/products">
        ← Back to Products
      </BackButton>

      <ProductContent>
        <ProductImage
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <img src={product.image} alt={product.name} />
        </ProductImage>

        <ProductInfo
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <ProductCategory>{product.category}</ProductCategory>
          <ProductName>{product.name}</ProductName>
          <ProductPrice>${product.price.toFixed(2)}</ProductPrice>
          <ProductDescription>{product.description}</ProductDescription>

          <OptionsSection>
            <OptionLabel>Color</OptionLabel>
            <OptionsContainer>
              {product.colors.map(color => (
                <OptionButton
                  key={color}
                  selected={selectedColor === color}
                  onClick={() => setSelectedColor(color)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {color}
                </OptionButton>
              ))}
            </OptionsContainer>
          </OptionsSection>

          <OptionsSection>
            <OptionLabel>Size</OptionLabel>
            <OptionsContainer>
              {product.sizes.map(size => (
                <OptionButton
                  key={size}
                  selected={selectedSize === size}
                  onClick={() => setSelectedSize(size)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {size}
                </OptionButton>
              ))}
            </OptionsContainer>
          </OptionsSection>

          <AddToCartButton
            onClick={handleAddToCart}
            disabled={added}
            whileHover={{ scale: added ? 1 : 1.02 }}
            whileTap={{ scale: added ? 1 : 0.98 }}
          >
            {added ? '✓ Added to Cart' : 'Add to Cart'}
          </AddToCartButton>
          {error && <ErrorMessage>{error}</ErrorMessage>}
        </ProductInfo>
      </ProductContent>
    </ProductDetailContainer>
  );
};

export default ProductDetail;
