import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { theme } from '../styles/theme';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const HomeContainer = styled.div`
  min-height: 100vh;
  padding-top: 80px;
`;

const HeroSection = styled.section`
  height: 90vh;
  background: linear-gradient(135deg, rgba(10, 10, 15, 0.9) 0%, rgba(26, 26, 46, 0.9) 100%),
    url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&h=1080&fit=crop');
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 2rem;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at center, rgba(0, 240, 255, 0.1) 0%, transparent 70%);
  }
`;

const HeroContent = styled(motion.div)`
  position: relative;
  z-index: 1;
  max-width: 800px;
`;

const HeroTitle = styled.h1`
  font-family: ${theme.fonts.heading};
  font-size: 4rem;
  color: ${theme.colors.light};
  margin-bottom: 1rem;
  text-transform: uppercase;
  letter-spacing: 4px;
  text-shadow: 0 0 40px rgba(0, 240, 255, 0.5);

  @media (max-width: 768px) {
    font-size: 2.5rem;
    letter-spacing: 2px;
  }
`;

const HeroSubtitle = styled.p`
  font-family: ${theme.fonts.body};
  font-size: 1.3rem;
  color: ${theme.colors.text};
  margin-bottom: 2rem;
  line-height: 1.6;
`;

const CTAButton = styled(Link)`
  display: inline-block;
  background: ${theme.gradients.primary};
  color: ${theme.colors.dark};
  padding: 1rem 3rem;
  border-radius: ${theme.borderRadius.full};
  font-family: ${theme.fonts.body};
  font-size: 1.1rem;
  font-weight: 700;
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 2px;
  transition: all ${theme.transitions.normal};
  box-shadow: ${theme.shadows.button};

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 24px rgba(0, 240, 255, 0.4);
  }
`;

const Section = styled.section`
  padding: 5rem 2rem;
  max-width: 1400px;
  margin: 0 auto;
`;

const SectionTitle = styled.h2`
  font-family: ${theme.fonts.heading};
  font-size: 2.5rem;
  color: ${theme.colors.light};
  text-align: center;
  margin-bottom: 3rem;
  text-transform: uppercase;
  letter-spacing: 3px;
  position: relative;

  &::after {
    content: '';
    display: block;
    width: 100px;
    height: 3px;
    background: ${theme.gradients.primary};
    margin: 1rem auto 0;
  }
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
`;

const FeaturesSection = styled.section`
  background: ${theme.colors.gray};
  padding: 5rem 2rem;
`;

const FeaturesGrid = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const FeatureCard = styled(motion.div)`
  background: ${theme.gradients.card};
  border: 1px solid rgba(0, 240, 255, 0.2);
  border-radius: ${theme.borderRadius.lg};
  padding: 2rem;
  text-align: center;
  transition: all ${theme.transitions.normal};

  &:hover {
    border-color: ${theme.colors.primary};
    box-shadow: ${theme.shadows.glow};
  }
`;

const FeatureIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
`;

const FeatureTitle = styled.h3`
  font-family: ${theme.fonts.heading};
  font-size: 1.3rem;
  color: ${theme.colors.light};
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const FeatureDescription = styled.p`
  font-family: ${theme.fonts.body};
  color: ${theme.colors.textDark};
  line-height: 1.6;
`;

const featuredProducts = products.filter(p => p.featured).slice(0, 4);

const Home = () => {
  return (
    <HomeContainer>
      <HeroSection>
        <HeroContent
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <HeroTitle>Vorzen</HeroTitle>
          <HeroSubtitle>
            Engineered performance apparel for gym enthusiasts and cyclists who demand excellence
          </HeroSubtitle>
          <CTAButton to="/products">Shop Collection</CTAButton>
        </HeroContent>
      </HeroSection>

      <Section>
        <SectionTitle>Featured Products</SectionTitle>
        <ProductsGrid>
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ProductsGrid>
      </Section>

      <FeaturesSection>
        <SectionTitle>Why Vorzen</SectionTitle>
        <FeaturesGrid>
          <FeatureCard
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <FeatureIcon>⚡</FeatureIcon>
            <FeatureTitle>Performance Fabric</FeatureTitle>
            <FeatureDescription>
              Advanced moisture-wicking technology keeps you dry during intense workouts and long rides.
            </FeatureDescription>
          </FeatureCard>
          <FeatureCard
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <FeatureIcon>🎯</FeatureIcon>
            <FeatureTitle>Precision Fit</FeatureTitle>
            <FeatureDescription>
              Ergonomically designed for maximum comfort and freedom of movement in any activity.
            </FeatureDescription>
          </FeatureCard>
          <FeatureCard
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <FeatureIcon>🔬</FeatureIcon>
            <FeatureTitle>Lab Tested</FeatureTitle>
            <FeatureDescription>
              Every garment undergoes rigorous testing to ensure durability and performance excellence.
            </FeatureDescription>
          </FeatureCard>
        </FeaturesGrid>
      </FeaturesSection>
    </HomeContainer>
  );
};

export default Home;
