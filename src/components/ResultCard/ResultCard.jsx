import "./ResultCard.scss";

const ResultCard = ({ average }) => {
  return (
    <section className="results">
      <div className="results-head">
        <h2>Your Results</h2>
      </div>
      <div className="results-body">
        <div className="circle">
          <h2>{average}</h2>
          <p>of 100</p>
        </div>
      </div>
      <div className="results-footer">
        <h2>Great</h2>
        <p>
          You scored higher than 65% of the people who have taken these tests.
        </p>
      </div>
    </section>
  );
};
export default ResultCard;
