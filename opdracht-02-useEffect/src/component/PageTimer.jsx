import { useEffect, useState } from "react";

const PageTimer = () => {
 const [seconds,setSeconds]= useState(0)

 useEffect(() => {
    const intervalId = setInterval(() => {
      setSeconds(seconds + 1);
        document.title = `Je bent er al ${seconds} seconden!`;
    }, 1000);
    return () => clearInterval(intervalId);
  }, [seconds]);

   
    return (<><p>Je bent al {seconds} seconden op deze pagina.</p>
    </>);
    
}

export default PageTimer;