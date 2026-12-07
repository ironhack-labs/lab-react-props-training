export default function Greetings({ lang, children }) {

    let greeting = "";

    switch (lang) {
        case "de":
            greeting = "Hallo";
            break;

        case "en":
            greeting = "Hello";
            break;

        case "es":
            greeting = "Hola";
            break;

        case "fr":
            greeting = "Bonjour";
            break;

        default:
            greeting = "Hello";
    }

    return (
        <h3 className="singleLine"> {greeting} {children}</h3>
    );
}