import { useMemo, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { decrementQty, incrementQty, addToCart } from '../../store/slices/cartSlice';
import { toggleFavorite } from '../../store/slices/favoritesSlice';
import {
  Grid,
  Card,
  Title,
  ProductImage,
  Price,
  Actions,
  Button,
  FavButton,
  CardLink,
} from './CatalogPage.style';
import { selectCatalog, selectCart, selectFavorites } from '../../store/selectors';

// oxlint-disable-next-line max-lines-per-function
export const CatalogPage = () => {
  const dispatch = useAppDispatch();
  const catalog = useAppSelector(selectCatalog);
  const cart = useAppSelector(selectCart);
  const favorites = useAppSelector(selectFavorites);

  const [category, setCategory] = useState<string>('all');

  const products = useMemo(() => Array.from(catalog.values()), [catalog]);

  const categories = useMemo(
    () => ['all', ...new Set(products.map((p) => p.category))],
    [products],
  );

  const filtered = useMemo(
    () => (category === 'all' ? products : products.filter((p) => p.category === category)),
    [products, category],
  );

  if (products.length === 0) {
    return <p style={{ padding: 24 }}>Загрузка каталога…</p>;
  }

  return (
    <section>
      <h1 style={{ padding: '16px 24px 0', maxWidth: 1200, margin: '0 auto' }}>Каталог</h1>
      <div style={{ padding: '16px 24px 0', maxWidth: 1200, margin: '0 auto' }}>
        <label>
          Категория:{' '}
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === 'all' ? 'Все' : c}
              </option>
            ))}
          </select>
        </label>
      </div>

      <Grid>
        {filtered.map((product) => {
          const cartItem = cart.get(product.id);
          const inCart = Boolean(cartItem);
          const isFav = favorites.has(product.id);

          return (
            <Card key={product.id}>
              <CardLink to={`/catalog/${product.id}`}>
                <ProductImage src={product.image} alt={product.title} />
                <Title title={product.title}>{product.title}</Title>
              </CardLink>
              <Price>${product.price.toFixed(2)}</Price>

              <Actions>
                {inCart ? (
                  <>
                    <Button onClick={() => dispatch(decrementQty(product.id))}>−</Button>
                    <span style={{ alignSelf: 'center', minWidth: 24, textAlign: 'center' }}>
                      {cartItem!.qty}
                    </span>
                    <Button onClick={() => dispatch(incrementQty(product.id))}>+</Button>
                  </>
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
            </Card>
          );
        })}
      </Grid>
    </section>
  );
};
