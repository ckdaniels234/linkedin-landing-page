import "./css/goldcontainer.css";

const GoldContainer = (props) => {
  return (
    <div className="gold_square_container">
      <figure className="gold_square" style={props.style}></figure>
    </div>
  );
};

export default GoldContainer;
