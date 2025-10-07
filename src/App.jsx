import { useState } from 'react'
import './App.css'
import {languages} from './language'
import {clsx} from 'clsx'
import {getFarewellText} from './utils'
import {words} from './words'
import Confetti from 'react-confetti'

function App() {
  const [currentWord,setCurrentWord] = useState(() => randomWord())
  const [guessedLetters,setGuessedLetters] = useState([])
        //console.log(guessedLetters)

  const alphabet = 'abcdefghijklmnopqrstuvwxyz'

  function addGuessedLetters(letter) {
        setGuessedLetters(prevLetters =>
            prevLetters.includes(letter) ?
                prevLetters :
                [...prevLetters, letter]
        )
  }

  const wrongGuessArray = guessedLetters.filter(letter => !currentWord.includes(letter))
  const wrongGuessArrCount = wrongGuessArray.length
      //console.log(wrongGuessArrCount);

  const isGameWon = 
  currentWord.split("").every(letter => guessedLetters.includes(letter) )
      //console.log(isGameWon); 

  const isGameLost = wrongGuessArrCount >= languages.length-1 ;
  const isGameOver = isGameWon || isGameLost;
      //console.log(`game is over ahh? ${isGameOver}`);

  const lastGuessedLetter = guessedLetters[guessedLetters.length - 1]
  const isLastGuessIncorrect = lastGuessedLetter && !currentWord.includes(lastGuessedLetter)
      //console.log(isLastGuessIncorrect)

  const letterElem = currentWord.split("").map((letter,index) => {
    const shouldRevealLetters = isGameLost || guessedLetters.includes(letter);
    const letterClassName = clsx(
      isGameLost && !guessedLetters.includes(letter) && "missed-letters"
    )
    return (
    <span 
      key={index}
      className={letterClassName}
    >{ shouldRevealLetters ? letter.toUpperCase() : ""}</span>
    )
  })
  const langElem = languages.map((lang,index) => {
    const isLanguageLost = index < wrongGuessArrCount
    const styles = {
      backgroundColor: lang.backgroundColor,
      color: lang.color
    }
    const className = clsx("chip" ,isLanguageLost && "lost")
    return (
    <span 
        //className={`chip ${isLanguageLost} ? "lost" :" "`}
        className={className}
        style={styles} 
        key={lang.name}
    >
        {lang.name}
    </span>
    )
  })

  const keyboaradElem = alphabet.split("").map(letter => {
    const isGuessed = guessedLetters.includes(letter)
    const isCorrect = isGuessed && currentWord.includes(letter)
    const isWrong = isGuessed && !currentWord.includes(letter)
    const className = clsx({
      correct : isCorrect,
      wwrong : isWrong}
    )
    return (
    <button 
        className={className}
        key={letter}
        onClick={() => addGuessedLetters(letter)} 
        disabled={isGameOver}
        aria-disabled={guessedLetters.includes(letter)}
        aria-label={`Letter ${letter}`}
    >
        {letter.toUpperCase()}
    </button>)
  })

      function renderGameStatus() {
        if(!isGameOver && isLastGuessIncorrect){
          return( 
            <p 
              className='farewell-msg'
            >
              {getFarewellText(languages[wrongGuessArrCount-1].name)}
            </p>
          )
        }
        if(isGameWon){
          return(
            //its a jsx expression it must have one parent elem
            <> 
              <h2>You win!</h2>
              <p>Well done! 🎉</p>
            </>
          )
        }
        if(isGameLost){
          return(
            <>
              <h2>Game Over!</h2>
              <p>You Lose! Better start learning Assembly👽</p>
            </>
          )
        }
      }
  //styling classname for section
  const gameStatusClass = clsx('game-status',{
      won : isGameWon,
      lost : isGameLost,
      farewell: !isGameOver && isLastGuessIncorrect
    }
  )
  //random words for currentword
  function randomWord(){
    const randomNumber = Math.ceil(Math.random() * words.length)
    return words[randomNumber]
  }
  //new game btn fun def
  function newGame(){
    setCurrentWord(() => randomWord())
    setGuessedLetters([])
  }
  
  return (
    <main>
      <header>
          <h1>Assembly: Endgame</h1>
          <p>Guess the word within 8 attempts to keep the 
          programming world safe from Assembly!</p>
      </header>

      <section 
          className={gameStatusClass}
          aria-live="polite"
          role='status'
      >
            {renderGameStatus()}
      </section>

      <section className="language-chips">
          {langElem}
      </section>

      <section className='word'>
        {letterElem}
      </section>

      <section 
                className="sr-only" 
                aria-live="polite" 
                role="status"
            >
                <p>
                    {currentWord.includes(lastGuessedLetter) ? 
                        `Correct! The letter ${lastGuessedLetter} is in the word.` : 
                        `Sorry, the letter ${lastGuessedLetter} is not in the word.`
                    }
                    You have {languages.length-1} attempts left.
                </p>

                <p>Current word: {currentWord.split("").map(letter => 
                guessedLetters.includes(letter) ? letter + "." : "blank.")
                .join(" ")}</p>
             
        </section>

      <section className="keyboard">
        {keyboaradElem}
      </section>
      {isGameOver && <button onClick={newGame} className="new-game">New Game</button>}
      {isGameWon && 
        <Confetti
          recycle={false}
          numberofPieces={800}
        />
      }
    </main>
  )
}

export default App
