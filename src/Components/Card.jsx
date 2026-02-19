import "./food.css";

const Card = (props) => {
  

  return (
    <div className="card">
      {/* <div class="card" style="width: 18rem;"> */}
      {/* <img class="card-img-top" src=".../100px180/" alt="Card image cap"> */}
      <div className="card-body">
        <img src={props.image} alt={props.title} className="card-img-top" />
        <h5 className="card-title">{props.title}</h5>
        <button className="btn btn-primary price-box">{props.price}</button>
        <p className="card-text">{props.description}</p>

        
        {props.addToCart ?
        <button onClick={props.handelCard}>Add to Cart</button>
        : <><button className="btn btn-warning btn-bold p-1 w-25">Delete</button> </>

}
      </div>
    </div>
  );
};
export default Card;
