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
import type { Product } from '../../store/types';

const ProductNotFound = ({ loading }: { loading: boolean }) => (
  <Wrapper>
    <Link to="/catalog">
      <BackLink>← Назад в каталог</BackLink>
    </Link>
    <NotFound>{loading ? 'Загрузка товара…' : 'Товар не найден.'}</NotFound>
  </Wrapper>
);

interface ProductActionsProps {
  productId: number;
  qty?: number;
  isFav: boolean;
}

const ProductActions = ({ productId, qty, isFav }: ProductActionsProps) => {
  const dispatch = useAppDispatch();
  const inCart = Boolean(qty);

  return (
    <Actions>
      {inCart ? (
        <QtyControl>
          <QtyButton
            onClick={() => dispatch(decrementQty(productId))}
            aria-label="Уменьшить количество"
          >
            −
          </QtyButton>
          <QtyValue>{qty}</QtyValue>
          <QtyButton
            onClick={() => dispatch(incrementQty(productId))}
            aria-label="Увеличить количество"
          >
            +
          </QtyButton>
        </QtyControl>
      ) : (
        <Button onClick={() => dispatch(addToCart(productId))}>В корзину</Button>
      )}

      <FavButton
        $active={isFav}
        onClick={() => dispatch(toggleFavorite(productId))}
        aria-label={isFav ? 'Убрать из избранного' : 'В избранное'}
      >
        {isFav ? '★' : '☆'}
      </FavButton>
    </Actions>
  );
};

interface ProductDetailsProps {
  product: Product;
  qty?: number;
  isFav: boolean;
}

const ProductDetails = ({ product, qty, isFav }: ProductDetailsProps) => (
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
    <ProductActions productId={product.id} qty={qty} isFav={isFav} />
  </Info>
);

export const ProductPage = () => {
  const { id } = useParams();
  const productId = Number(id);

  const product = useAppSelector((s) => s.catalog.items.get(productId));
  const catalogStatus = useAppSelector((s) => s.catalog.status);
  const cartItem = useAppSelector((s) => s.cart.items.get(productId));
  const isFav = useAppSelector((s) => s.favorites.ids.has(productId));

  if (!product) {
    return <ProductNotFound loading={catalogStatus === 'loading'} />;
  }

  return (
    <Wrapper>
      <Link to="/catalog">
        <BackLink>← Назад в каталог</BackLink>
      </Link>
      <Layout>
        <Image src={product.image} alt={product.title} />
        <ProductDetails product={product} qty={cartItem?.qty} isFav={isFav} />
      </Layout>
    </Wrapper>
  );
};
