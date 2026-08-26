export default function Word(props) {
    const mainletterElement = props.currentWord.split("").map((letter, index) => {
        return (< span key={index} > {letter.toUpperCase()}</span>)
    })


    const letterElement = props.currentWord.split("").map((letter, index) => {
        const isGuessed = props.guessedLetter.includes(letter)
        return (< span key={index} > {isGuessed ? letter.toUpperCase() : ""}</span>)
    })

    return (
   
        <section className="words">
        {props.gameLost?mainletterElement:letterElement}
      </section>
    )
    

}