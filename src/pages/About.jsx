import styled from 'styled-components';
import { motion } from 'framer-motion';
import { theme } from '../styles/theme';

const AboutContainer = styled.div`
  min-height: 100vh;
  padding: 100px 2rem 2rem;
`;

const PageTitle = styled.h1`
  font-family: ${theme.fonts.heading};
  font-size: 3rem;
  color: ${theme.colors.light};
  text-align: center;
  margin-bottom: 3rem;
  text-transform: uppercase;
  letter-spacing: 3px;
`;

const ContentSection = styled.section`
  max-width: 1000px;
  margin: 0 auto 4rem;
`;

const SectionTitle = styled.h2`
  font-family: ${theme.fonts.heading};
  font-size: 2rem;
  color: ${theme.colors.primary};
  margin-bottom: 1.5rem;
  text-transform: uppercase;
  letter-spacing: 2px;
`;

const SectionText = styled.p`
  font-family: ${theme.fonts.body};
  font-size: 1.1rem;
  color: ${theme.colors.textDark};
  line-height: 1.8;
  margin-bottom: 1rem;
`;

const ValuesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const ValueCard = styled(motion.div)`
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

const ValueIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
`;

const ValueTitle = styled.h3`
  font-family: ${theme.fonts.heading};
  font-size: 1.3rem;
  color: ${theme.colors.light};
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const ValueDescription = styled.p`
  font-family: ${theme.fonts.body};
  color: ${theme.colors.textDark};
  line-height: 1.6;
`;

const StatsSection = styled.section`
  background: ${theme.colors.gray};
  padding: 4rem 2rem;
  margin: 4rem 0;
`;

const StatsGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  text-align: center;
`;

const StatNumber = styled.div`
  font-family: ${theme.fonts.heading};
  font-size: 3rem;
  color: ${theme.colors.primary};
  font-weight: 700;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  font-family: ${theme.fonts.body};
  font-size: 1rem;
  color: ${theme.colors.textDark};
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const About = () => {
  return (
    <AboutContainer>
      <PageTitle>About Vorzen</PageTitle>

      <ContentSection>
        <SectionTitle>Our Story</SectionTitle>
        <SectionText>
          Founded in 2024, Vorzen was born from a simple observation: athletes deserve better. 
          We noticed that while gym enthusiasts and cyclists pushed their limits, their apparel 
          often held them back. So we decided to change that.
        </SectionText>
        <SectionText>
          Our team of engineers, designers, and athletes came together to create performance 
          apparel that could keep up with the most demanding workouts and epic cycling adventures. 
          Every stitch, every fabric, every detail is engineered for excellence.
        </SectionText>
        <SectionText>
          Today, Vorzen is worn by athletes worldwide who share our passion for pushing boundaries 
          and refusing to settle for "good enough."
        </SectionText>
      </ContentSection>

      <ContentSection>
        <SectionTitle>Our Values</SectionTitle>
        <ValuesGrid>
          <ValueCard
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <ValueIcon>🔬</ValueIcon>
            <ValueTitle>Innovation</ValueTitle>
            <ValueDescription>
              We constantly push the boundaries of fabric technology and design to create 
              apparel that performs at the highest level.
            </ValueDescription>
          </ValueCard>
          <ValueCard
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <ValueIcon>💪</ValueIcon>
            <ValueTitle>Performance</ValueTitle>
            <ValueDescription>
              Every product is tested by real athletes in real conditions to ensure it delivers 
              when it matters most.
            </ValueDescription>
          </ValueCard>
          <ValueCard
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <ValueIcon>🌍</ValueIcon>
            <ValueTitle>Sustainability</ValueTitle>
            <ValueDescription>
              We're committed to reducing our environmental impact through responsible 
              manufacturing and sustainable materials.
            </ValueDescription>
          </ValueCard>
          <ValueCard
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <ValueIcon>⭐</ValueIcon>
            <ValueTitle>Quality</ValueTitle>
            <ValueDescription>
              We never compromise on quality. Our products are built to last through 
              countless workouts and adventures.
            </ValueDescription>
          </ValueCard>
        </ValuesGrid>
      </ContentSection>

      <StatsSection>
        <StatsGrid>
          <div>
            <StatNumber>50K+</StatNumber>
            <StatLabel>Athletes</StatLabel>
          </div>
          <div>
            <StatNumber>100%</StatNumber>
            <StatLabel>Performance Tested</StatLabel>
          </div>
          <div>
            <StatNumber>30+</StatNumber>
            <StatLabel>Countries</StatLabel>
          </div>
          <div>
            <StatNumber>4.9★</StatNumber>
            <StatLabel>Average Rating</StatLabel>
          </div>
        </StatsGrid>
      </StatsSection>

      <ContentSection>
        <SectionTitle>Our Mission</SectionTitle>
        <SectionText>
          To empower athletes worldwide with performance apparel that enhances their training, 
          boosts their confidence, and helps them achieve their goals. We believe that when you 
          look good and feel good, you perform better.
        </SectionText>
        <SectionText>
          Whether you're hitting the gym for an intense workout, embarking on a long cycling 
          journey, or pushing your limits in any sport, Vorzen is designed to be your trusted 
          companion every step of the way.
        </SectionText>
      </ContentSection>
    </AboutContainer>
  );
};

export default About;
