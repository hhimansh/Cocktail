import styles from './CocktailCard.module.css'

export default function CocktailCard({ cocktail, index, onClick }) {
  return (
    <div
      className={styles.card}
      style={{ animationDelay: `${index * 40}ms` }}
      onClick={onClick}
    >
      <div className={styles.imageWrap}>
        <img
          src={cocktail.strDrinkThumb}
          alt={cocktail.strDrink}
          className={styles.image}
          loading="lazy"
        />
        <div className={styles.gradient} />
      </div>
      <div className={styles.content}>
        <span className={styles.badge}>
          {cocktail.strAlcoholic === 'Non alcoholic' ? '🌿 Virgin' : '🍸 Classic'}
        </span>
        <h3 className={styles.title}>{cocktail.strDrink}</h3>
        {cocktail.strCategory && (
          <p className={styles.category}>{cocktail.strCategory}</p>
        )}
      </div>
    </div>
  )
}
