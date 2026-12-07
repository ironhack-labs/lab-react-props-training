function BoxColor({r,g,b}) {

    const divStyle = {
        backgroundColor: `rgb(${r},${g},${b})`,
        width: "80%",
        height: "200px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection:"column",
        marginBottom:"10px",
        border: "1px solid black",
        fontSize:"32px"
    }
    let rHex = (r.toString(16));
    let gHex = g.toString(16);
    let bHex = b.toString(16);

    if(rHex.length === 1){
        rHex = '0' + rHex;
    }
     if(gHex.length === 1){
        gHex = '0' + gHex;


    }
     if(bHex.length === 1){
        bHex = '0' + bHex;
    }
    
    return (
        <div style={divStyle}>
            <p>rgb(r,g,b)</p>
            <p>#{rHex}{gHex}{bHex}</p>
        </div>
        
    );
}
export default BoxColor;