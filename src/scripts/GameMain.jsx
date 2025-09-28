import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

export default function MainPage(){
    const location = useLocation();
    const [cat, setCat] = useState(location?.state?.catCount || "1");

    const navigate = useNavigate();

    const navigateSetting = () => {
        navigate("/setting")
    }
    const navigateBoard = () => {
        navigate("/board", {state: {cat}})
    }
    return (
        <>
        <h2>{cat}마리</h2>
            <button onClick={navigateBoard}>Start!</button>
            <button onClick={navigateSetting}>세팅</button>
        </>
    );
}

