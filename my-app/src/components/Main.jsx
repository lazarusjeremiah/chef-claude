const Main = () => {
    const ingredients = ["Chicken", "Orange", "Tomatoes"]

    const ingredientsListItems = ingredients.map((ingredient) => {
      return <li key={ingredient}>
               {ingredient}
             </li>
    })

    function handleSubmit(event) {
      event.preventDefault()
      console.log("Form submitted!")
      /*to get form data*/
      const formData = new FormData(event.currentTarget)
      const newIgredient = formData.get("ingredient") /*getting our ingredient from te name="ingredient"*/
      console.log(newIgredient)
      /*Add new ingredient to the array*/
      ingredients.push(newIgredient)
      console.log(ingredients)
    }


    return (
      <main>
        <form onSubmit={handleSubmit} className="add-ingredient-form">
            <input 
              type="text"
              placeholder="e.g. oregano"
              aria-label="Add ingredient"
              name="ingredient"
              />
            <button>Add ingredient</button>
        </form>
        <ul>
          {ingredientsListItems}
        </ul>
      </main>
    )
}

export default Main;