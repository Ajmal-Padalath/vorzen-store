import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { theme } from '../styles/theme';
import { useCart } from '../context/CartContext';

const CartContainer = styled.div`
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

const CartContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const CartItems = styled.div`
  background: ${theme.gradients.card};
  border: 1px solid rgba(0, 240, 255, 0.2);
  border-radius: ${theme.borderRadius.lg};
  padding: 2rem;
`;

const CartItem = styled(motion.div)`
  display: grid;
  grid-template-columns: 100px 1fr auto;
  gap: 1.5rem;
  padding: 1.5rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);

  &:last-child {
    border-bottom: none;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const ItemImage = styled.img`
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: ${theme.borderRadius.md};
`;

const ItemDetails = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const ItemName = styled.h3`
  font-family: ${theme.fonts.heading};
  font-size: 1.1rem;
  color: ${theme.colors.light};
  margin: 0 0 0.5rem;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const ItemVariant = styled.p`
  font-family: ${theme.fonts.body};
  font-size: 0.9rem;
  color: ${theme.colors.textDark};
  margin: 0.25rem 0;
`;

const ItemPrice = styled.p`
  font-family: ${theme.fonts.body};
  font-size: 1.1rem;
  color: ${theme.colors.primary};
  font-weight: 600;
  margin: 0.5rem 0 0;
`;

const ItemActions = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  gap: 1rem;

  @media (max-width: 768px) {
    flex-direction: row;
    align-items: center;
  }
`;

const QuantityControl = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const QuantityButton = styled(motion.button)`
  background: rgba(0, 240, 255, 0.1);
  border: 1px solid rgba(0, 240, 255, 0.3);
  color: ${theme.colors.primary};
  width: 32px;
  height: 32px;
  border-radius: ${theme.borderRadius.sm};
  font-size: 1.2rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all ${theme.transitions.fast};

  &:hover {
    background: ${theme.colors.primary};
    color: ${theme.colors.dark};
  }
`;

const QuantityDisplay = styled.span`
  font-family: ${theme.fonts.body};
  font-size: 1rem;
  color: ${theme.colors.light};
  min-width: 30px;
  text-align: center;
`;

const RemoveButton = styled(motion.button)`
  background: transparent;
  border: 1px solid rgba(255, 0, 68, 0.3);
  color: ${theme.colors.error};
  padding: 0.5rem 1rem;
  border-radius: ${theme.borderRadius.sm};
  font-family: ${theme.fonts.body};
  font-size: 0.85rem;
  cursor: pointer;
  transition: all ${theme.transitions.fast};

  &:hover {
    background: ${theme.colors.error};
    color: ${theme.colors.light};
  }
`;

const CartSummary = styled.div`
  background: ${theme.gradients.card};
  border: 1px solid rgba(0, 240, 255, 0.2);
  border-radius: ${theme.borderRadius.lg};
  padding: 2rem;
  height: fit-content;
`;

const SummaryTitle = styled.h2`
  font-family: ${theme.fonts.heading};
  font-size: 1.5rem;
  color: ${theme.colors.light};
  margin: 0 0 1.5rem;
  text-transform: uppercase;
  letter-spacing: 2px;
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
  font-family: ${theme.fonts.body};
  color: ${theme.colors.textDark};
`;

const SummaryTotal = styled(SummaryRow)`
  font-size: 1.3rem;
  font-weight: 700;
  color: ${theme.colors.light};
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 1rem;
  margin-top: 1rem;
`;

const CheckoutButton = styled(motion.button)`
  width: 100%;
  background: ${theme.gradients.primary};
  border: none;
  color: ${theme.colors.dark};
  padding: 1.2rem;
  border-radius: ${theme.borderRadius.md};
  font-family: ${theme.fonts.body};
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  cursor: pointer;
  transition: all ${theme.transitions.normal};
  box-shadow: ${theme.shadows.button};
  margin-top: 1.5rem;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 24px rgba(0, 240, 255, 0.4);
  }
`;

const EmptyCart = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: ${theme.colors.textDark};
  font-family: ${theme.fonts.body};
  font-size: 1.2rem;
`;

const ContinueShopping = styled(Link)`
  display: inline-block;
  margin-top: 2rem;
  color: ${theme.colors.primary};
  text-decoration: none;
  font-weight: 600;
  transition: color ${theme.transitions.fast};

  &:hover {
    color: ${theme.colors.secondary};
  }
`;

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <CartContainer>
        <PageTitle>Your Cart</PageTitle>
        <EmptyCart>
          Your cart is empty
          <br />
          <ContinueShopping to="/products">Continue Shopping →</ContinueShopping>
        </EmptyCart>
      </CartContainer>
    );
  }

  return (
    <CartContainer>
      <PageTitle>Your Cart</PageTitle>
      <CartContent>
        <CartItems>
          {cart.map(item => (
            <CartItem
              key={`${item.id}-${item.selectedColor}-${item.selectedSize}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ItemImage src={item.image} alt={item.name} />
              <ItemDetails>
                <ItemName>{item.name}</ItemName>
                <ItemVariant>Color: {item.selectedColor}</ItemVariant>
                <ItemVariant>Size: {item.selectedSize}</ItemVariant>
                <ItemPrice>${item.price.toFixed(2)}</ItemPrice>
              </ItemDetails>
              <ItemActions>
                <QuantityControl>
                  <QuantityButton
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    -
                  </QuantityButton>
                  <QuantityDisplay>{item.quantity}</QuantityDisplay>
                  <QuantityButton
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    +
                  </QuantityButton>
                </QuantityControl>
                <RemoveButton
                  onClick={() => removeFromCart(item.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Remove
                </RemoveButton>
              </ItemActions>
            </CartItem>
          ))}
        </CartItems>

        <CartSummary>
          <SummaryTitle>Order Summary</SummaryTitle>
          <SummaryRow>
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </SummaryRow>
          <SummaryRow>
            <span>Shipping</span>
            <span>Free</span>
          </SummaryRow>
          <SummaryRow>
            <span>Tax</span>
            <span>${(cartTotal * 0.08).toFixed(2)}</span>
          </SummaryRow>
          <SummaryTotal>
            <span>Total</span>
            <span>${(cartTotal * 1.08).toFixed(2)}</span>
          </SummaryTotal>
          <CheckoutButton
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Proceed to Checkout
          </CheckoutButton>
        </CartSummary>
      </CartContent>
    </CartContainer>
  );
};

export default Cart;
