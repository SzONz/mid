function ReleaseCard({ image, episode, name, onClick }) {
  return (
    <div className="release-card" onClick={onClick}>
      <img className="release-image" src={image} />

      <div className="releases-text">
        <p>{episode}</p>
        <h3>{name}</h3>
      </div>
    </div>
  )
}

export default ReleaseCard
