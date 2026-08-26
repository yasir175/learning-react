import {clsx} from "clsx"
export default function Keyboard(props){
    const alphabet = "abcdefghijklmnopqrstuvwxyz"

    function addGuessedLetter(letter){
        props.setGuessedLetter(prevLetter=>
            prevLetter.includes(letter)?prevLetter:[...prevLetter,letter]
        )
    }


    const keyElements=alphabet.split("").map(key=>{
        const isGuessed=props.guessedLetter.includes(key)
        const isCorrect= isGuessed && props.currentWord.includes(key)
        const isWrong= isGuessed && !props.currentWord.includes(key)
        const classname=clsx({
            correct:isCorrect,
            wrong:isWrong
        })

        return(
        <button 
            className={classname}
            key={key} 
            onClick={()=>addGuessedLetter(key)}
            disabled={props.GameOver}>{key.toUpperCase()}</button>
        )

    }
    )
    return(
        <section className="keyboard">
            {keyElements}
        </section>
    )

}