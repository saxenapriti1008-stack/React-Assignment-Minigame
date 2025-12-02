import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MyApiGame.css";

const correctSound = new Audio("/sounds/correct.wav");
const wrongSound = new Audio("/sounds/wrong.wav");
const revealSound = new Audio("/sounds/reveal.wav");

export default function MyApiGame() {
  const navigate = useNavigate();

  const [pokemon, setPokemon] = useState(null);
  const [guess, setGuess] = useState("");
  const [result, setResult] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const loggedIn = localStorage.getItem("loggedIn");
    if (loggedIn !== "true") navigate("/login");
  }, [navigate]);

  function fetchRandomPokemon() {
    const id = Math.floor(Math.random() * 151) + 1;
    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setPokemon(data);
        setGuess("");
        setResult("");
        setRevealed(false);
      });
  }

  useEffect(() => {
    fetchRandomPokemon();
  }, []);

  function checkAnswer() {
    if (!pokemon) return;

    setRevealed(true);
    revealSound.play();

    if (guess.toLowerCase() === pokemon.name.toLowerCase()) {
      setResult(`Correct! It's ${pokemon.name}!`);
      setScore(score + 1);
      correctSound.play();
    } else {
      setResult(`Wrong! It was ${pokemon.name}.`);
      wrongSound.play();
    }
  }

  if (!pokemon) return <p>Loading...</p>;

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Guess the Pokémon!</h1>
        <h3 className="score">Score: {score}</h3>

        <img
          src={pokemon.sprites.other["official-artwork"].front_default}
          alt="pokemon"
          className="image"
          style={{
            filter: revealed ? "brightness(1)" : "brightness(0)",
            transform: revealed ? "scale(1)" : "scale(0.9)",
          }}
        />

        <input
          type="text"
          placeholder="Enter Pokémon name..."
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          className="input"
        />

        <button onClick={checkAnswer} className="buttonPrimary">
          Guess
        </button>

        <p className="result">{result}</p>

        <button onClick={fetchRandomPokemon} className="buttonSecondary">
          Next Pokémon
        </button>

        <button
          className="buttonSecondary"
          onClick={() => {
            localStorage.removeItem("loggedIn");
            navigate("/login");
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
