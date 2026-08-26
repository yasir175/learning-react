import { createRoot } from "react-dom/client"
//import {Fragment} from "react"
import './index.css'
import Header from "./header"
import MainContent from "./maincontent"
import Footer from "./footer"
import  App  from "./app"
const root = createRoot(document.getElementById("root"))






function Page() {
    return (
        <>
            <Header />
            <MainContent />
            <Footer />
        </>
    );
}

root.render(
    <App />

)