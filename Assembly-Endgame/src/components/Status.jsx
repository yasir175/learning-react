export default function Status(props) {
    return (
        <section className="status">
            {props.isGameWon && <div className="gamewon">
                <h2>You win!</h2>
                <p>Well done! 🎉</p>
            </div>}
            {props.gameLost && <div className="gamelost">
                <h2>Game over!</h2>
                <p>You lose! Better start learning Assembly 😭</p>
            </div>}

        </section>
    )

}