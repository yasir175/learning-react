import { languages } from "../languages";
export default function Languages(props) {

    

    const LanguageElements = languages.map((lang, index) => {
        const isLanguageLost = index < props.wrongGuessCount
        const styles = {
            backgroundColor: lang.backgroundColor,
            color: lang.color
        }
        return (
            <span   key={lang.name} 
                    className={`chip ${isLanguageLost ? "lost" : ""}`} 
                    style = { styles } > { lang.name }</span >
        )
})

return (
    <section className="language-chips">
        {LanguageElements}
    </section>
)
}
