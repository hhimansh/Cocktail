import { useState, useEffect, useCallback, useRef } from 'react'
import { searchCocktails, getCocktailsByCategory } from '../api.js'
import CocktailCard from './CocktailCard.jsx'
import styles from './HomeScreen.module.css'

const CATEGORIES = [
  { label: '🍹 All',      value: 'all' },
  { label: '🍸 Cocktails', value: 'Cocktail' },
  { label: '🥃 Ordinary',  value: 'Ordinary Drink' },
  { label: '🥊 Shots',     value: 'Shot' },
  { label: '☕ Coffee',    value: 'Coffee / Tea' },
  { label: '🍺 Beer',      value: 'Beer' },
  { label: '🎉 Punch',     value: 'Punch / Party Drink' },
]

const QUICK_SEARCHES = ['margarita', 'mojito', 'martini', 'negroni', 'whiskey', 'rum', 'gin']

export default function HomeScreen({ onSelect }) {
  const [cocktails, setCocktails] = useState([])
  const [loading, setLoading]     = useState(true)
  const [query, setQuery]         = useState('')
  const [category, setCategory]   = useState('all')
  const timer = useRef(null)

  const loadDefault = useCallback(async () => {
    setLoading(true)
    const results = await searchCocktails('a')
    setCocktails(results.slice(0, 36))
    setLoading(false)
  }, [])

  useEffect(() => { loadDefault() }, [loadDefault])

  const handleSearch = (val) => {
    setQuery(val)
    setCategory('all')
    clearTimeout(timer.current)
    if (!val.trim()) { loadDefault(); return }
    timer.current = setTimeout(async () => {
      setLoading(true)
      const results = await searchCocktails(val)
      setCocktails(results)
      setLoading(false)
    }, 380)
  }

  const handleCategory = async (cat) => {
    setCategory(cat)
    setQuery('')
    if (cat === 'all') { loadDefault(); return }
    setLoading(true)
    const results = await getCocktailsByCategory(cat)
    setCocktails(results.slice(0, 40))
    setLoading(false)
  }

  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        <div>
          <p className={styles.headerSub}>Discover &amp; Mix</p>
          <h1 className={styles.headerTitle}>Cocktail Explorer</h1>
        </div>
        <div className={styles.headerEmoji}>🍸</div>
      </header>

      {/* Search */}
      <div className={styles.searchWrap}>
        <span className={styles.searchIcon}>🔍</span>
        <input
          className={styles.searchInput}
          type="text"
          placeholder="Search cocktails..."
          value={query}
          onChange={e => handleSearch(e.target.value)}
        />
        {query && (
          <button className={styles.clearBtn} onClick={() => handleSearch('')}>✕</button>
        )}
      </div>

      {/* Quick search pills */}
      {!query && (
        <div className={styles.quickRow}>
          {QUICK_SEARCHES.map(term => (
            <button key={term} className={styles.quickPill} onClick={() => handleSearch(term)}>
              {term}
            </button>
          ))}
        </div>
      )}

      {/* Categories */}
      <div className={styles.catRow}>
        {CATEGORIES.map(cat => (
          <button
            key={cat.value}
            className={`${styles.catPill} ${category === cat.value ? styles.catPillActive : ''}`}
            onClick={() => handleCategory(cat.value)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Count */}
      {!loading && (
        <p className={styles.count}>{cocktails.length} cocktails found</p>
      )}

      {/* Grid */}
      {loading ? (
        <div className={styles.loadingWrap}>
          <div className={styles.spinner} />
          <p className={styles.loadingText}>Mixing it up…</p>
        </div>
      ) : cocktails.length === 0 ? (
        <div className={styles.empty}>
          <span className={styles.emptyEmoji}>🍋</span>
          <p className={styles.emptyTitle}>Nothing found</p>
          <p className={styles.emptySub}>Try a different search or category</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {cocktails.map((c, i) => (
            <CocktailCard
              key={c.idDrink}
              cocktail={c}
              index={i}
              onClick={() => onSelect(c.idDrink)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
