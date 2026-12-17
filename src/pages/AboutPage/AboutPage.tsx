import { Wrapper, Title, Subtitle, Card, Avatar, Info, Name, Role, Bio, MagicLink, BackLink } from "./AboutPage.style";
import avatar from '../../assets/avatar.jpg';

export const AboutPage = () => {
  return (
    <Wrapper>
      <Title>✦ О проекте ✦</Title>
      <Subtitle>Учебный SPA-каталог покемонов · RS School React</Subtitle>

      <Card>
        <Avatar aria-hidden="true">
          <img src={avatar} alt="avatar" />
        </Avatar>

        <Info>
          <Name>Ирина Буклей</Name>
          <Role>Студентка RS School · React Course</Role>
          <Bio>
            Учебный SPA-каталог покемонов, созданный в рамках курса
            RS School React. Демонстрирует клиентский роутинг, вложенные
            layout'ы, master-detail через <code>Outlet</code> и
            синхронизацию состояния с URL.
          </Bio>
        </Info>
      </Card>

      <MagicLink
        href="https://rs.school/courses/reactjs"
        target="_blank"
        rel="noopener noreferrer"
      >
        ⚡ Курс RS School по React
      </MagicLink>

      <BackLink to="/characters?page=1">← Вернуться к каталогу</BackLink>
    </Wrapper>
  );
};
