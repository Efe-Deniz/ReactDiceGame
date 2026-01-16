import { useState } from 'react';
import './App.css';

import dice1 from '../src/assets/dice1.png';
import dice2 from '../src/assets/dice2.png';
import dice3 from '../src/assets/dice3.png';
import dice4 from '../src/assets/dice4.png';
import dice5 from '../src/assets/dice5.png';
import dice6 from '../src/assets/dice6.png';

function App() {
    //player name state
    const [playerName, setPlayerName] = useState('');
    //dice value state
    const [player1Dice, setPlayer1Dice] = useState(1);
    const [player2Dice, setPlayer2Dice] = useState(1);
    //game status state
    const [isStatus, setIsStatus] = useState(false);
    const [gameResult, setGameResult] = useState('');

    //We are grouping the dice images together for easy access.
    const diceImageArry = [dice1, dice2, dice3, dice4, dice5, dice6];
    //input change function
    const player1NameChange = (events) => {
        setPlayerName(events.target.value);
    };

    //Dice rolling function
    const rollDice = () => {
        //Disable the "Game Started" button.
        setIsStatus(true);
        setGameResult(''); //Clear previous result

        //Change the dice every 100ms
        const interval = setInterval(() => {
            //random dice values
            const randomDice1 = Math.floor(Math.random() * 6) + 1;
            const randomDice2 = Math.floor(Math.random() * 6) + 1;

            //Update the states
            setPlayer1Dice(randomDice1);
            setPlayer2Dice(randomDice2);
        }, 100);

        //Stop the animation after 3 seconds.
        setTimeout(() => {
            //Clear Interval (MEMORY LEAK PREVENTION)
            clearInterval(interval);

            //latest values
            const finalDice1 = Math.floor(Math.random() * 6) + 1;
            const finalDice2 = Math.floor(Math.random() * 6) + 1;

            setPlayer1Dice(finalDice1);
            setPlayer2Dice(finalDice2);

            //determine the winner
            let result = '';
            if (finalDice1 > finalDice2) {
                result = 'win';
            } else if (finalDice1 < finalDice2) {
                result = 'lose';
            } else {
                result = 'draw';
            }

            setGameResult(result);

            //activate button
            setIsStatus(false);
        }, 3000);
    };
    return (
        <div className="App">
            <h1>🎲 Dice Game</h1>

            {/**username input field */}
            <div className="player-name-input-container">
                <label htmlFor="playerName">Enter Your Name: </label>
                <input
                    type="text"
                    id="playerName"
                    value={playerName}
                    onChange={player1NameChange}
                    placeholder="Player 1"
                    maxLength={20}
                />
            </div>
            {/**game result */}
            <div className="game-result-header">
                {gameResult === 'win' && <h2>🏆You Won</h2>}
                {gameResult === 'lose' && <h2>😭You Lost</h2>}
                {gameResult === 'draw' && <h2>🤝Draw</h2>}
                {gameResult === '' && <h2>🎲 It's Game Time Now</h2>}
            </div>
            {/**dice section */}
            <div className="dice-section">
                {/**player1 dice */}
                <div className="player-section">
                    <h3 className="player-name">{playerName || 'Player 1'}</h3>
                    <div className="dice-box">
                        <img
                            src={diceImageArry[player1Dice - 1]}
                            className={`dice-image ${isStatus ? 'rolling' : ''}`}
                        />
                    </div>
                </div>
                {/**player2 dice */}
                <div className="player-section">
                    <h3 className="player-name">Computer</h3>
                    <div className="dice-box">
                        <img src={diceImageArry[player2Dice - 1]} className="dice-image" />
                    </div>
                </div>
            </div>
            <button className="roll-button" disabled={isStatus} onClick={rollDice}>
                {isStatus ? '🎲Dice are being rolled.' : '🎲 Roll the Dice'}
            </button>
        </div>
    );
}

export default App;
