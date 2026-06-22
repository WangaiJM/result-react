import "./ScoreCard.scss";

const ScoreCard = ({ data }) => {
  return (
    <section className="scores" aria-labelledby="score-title">
      <h1 id="score-title">Summary</h1>

      {data.map((item, index) => (
        <div className="scores-card" key={index} id={item.category}>
          <div className="scores-title">
            <img src={item.icon} alt="" />
            <h2 key={index}>{item.category}</h2>
          </div>
          <div className="scores-num">
            <p>
              {item.score} <span> / 100</span>
            </p>
          </div>
        </div>
      ))}

      <a href="#!">Continue</a>
    </section>
  );
};

export default ScoreCard;
