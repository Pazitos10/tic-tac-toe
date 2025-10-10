import Player1 from '../../assets/images/astronauta-1.webp'
import Player2 from '../../assets/images/astronauta-2-naranja.webp'

const GameInfo = ({ status, winner, xIsNext }) => {
  return (
    <section className="game-information">
      {xIsNext && !winner ? (
        <h3 className="player-x">It's your turn, player X</h3>
      ) : !xIsNext && !winner ? (
        <h3 className="player-o">Now you, player O! </h3>
      ) : winner && status === 'Winner: X' ? (
        <h3 className="player-x">Nice! I won! </h3>
      ) : (
        <h3 className="player-o">Wohoo! I made it!</h3>
      )}
      <div className='friends'>
        <img src={Player1}/>
        <img src={Player2}/>
      </div>
      <a
          href="https://es.wikipedia.org/wiki/Tres_en_l%C3%ADnea"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button data-c2c="Board.js|button#26" className="rules">Reglas del juego</button>
        </a>
    </section>
  )
}

export default GameInfo
