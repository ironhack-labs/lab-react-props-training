export default function IdCard({lastName, firstName, gender, height, birth, picture}){

    return (
        <div className="idCard">
            <div className="imageContainer">
                <img src={picture} alt="image" />
            </div>
            <div className="details">
                <p><span>First name:</span> {firstName}</p>
                <p><span>Last name:</span> {lastName}</p>
                <p><span>Gender:</span> {gender}</p>
                <p><span>Height:</span> {height}</p>
                <p><span>Birth:</span> {birth.toLocaleDateString()}</p>

            </div>
        </div>
    );
}