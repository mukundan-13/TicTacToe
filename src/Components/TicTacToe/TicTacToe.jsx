import React from 'react';
import { useState } from 'react';
import { useRef } from 'react';
import './TicTacToe.css';
import Circle from '../Assets/circle.png';
import Cross from '../Assets/cross.png';

let data = ["","","","","","","","",""];

const TicTacToe = () => {

    let [count, setCount] = useState(0);
    let [lock, setLock] = useState(false);
    let [xScore, setXScore] = useState(0);
    let [oScore, setOScore] = useState(0);

    let titleRef = useRef(null);
    let box1 = useRef(null);
    let box2 = useRef(null);
    let box3 = useRef(null);
    let box4 = useRef(null);
    let box5 = useRef(null);
    let box6 = useRef(null);
    let box7 = useRef(null);
    let box8 = useRef(null);
    let box9 = useRef(null);

    let boxArr = [box1,box2,box3,box4,box5,box6,box7,box8,box9];

    const toggle = (e, num) => {
        if (lock || data[num] !== "") return;

        if (count % 2 === 0) {
            e.target.innerHTML = `<img src='${Cross}' />`;
            data[num] = "x";
            setCount(count + 1);
        } else {
            e.target.innerHTML = `<img src='${Circle}' />`;
            data[num] = "o";
            setCount(count + 1);
        }

        checkWin();
    };
        const highlightBoxes = (a,b,c) => {
        boxArr[a].current.classList.add("win");
        boxArr[b].current.classList.add("win");
        boxArr[c].current.classList.add("win");
            };

    const checkWin = () => {
        if(data[0]==data[1] && data[1]==data[2] && data[2]!=""){
            highlightBoxes(0,1,2);
            won(data[2]);
        }

        else if(data[3]==data[4] && data[4]==data[5] && data[5]!=""){
            highlightBoxes(3,4,5);
            won(data[5]);
        }
        else if(data[6]==data[7] && data[7]==data[8] && data[8]!=""){
            highlightBoxes(6,7,8);
            won(data[8]);
        }
        else if(data[0]==data[4] && data[4]==data[8] && data[8]!=""){
            highlightBoxes(0,4,8);
            won(data[8]);
        }
        else if(data[2]==data[4] && data[4]==data[6] && data[6]!=""){
            highlightBoxes(2,4,6);
            won(data[6]);
        }
        else if(data[0]==data[3] && data[3]==data[6] && data[6]!=""){
            highlightBoxes(0,3,6);
            won(data[6]);
        }
        else if(data[1]==data[4] && data[4]==data[7] && data[7]!=""){
            highlightBoxes(1,4,7);
            won(data[7]);
        }
        else if(data[2]==data[5] && data[5]==data[8] && data[8]!=""){
                highlightBoxes(2,5,8);
                won(data[8]);
        }

        else if (!data.includes("")) {
            titleRef.current.innerHTML = "Match Draw!!";
            setLock(true);
        }
    };

    const won = (winner) => {
        setLock(true);

        if (winner === "x") {
            titleRef.current.innerHTML = `Congratulations: <img src=${Cross}> won the game`;
            setXScore(xScore + 1);
        }
        else {
            titleRef.current.innerHTML = `Congratulations: <img src=${Circle}> won the game`;
            setOScore(oScore + 1);
        }
    };

    const reset = () => {
        setLock(false);
        data = ["","","","","","","","",""];
        setCount(0);

        titleRef.current.innerHTML = "Tic Tac Toe Game In <span>React</span>";

        boxArr.forEach((box) => {
            box.current.innerHTML = "";
            box.current.classList.remove("win");
        });

    };

    return (
        <div>
            <div className="container">

                <h1 className="title" ref={titleRef}>
                    Tic Tac Toe Game In <span>React</span>
                </h1>
                <div className="scoreboard">
                    <p>X Score: {xScore}</p>
                    <p>O Score: {oScore}</p>
                </div>

                <div className="board">
                    <div className="row1">
                        <div className="boxes" ref={box1} onClick={(e)=>toggle(e,0)}></div>
                        <div className="boxes" ref={box2} onClick={(e)=>toggle(e,1)}></div>
                        <div className="boxes" ref={box3} onClick={(e)=>toggle(e,2)}></div>
                    </div>
                    <div className="row2">
                        <div className="boxes" ref={box4} onClick={(e)=>toggle(e,3)}></div>
                        <div className="boxes" ref={box5} onClick={(e)=>toggle(e,4)}></div>
                        <div className="boxes" ref={box6} onClick={(e)=>toggle(e,5)}></div>
                    </div>
                    <div className="row3">
                        <div className="boxes" ref={box7} onClick={(e)=>toggle(e,6)}></div>
                        <div className="boxes" ref={box8} onClick={(e)=>toggle(e,7)}></div>
                        <div className="boxes" ref={box9} onClick={(e)=>toggle(e,8)}></div>
                    </div>
                </div>

                <button className="reset" onClick={reset}>Reset</button>
            </div>
        </div>
    );
};

export default TicTacToe;
