import { useState } from "react";

const Book = ({title,author,image}) => {
    const [timesread, setTimesread] = useState(0)

    function verhoogTeller(){
            setTimesread(timesread + 1)
    }
    return (
    
        <>
        <h2>{title}</h2>
        <h3>{author}</h3>
        <img src={image} alt="" />
        <h3>Aantal keer gelezen: {timesread}</h3>
        <button onClick={verhoogTeller}>Tellen</button>
        </>
  
      );
}

 
export default Book ;