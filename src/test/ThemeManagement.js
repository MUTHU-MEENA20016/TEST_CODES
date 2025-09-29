import React, { useRef, useState } from 'react'

const ThemeManagement = () => {
    const[theme,setTheme]=useState(false)
    const TimeRef=useRef(null);
    const[color,setColor]=useState("")
    const[time,setTime]=useState(0);
    const handleTheme=()=>{
        setTheme((!theme))
        if(theme){
            document.body.style.backgroundColor="black";
            document.body.style.color="white";
        }
        else{
             document.body.style.backgroundColor="white"
              document.body.style.color="black"
        }
    } 
    const startTime=()=>{
        TimeRef.current=setInterval(() => {
            document.body.style.color="green";
            setTime((current)=>current+1)
        },1000);
    }
    const stopTime=()=>{
        document.body.style.color="red";
        clearInterval(TimeRef.current);
    }

   
    return (
    <div>
       <button onClick={handleTheme}>{theme?"DarkMode":"LightMode"}</button>
       {/* <button onClick={TimeEnd}>Start Timer</button> */}
        <h1>Time in seconds: {time}</h1>
        <button onClick={startTime}>Start time</button>
        <button onClick={stopTime}>Stop time</button>
    </div>
  )
}

export default ThemeManagement