import { NotFoundWrapper, ImageWrap, NotFoundImage, Message, BackLink } from "./NotFoundPage.style";
import notFoundImg from '../../assets/404.png';

export const NotFoundPage = () => {
  return (
     <NotFoundWrapper>
      <ImageWrap>
        <NotFoundImage src={notFoundImg} alt="404 — страница не найдена" />
      </ImageWrap>

      {/* <NotFoundCode>404</NotFoundCode> */}
      <Message>
        Упс! Такой страницы нет. Похоже, покемон свернулся клубком и спрятал её.
      </Message>

      <BackLink to="/">← Вернуться к каталогу</BackLink>
    </NotFoundWrapper>
  );
};
