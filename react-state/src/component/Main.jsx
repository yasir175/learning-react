import React from "react"
import IngredientsList from "./IngredientsList"
import Recipe from "./recipe"
import { getRecipeFromGroq } from "../ai"


export default function Main() {
    const [ingredients,setNewingredient] =React.useState([])
    
    
    const [recipe, setRecipe] = React.useState("")

    const recipeSection=React.useRef(null)
    
    React.useEffect(()=>{
        if(recipe!=="" && recipeSection!==null)
        {
            recipeSection.current.scrollIntoView({behaviour:"smooth"})
        }
    },[recipe])

    async function getRecipe() {
        const recipeMarkdown = await getRecipeFromGroq(ingredients)
        setRecipe(recipeMarkdown)
    }


    function addIngredient(formData) {
        const newingredients=formData.get("ingredients")
        if(newingredients!="")
            setNewingredient(previngredients=>[...previngredients,newingredients])
    }           
    

    return (
        <main>
            <form action={addIngredient} className="add-ingredient-form">
                <input 
                    type="text"
                    placeholder="e.g. oregano"
                    aria-label="Add ingredient"
                    name="ingredients"
                />
                <button>Add ingredient</button>
            </form> 
            {ingredients.length > 0 && <IngredientsList ref={recipeSection} ingredients={ingredients} getRecipe={getRecipe} />}
            {recipe && <Recipe recipe={recipe}/>}
        </main>
    )
}