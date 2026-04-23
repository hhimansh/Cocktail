import { useState, useEffect } from 'react'
import { getCocktailById, extractIngredients, parseSteps } from '../api.js'
import styles from './DetailScreen.module.css'

export default function DetailScreen({ id, onBack }) {
  const [cocktail, setCocktail] = useState(null)
  const [loading, setLoading]   = useState(true)
  const [activeStep, setActiveStep] = useState(null)

  useEffect(() => {
    setLoading(true)
    setActiveStep(null)
    getCocktailById(id).then(data => {
      setCocktail(data)
      setLoading(false)
    })
  }, [id])

  if (loading) return (
    <div className={styles.loadingPage}>
      <div className={styles.spinner} />
      <p>Pouring the details…</p>
    </div>
  )

  if (!cocktail) return (
    <div className={styles.loadingPage}>
      <p>Cocktail not found.</p>
      <button className={styles.backBtn} onClick={onBack}>← Go Back</button>
    </div>
  )

  const ingredients = extractIngredients(cocktail)
  const steps       = parseSteps(cocktail.strInstructions)
  const tags        = cocktail.strTags?.split(',').map(t => t.trim()).filter(Boolean) || []

  return (
    <div className={styles.page}>
      {/* Hero */}
      <div className={styles.hero}>
        <img src={cocktail.strDrinkThumb} alt={cocktail.strDrink} className={styles.heroImg} />
        <div className={styles.heroGradient} />
        <button className={styles.backBtn} onClick={onBack}>
          ← Explore More
        </button>
      </div>

      {/* Main content */}
      <div className={styles.content}>

        {/* Title block */}
        <div className={styles.titleBlock}>
          {tags.length > 0 && (
            <div className={styles.tags}>
              {tags.map(tag => <span key={tag} className={styles.tag}>{tag}</span>)}
            </div>
          )}
          <h1 className={styles.title}>{cocktail.strDrink}</h1>
          <div className={styles.meta}>
            <span className={styles.metaBadge}>🍷 {cocktail.strAlcoholic}</span>
            <span className={styles.metaBadge}>📂 {cocktail.strCategory}</span>
            <span className={styles.metaBadge}>🥂 {cocktail.strGlass}</span>
          </div>
        </div>

        <div className={styles.divider} />

        {/* Ingredients */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>🧪 Ingredients</h2>
            <span className={styles.count}>{ingredients.length}</span>
          </div>
          <div className={styles.ingredients}>
            {ingredients.map((ing, i) => (
              <div key={i} className={styles.ingredient} style={{ animationDelay: `${i * 40}ms` }}>
                <span className={styles.dot} />
                <span className={styles.ingName}>{ing.name}</span>
                <span className={styles.ingMeasure}>{ing.measure}</span>
              </div>
            ))}
          </div>
        </section>

        <div className={styles.divider} />

        {/* Instructions */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>📋 Instructions</h2>
            <span className={styles.count}>{steps.length} steps</span>
          </div>
          <p className={styles.stepHint}>Tap a step to highlight it</p>
          <div className={styles.steps}>
            {steps.map((step, i) => (
              <div
                key={i}
                className={`${styles.step} ${activeStep === i ? styles.stepActive : ''}`}
                onClick={() => setActiveStep(activeStep === i ? null : i)}
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className={`${styles.stepNum} ${activeStep === i ? styles.stepNumActive : ''}`}>
                  {i + 1}
                </div>
                <p className={styles.stepText}>{step}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Glass callout */}
        <div className={styles.glassCallout}>
          🥂 Serve in a <strong>{cocktail.strGlass}</strong>
        </div>

        {/* Bottom back button */}
        <button className={styles.exploreBtn} onClick={onBack}>
          ← Explore More Cocktails
        </button>
      </div>
    </div>
  )
}
