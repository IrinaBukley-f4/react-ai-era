import { Link, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { addToCart, decrementQty, incrementQty } from '../../store/slices/cartSlice';
import { toggleFavorite } from '../../store/slices/favoritesSlice';
import {
  Actions,
  BackLink,
  Button,
  Category,
  Description,
  FavButton,
  Image,
  Info,
  Layout,
  NotFound,
  Price,
  QtyButton,
  QtyControl,
  QtyValue,
  Rating,
  Title,
  Wrapper,
} from './ProductPage.styles';

export const ProductPage = () => {
  const { id } = useParams();
  const productId = Number(id);
  const dispatch = useAppDispatch();

  const product = useAppSelector((s) => s.catalog.items.get(productId));
  const catalogStatus = useAppSelector((s) => s.catalog.status);
  const cartItem = useAppSelector((s) => s.cart.items.get(productId));
  const isFav = useAppSelector((s) => s.favorites.ids.has(productId));

  if (!product) {
    return (
      <Wrapper>
        <Link to="/catalog">
          <BackLink>← Назад в каталог</BackLink>
        </Link>
        <NotFound>{catalogStatus === 'loading' ? 'Загрузка товара…' : 'Товар не найден.'}</NotFound>
      </Wrapper>
    );
  }

  const inCart = Boolean(cartItem);

  return (
    <Wrapper>
      <Link to="/catalog">
        <BackLink>← Назад в каталог</BackLink>
      </Link>

      <Layout>
        <Image src={product.image} alt={product.title} />

        <Info>
          <Category>{product.category}</Category>
          <Title>{product.title}</Title>
          {product.rating && (
            <Rating>
              ★ {product.rating.rate} ({product.rating.count} отзывов)
            </Rating>
          )}
          <Price>${product.price.toFixed(2)}</Price>
          <Description>{product.description}</Description>

          <Actions>
            {inCart ? (
              <QtyControl>
                <QtyButton
                  onClick={() => dispatch(decrementQty(product.id))}
                  aria-label="Уменьшить количество"
                >
                  −
                </QtyButton>
                <QtyValue>{cartItem!.qty}</QtyValue>
                <QtyButton
                  onClick={() => dispatch(incrementQty(product.id))}
                  aria-label="Увеличить количество"
                >
                  +
                </QtyButton>
              </QtyControl>
            ) : (
              <Button onClick={() => dispatch(addToCart(product.id))}>В корзину</Button>
            )}

            <FavButton
              $active={isFav}
              onClick={() => dispatch(toggleFavorite(product.id))}
              aria-label={isFav ? 'Убрать из избранного' : 'В избранное'}
            >
              {isFav ? '★' : '☆'}
            </FavButton>
          </Actions>
        </Info>
      </Layout>
    </Wrapper>
  );
};
