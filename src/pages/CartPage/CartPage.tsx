import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  decrementQty,
  incrementQty,
  removeFromCart,
  clearCart,
} from '../../store/slices/cartSlice';
import {
  Wrapper,
  Title,
  Empty,
  List,
  Item,
  ItemImage,
  ItemTitle,
  ItemPrice,
  QtyControl,
  QtyButton,
  QtyValue,
  LineTotal,
  RemoveButton,
  Summary,
  Total,
  SummaryActions,
  ClearButton,
  CheckoutButton,
} from './CartPage.style';
import { selectCartItems, selectCartTotal } from '../../store/selectors';

// oxlint-disable-next-line max-lines-per-function
export const CartPage = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const total = useAppSelector(selectCartTotal);

  if (items.length === 0) {
    return (
      <Wrapper>
        <Title>Корзина</Title>
        <Empty>
          Корзина пуста. <Link to="/catalog">Перейти в каталог</Link>
        </Empty>
      </Wrapper>
    );
  }

  return (
    <Wrapper>
      <Title>Корзина</Title>

      <List>
        {items.map(({ product, qty }) => (
          <Item key={product.id}>
            <ItemImage src={product.image} alt={product.title} />

            <div>
              <ItemTitle>{product.title}</ItemTitle>
              <ItemPrice>${product.price.toFixed(2)} за шт.</ItemPrice>
            </div>

            <QtyControl>
              <QtyButton
                onClick={() => dispatch(decrementQty(product.id))}
                aria-label="Уменьшить количество"
              >
                −
              </QtyButton>
              <QtyValue>{qty}</QtyValue>
              <QtyButton
                onClick={() => dispatch(incrementQty(product.id))}
                aria-label="Увеличить количество"
              >
                +
              </QtyButton>
            </QtyControl>

            <div style={{ textAlign: 'right' }}>
              <LineTotal>${(product.price * qty).toFixed(2)}</LineTotal>
              <RemoveButton onClick={() => dispatch(removeFromCart(product.id))}>
                Удалить
              </RemoveButton>
            </div>
          </Item>
        ))}
      </List>

      <Summary>
        <Total>Итого: ${total.toFixed(2)}</Total>
        <SummaryActions>
          <ClearButton onClick={() => dispatch(clearCart())}>Очистить корзину</ClearButton>
          <CheckoutButton onClick={() => alert('Оформление заказа — заглушка')}>
            Оформить заказ
          </CheckoutButton>
        </SummaryActions>
      </Summary>
    </Wrapper>
  );
};
