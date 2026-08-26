export default function Farewell(props) {

    const options = [
        `Farewell, ${props.languages}`,
        `Adios, ${props.languages}`,
        `R.I.P., ${props.languages}`,
        `We'll miss you, ${props.languages}`,
        `Oh no, not ${props.languages}!`,
        `${props.languages} bites the dust`,
        `Gone but not forgotten, ${props.languages}`,
        `The end of ${props.languages} as we know it`,
        `Off into the sunset, ${props.languages}`,
        `${props.languages}, it's been real`,
        `${props.languages}, your watch has ended`,
        `${props.languages} has left the building`
    ];

    const randomIndex = Math.floor(Math.random() * options.length);
    return (
        <div className="farewell">
            {options[randomIndex]}
        </div>
    )
}