import Visa from "../assets/images/visa.png";
import MasterCard from "../assets/images/master-card.svg"



function CreditCard({ 
        type,
        number,
        expirationMonth,
        expirationYear,
        bank,
        owner,
        bgColor,
        color,
    }) {

    const expirationMonthToString = expirationMonth.toLocaleString();
    const imageLink = type === "Visa" ? Visa : MasterCard;
    const divStyle = {
        height: "170px",
        width: "290px",
        backgroundColor: bgColor,
        color: color,
        display:"flex",
        flexDirection:"column",
        padding: "20px",
        borderRadius: "10px"  
    }
    const dotStyle = {
        height:"10px",
        width:"10px",
        backgroundColor:color,
        borderRadius : "50%",
        marginRight: "0px"
    }
    const  createDot = (num) => {
        if( num === 0) return;

        return (
            <>
               <div style={{...dotStyle, marginRight: [1,5,9].includes(num) ?  "10px" : "0px"   }}></div> 
                {createDot(num - 1)}
            </>
          
        );
    }

    return (
        <div style={divStyle} className="card">
            <div className="imageContainer">
                <img src={imageLink}></img>
            </div>
            <div className="cardNumber">
                <div className="dotsContainer">
                {createDot(12)}
                </div>
                {number.slice(-4)}
            </div>
         
            <div className="expiration">
                <span>
                Expires {expirationMonthToString.length === 1 ? "0" + expirationMonthToString: expirationMonthToString} /{expirationYear.toLocaleString().slice(-2)}</span>
                <span>{bank}</span>
            </div>
            <span>{owner}</span>
        </div>
    );
}
export default CreditCard;
