import Header from "./Header";
import Footer from "./Footer.tsx";
import Card from "./Card.tsx";
import { useBody } from "./useBody.ts";
import { Button } from "./Body.style.ts";

const RenderBox = () => {
  const { count, increase, decrease } = useBody();

  return (
    <>
      <Button onClick={increase} $width={100}>
        증가
      </Button>
      <Button onClick={decrease} $width={300}>
        감소
      </Button>
      <span>{count}</span>
    </>
  );
};

const App = () => {
  return (
    <>
      <Header />
      <RenderBox />
      <Card title="박승아 돼지" content="삽겹살 3인분" id={1} />
      <Card title="조상철 노인" content="운전면허 시험 D-30 (real)" id={2} />
      <Footer />
    </>
  );
};

export default App;
