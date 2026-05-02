import Header from "./Header";
import Footer from "./Footer.tsx";
import Card from "./Card.tsx";

const userData = [
  {
    id: 1,
    title: "박승아 돼지",
    content: "삼겹살 3인분",
  },
  {
    id: 2,
    title: "조상철 노인",
    content: "노인",
  },
];

export default function App() {
  return (
    <>
      <Header />
      {userData.map(u => {
        return <Card key={u.id} title={u.title} content={u.content} id={u.id} />;
      })}
      <Footer />
    </>
  );
}
