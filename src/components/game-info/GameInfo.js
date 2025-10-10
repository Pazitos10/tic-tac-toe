import Player1 from '../../assets/images/astronauta-1.webp'
import Player2 from '../../assets/images/astronauta-2-amarillo.webp'
import Player3 from '../../assets/images/astronauta-2-naranja.webp'
import Luchador from '../../assets/images/luchador.png'

const GameInfo = ({ status, winner, xIsNext }) => {
  return (
      <section className="game-section">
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
        <img src={Luchador}/>
      </div>
          </section>

      <a href="https://es.wikipedia.org/wiki/Tres_en_l%C3%ADnea" target="_blank">
        <button className="rules"  >
          Reglas del juego
        </button>
      </a>
    </section>
  )
}

export default GameInfo
