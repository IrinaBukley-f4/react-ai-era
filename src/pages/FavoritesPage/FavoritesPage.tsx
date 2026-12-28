import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { selectFavoriteProducts } from '../../store/selectors';
import { addToCart, decrementQty, incrementQty } from '../../store/slices/cartSlice';
import { toggleFavorite } from '../../store/slices/favoritesSlice';
import {
  Actions,
  Button,
  Card,
  Empty,
  EmptyLink,
  FavButton,
  Grid,
  Image,
  Price,
  ProductTitle,
  Title,
  Wrapper,
} from './FavoritesPage.styles';

// oxlint-disable-next-line max-lines-per-function
export const FavoritesPage = () => {
  const dispatch = useAppDispatch();
  const products = useAppSelector(selectFavoriteProducts);
  const cart = useAppSelector((s) => s.cart.items);

  if (products.length === 0) {
    return (
      <Wrapper>
        <Title>Избранное</Title>
        <Empty>
          Пока здесь ничего нет.
          <div>
            <Link to="/catalog">
              <EmptyLink>Перейти в каталог</EmptyLink>
            </Link>
          </div>
        </Empty>
      </Wrapper>
    );
  }

  return (
    <Wrapper>
      <Title>Избранное</Title>

      <Grid>
        {products.map((product) => {
          const cartItem = cart.get(product.id);
          const inCart = Boolean(cartItem);

          return (
            <Card key={product.id}>
              <Image src={product.image} alt={product.title} />
              <ProductTitle title={product.title}>{product.title}</ProductTitle>
              <Price>${product.price.toFixed(2)}</Price>

              <Actions>
                {inCart ? (
                  <>
                    <Button onClick={() => dispatch(decrementQty(product.id))}>−</Button>
                    <span
                      style={{
                        alignSelf: 'center',
                        minWidth: 24,
                        textAlign: 'center',
                      }}
                    >
                      {cartItem!.qty}
                    </span>
                    <Button onClick={() => dispatch(incrementQty(product.id))}>+</Button>
                  </>
                ) : (
                  <Button onClick={() => dispatch(addToCart(product.id))}>В корзину</Button>
                )}

                <FavButton
                  $active
                  onClick={() => dispatch(toggleFavorite(product.id))}
                  aria-label="Убрать из избранного"
                >
                  ★
                </FavButton>
              </Actions>
            </Card>
          );
        })}
      </Grid>
    </Wrapper>
  );
};
