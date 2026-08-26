import React from "react"
import Header from "./components/Header"
import Status from "./components/Status"
import Languages from "./components/Languages"
import Word from "./components/Word"
import Keyboard from "./components/Keyboard"
import Farewell from "./components/farewell"
import { languages } from "./languages"
import { words } from "./words"
import Confetti from "react-confetti"
export default function AssemblyEndgame() {
    const randomIndex = Math.floor(Math.random() * words.length);

    const [currentWord, setCurrentWord] = React.useState(words[randomIndex])
    const [guessedLetter, setGuessedLetter] = React.useState([])

    const wrongGuessCount = guessedLetter.filter(letter => !currentWord.includes(letter)).length
    const isGameWon = currentWord.split("").every(letter => guessedLetter.includes(letter))
    const gameLost = wrongGuessCount === 8
    const GameOver = isGameWon || gameLost

    const latestGuess = guessedLetter[guessedLetter.length - 1]
    const isLatestGuessWrong = latestGuess && !currentWord.includes(latestGuess)

    function restart() {
        const randomIndex = Math.floor(Math.random() * words.length);
        setCurrentWord(words[randomIndex])
        setGuessedLetter([])
    }

    return (
        <main>
            {isGameWon && <Confetti
                recycle={false}
                numberOfPieces={1000}
                />}
            <Header />
            {isLatestGuessWrong && <Farewell
                languages={languages[wrongGuessCount - 1].name}
            />}
            <Status isGameWon={isGameWon} gameLost={gameLost} />
            <Languages wrongGuessCount={wrongGuessCount} />
            <Word currentWord={currentWord} guessedLetter={guessedLetter} gameLost={gameLost} />
            <Keyboard GameOver={GameOver} guessedLetter={guessedLetter} setGuessedLetter={setGuessedLetter} currentWord={currentWord} />
            {GameOver && <button className="new-game" onClick={restart}> New Game</button>}
        </main>
    )
}
