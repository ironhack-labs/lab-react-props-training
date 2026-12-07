function Random({min, max}) {

    const randomNumner = Math.floor(Math.random()* (max - min + 1) + min )
    

    return (
        <h3 className="singleLine">Randon value between {min} and {max} =&gt; {randomNumner}</h3>
    );
}
export default Random;