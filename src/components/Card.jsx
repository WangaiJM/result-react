import ResultCard from "./ResultCard/ResultCard";
import ScoreCard from "./ScoreCard/ScoreCard";

import "./Card.scss";

import data from "./../data/data.json";

const Card = () => {
  const average = data.reduce((acc, item) => acc + item.score, 0) / data.length;

  return (
    <main className="card">
      <ResultCard average={Math.round(average)} />
      <ScoreCard data={data} />
    </main>
  );
};
export default Card;
