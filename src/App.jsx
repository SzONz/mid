import './App.css'
import ReleaseCard from './components/ReleaseCard'
import animeData from './data/animeData.json'
import { useState } from 'react'

function App() {
  const [selectedAnime, setSelectedAnime] = useState(animeData.data[0])

  return (
    <>
      <header>
        <h2>Anomime</h2>

        <button>Home</button>
        <button>List Anime</button>

        <input
          type="text"
          placeholder="Search anime or movie"
        />
      </header>

      <main>
        <div className='container'>
          <section className="featured">
            <h2>Explore</h2>
            <p>What are you gonna watch today?</p>

          <div className='hero'>
            <img
              src={selectedAnime.image || "https://static0.cbrimages.com/wordpress/wp-content/uploads/2022/03/Spy-X-Family-Anime.jpg"}
            />

            <div className='hero-text'>
              <h3>{selectedAnime.movieName}</h3>
              <p>{selectedAnime.description}</p>
            </div>
          </div>
          </section>


          <section className="new-releases">
            <h2 className="section-title">New Release</h2>

            <div className="releases-grid">
              {animeData.data.map((anime) => (
                <ReleaseCard
                  key={anime.id}
                  image={anime.image || "https://cdn.myanimelist.net/images/anime/5/87048.jpg"}
                  episode={`Episode ${anime.episode}`}
                  name={anime.movieName}
                  onClick={() => setSelectedAnime(anime)}
                />
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  )
}

export default App
