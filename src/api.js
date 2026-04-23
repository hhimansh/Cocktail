const BASE = 'https://www.thecocktaildb.com/api/json/v1/1'

export async function searchCocktails(query) {
  const res = await fetch(`${BASE}/search.php?s=${encodeURIComponent(query)}`)
  const data = await res.json()
  return data.drinks || []
}

export async function getCocktailById(id) {
  const res = await fetch(`${BASE}/lookup.php?i=${id}`)
  const data = await res.json()
  return data.drinks?.[0] || null
}

export async function getCocktailsByCategory(category) {
  const res = await fetch(`${BASE}/filter.php?c=${encodeURIComponent(category)}`)
  const data = await res.json()
  return data.drinks || []
}

export function extractIngredients(cocktail) {
  const list = []
  for (let i = 1; i <= 15; i++) {
    const name = cocktail[`strIngredient${i}`]
    const measure = cocktail[`strMeasure${i}`]
    if (name?.trim()) {
      list.push({ name: name.trim(), measure: measure?.trim() || 'to taste' })
    }
  }
  return list
}

export function parseSteps(instructions) {
  const steps = instructions
    .split(/(?:\d+\.\s+)|(?:\.\s+(?=[A-Z]))/)
    .map(s => s.trim())
    .filter(s => s.length > 8)
  return steps.length > 1 ? steps : [instructions]
}
