import * as S from "./Card.style";

interface CardProps {
  title: string;
  content: string;
  id: number;
}

const Card = ({ title, content, id }: CardProps) => {
  return (
    <S.CardContainer>
      <S.CardHeading>{title}</S.CardHeading>
      <div>{content}</div>
      <div>{id + 1}번 카드</div>
    </S.CardContainer>
  );
};

export default Card;
