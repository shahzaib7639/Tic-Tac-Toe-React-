import React, { useRef, useState } from 'react';
import './TicTacToe.css';
import circle_icon from '../Assests/circle.png';
import cross_icon from '../Assests/cross.png';

const TicTacToe = () => {
  const [data, setData] = useState(Array(9).fill(""));
  const [count, setCount] = useState(0);
  const [lock, setLock] = useState(false);
  const titleRef = useRef(null);
  const boxRefs = useRef(Array(9).fill(null));

  const toggle = (index) => {
    if (lock || data[index] !== "") return;

    const newData = [...data];
    newData[index] = count % 2 === 0 ? "x" : "o";

    boxRefs.current[index].innerHTML = `<img src='${newData[index] === "x" ? cross_icon : circle_icon}' alt='${newData[index]}' />`;

    setData(newData);
    setCount(prev => prev + 1);
    checkWin(newData);
  };

  const checkWin = (currentData) => {
    const winPatterns = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
      [0, 4, 8], [2, 4, 6]             // diagonals
    ];

    for (let [a, b, c] of winPatterns) {
      if (currentData[a] && currentData[a] === currentData[b] && currentData[b] === currentData[c]) {
        won(currentData[a]);
        break;
      }
    }
  };

  const won = (winner) => {
    setLock(true);
    titleRef.current.innerHTML = `Congratulations: <img src='${winner === "x" ? cross_icon : circle_icon}' alt='winner' />`;
  };

  const reset = () => {
    setLock(false);
    setData(Array(9).fill(""));
    setCount(0);
    titleRef.current.innerHTML = 'Tic Tac Toe Game In <span>React</span>';
    boxRefs.current.forEach(box => {
      if (box) box.innerHTML = "";
    });
  };

  return (
    <div className="container">
      <div className="title" ref={titleRef}>Tic Tac Toe Game In <span>React</span></div>
      <div className="board">
        {[0, 1, 2].map(row => (
          <div className="row1" key={row}>
            {[0, 1, 2].map(col => {
              const index = row * 3 + col;
              return (
                <div
                  key={index}
                  className="boxes"
                  ref={el => boxRefs.current[index] = el}
                  onClick={() => toggle(index)}
                />
              );
            })}
          </div>
        ))}
      </div>
      <button className='reset' onClick={reset}>Reset</button>
    </div>
  );
};

export default TicTacToe;
