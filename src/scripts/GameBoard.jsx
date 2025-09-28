import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import '../styles/GameTrack.css'

export default function GameBoard() {
    const location = useLocation();
    const navigate = useNavigate();
    const {cat} = location.state || {cat:"1"};

    const catItems = Array.from({length:cat}, (v, index) => ({
        id:index,
        speed:Math.random() * 10 + 1,
        time:0,
    }));
    const [cats, setCats] = useState(catItems);
    const [ranks, setRanks] = useState([]);
    const [globalStarted, setGlobalStarted] = useState(false);

    const onClickStart = () => {
        setGlobalStarted(true);
    }
    const onStartVisibleButton = () => {
        if(!globalStarted){
            return (<button onClick={onClickStart}>run!</button>)
        }
        return(<div></div>)
    }
    const onFinishUnvisibleButton = () => {
        if(ranks.length === cats.length){
            return (<button onClick={() => navigate("/")}>처음으로 돌아가기</button>)
        }
        return(<div></div>)
    }
    return (
        <>
            {onStartVisibleButton()}
            <div style={{marginBottom:'10px', width:'1000px'}}>
                {cats.map(item => (<TrackLane catId={item.id} speed={item.speed} setCats={setCats} globalStarted={globalStarted} setRanks={setRanks}/>))}
            </div>
            <div>
                {ranks.map(item => (<div>{item.id + 1} 번째 고양이 : {item.record}</div>))}
            </div>
            {onFinishUnvisibleButton()}
        </>
    )
}

function TrackLane({catId, speed, setCats, globalStarted, setRanks}){
    const [running,setRunning] = useState(false);
    const [record, setRecord] = useState(0);
    const onRaceFinish = (e) => {
        if (e.propertyName !== 'transform') return;
        setRunning(false);
    }
    useEffect(() => {
        if(globalStarted){
            setRunning(true);
        }
    }, [globalStarted])
    useEffect(() => {
        if(!globalStarted) return;
        if(!running){
            setCats(prev => prev.map(item => (item.id === catId ? {...item, time:record} : {...item})));
            setRanks(prev => [...prev, {id:catId, record}]);
        }
    }, [record])
    return (
        <div key={catId} style={{display:'flex', flexDirection:'row', justifyContent:'space-between', alignItems:'center'}}>
            <div>{catId + 1}번째 고양이</div>
                <div className="track">
                    <div className={`cat ${globalStarted ? "run": ""}`} 
                        style={{"--speed": `${speed}s`, backgroundPosition: `-${1 * 64}px 0px`}}
                        onTransitionEnd={onRaceFinish}></div>
            </div>
            <Timer running={running} globalStarted={globalStarted} setRecord={setRecord}/>
        </div>
    )
}


function Timer({running, globalStarted, setRecord}) {
    const [timer, setTimer] = useState(0);
    const startTime = useRef(0);
    const rafId = useRef(0);

    useEffect(() => {
        if(!globalStarted) return;
        startTime.current = performance.now();
        const loop = () => {
            const elapsed = (performance.now() - startTime.current) / 1000;
            const rounded = Math.round(elapsed * 1000) / 1000;
            setTimer(rounded);
            rafId.current = requestAnimationFrame(loop);
        };
        rafId.current = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(rafId.current);
    }, [globalStarted])
    
    useEffect(() => {
        if(globalStarted && !running){
            cancelAnimationFrame(rafId.current);
            setRecord(timer);
            return
        }
    }, [running]);

    return (
        <div style={{width:'100px'}}>
            {timer}초
        </div>
    )
}