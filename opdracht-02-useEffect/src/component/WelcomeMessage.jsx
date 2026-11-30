import { useState, useEffect } from "react";

const WelcomeMessage = () => {
    const [message, setmessage] = useState("")

    useEffect(() => {
        let currentTime = new Date();
        let hours = currentTime.getHours()
        let nieuwmessage = ''


        if (hours < 12) {
            nieuwmessage = "Goedemorgen"
        }
        if(hours > 12){
            nieuwmessage="goedemiddag"
    
        }
        
        if(hours > 18){
            nieuwmessage="goedeavond"
        }
        setmessage(nieuwmessage)




     })
return (  <h2>{message}</h2>
);
}

export default WelcomeMessage;