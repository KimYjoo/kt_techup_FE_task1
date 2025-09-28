import { useState } from "react"
import { useNavigate } from "react-router-dom";

export default function GameSetting() {
    const navigate = useNavigate();
    const [catCount, setCatCount] = useState("1");

    const onChangeCatSelect = (event) => {
        setCatCount(event.target.value);
    }
    const onClickSave = () => {
        navigate("/", {state:{catCount}});
    }

    return(
        <>
            <div>
                <div>
                    몇마리?
                    <select value={catCount} onChange={onChangeCatSelect}>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                    </select>
                </div>
                <div>
                    <button onClick={onClickSave}>Save!</button>
                </div>
            </div>
        </>
    )
}