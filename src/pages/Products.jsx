import { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { theme } from '../styles/theme';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const ProductsContainer = styled.div`
  min-height: 100vh;
  padding: 100px 2rem 2rem;
`;

const PageTitle = styled.h1`
  font-family: ${theme.fonts.heading};
  font-size: 3rem;
  color: ${theme.colors.light};
  text-align: center;
  margin-bottom: 2rem;
  text-transform: uppercase;
  letter-spacing: 3px;
`;

const FilterContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto 3rem;
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
`;

const FilterButton = styled(motion.button)`
  background: ${props => props.active ? theme.gradients.primary : 'transparent'};
  border: 1px solid ${props => props.active ? theme.colors.primary : 'rgba(0, 240, 255, 0.3)'};
  color: ${props => props.active ? theme.colors.dark : theme.colors.primary};
  padding: 0.75rem 2rem;
  border-radius: ${theme.borderRadius.full};
  font-family: ${theme.fonts.body};
  font-size: 1rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all ${theme.transitions.fast};

  &:hover {
    border-color: ${theme.colors.primary};
    box-shadow: ${theme.shadows.glow};
  }
`;

const ProductsGrid = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
`;

const NoProducts = styled.div`
  text-align: center;
  padding: 3rem;
  color: ${theme.colors.textDark};
  font-family: ${theme.fonts.body};
  font-size: 1.2rem;
`;

const Products = ({ categoryFilter = null }) => {
  const [activeFilter, setActiveFilter] = useState(categoryFilter || 'all');

  const filteredProducts = products.filter(product => {
    if (activeFilter === 'all') return true;
    return product.category === activeFilter;
  });

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'hoodies', label: 'Hoodies' },
    { id: 'tshirts', label: 'T-Shirts' },
  ];

  return (
    <ProductsContainer>
      <PageTitle>
        {categoryFilter ? categoryFilter.charAt(0).toUpperCase() + categoryFilter.slice(1) : 'Our Collection'}
      </PageTitle>
      
      <FilterContainer>
        {filters.map(filter => (
          <FilterButton
            key={filter.id}
            active={activeFilter === filter.id}
            onClick={() => setActiveFilter(filter.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {filter.label}
          </FilterButton>
        ))}
      </FilterContainer>

      <ProductsGrid>
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <NoProducts>No products found in this category.</NoProducts>
        )}
      </ProductsGrid>
    </ProductsContainer>
  );
};

export default Products;
