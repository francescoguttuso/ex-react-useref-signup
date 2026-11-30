import { useState, useRef, useEffect } from "react";
import "./App.css";

const letters = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()-_=+[]{}|;:'\",.<>?/`~";

export default function App() {
  // 1. STATI (Campi controllati)
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [description, setDescription] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // 2. REFS (Campi non controllati + riferimento all'inizio del form)
  const formTopRef = useRef(null);
  const fullNameRef = useRef(null);
  const specializationRef = useRef(null);
  const experienceYearsRef = useRef(null);

  // 3. FOCUS AUTOMATICO al primo input al mount del componente
  useEffect(() => {
    fullNameRef.current.focus();
  }, []);

  // --- VALIDAZIONI IN TEMPO REALE ---
  const isUsernameValid =
    username.length >= 6 &&
    username
      .toLowerCase()
      .split("")
      .every((char) => letters.includes(char) || numbers.includes(char));

  const passwordChars = password.toLowerCase().split("");
  const hasLetter = passwordChars.some((char) => letters.includes(char));
  const hasNumber = passwordChars.some((char) => numbers.includes(char));
  const hasSymbol = passwordChars.some((char) => symbols.includes(char));
  const isPasswordValid =
    password.length >= 8 && hasLetter && hasNumber && hasSymbol;

  const trimmedDescLength = description.trim().length;
  const isDescriptionValid =
    trimmedDescLength >= 100 && trimmedDescLength <= 1000;

  // --- GESTIONE SUBMIT ---
  const handleSubmit = (e) => {
    e.preventDefault();

    const fullName = fullNameRef.current.value;
    const specialization = specializationRef.current.value;
    const experienceYears = experienceYearsRef.current.value;

    if (
      !fullName.trim() ||
      !username.trim() ||
      !password.trim() ||
      !specialization ||
      experienceYears === "" ||
      !description.trim()
    ) {
      setErrorMessage("Errore: Tutti i campi sono obbligatori.");
      return;
    }

    const validSpecializations = ["Full Stack", "Frontend", "Backend"];
    if (!validSpecializations.includes(specialization)) {
      setErrorMessage("Errore: Seleziona una specializzazione valida.");
      return;
    }

    const parsedYears = Number(experienceYears);
    if (isNaN(parsedYears) || parsedYears <= 0) {
      setErrorMessage(
        "Errore: Gli anni di esperienza devono essere un numero positivo."
      );
      return;
    }

    if (!isUsernameValid || !isPasswordValid || !isDescriptionValid) {
      setErrorMessage(
        "Errore: Correggi i campi evidenziati prima di inviare il form."
      );
      return;
    }

    setErrorMessage("");
    console.log("Dati registrazione validi:", {
      fullName,
      username,
      password,
      specialization,
      experienceYears: parsedYears,
      description,
    });
  };

  // --- GESTIONE RESET ---
  const handleReset = () => {
    // Ripristina gli input controllati (useState)
    setUsername("");
    setPassword("");
    setDescription("");
    setErrorMessage("");

    // Ripristina manualmente gli input non controllati tramite useRef
    fullNameRef.current.value = "";
    specializationRef.current.value = "";
    experienceYearsRef.current.value = "";

    // Riporta il focus sul primo campo
    fullNameRef.current.focus();
  };

  // --- SCROLL ALL'INIZIO DEL FORM ---
  const handleScrollToTop = () => {
    formTopRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="signup-container" ref={formTopRef}>
      <h2>Registrazione Sviluppatore</h2>

      <form className="signup-form" onSubmit={handleSubmit}>
        {/* Nome completo */}
        <div className="form-group">
          <label htmlFor="fullName">Nome completo:</label>
          <input
            id="fullName"
            type="text"
            ref={fullNameRef}
            placeholder="Mario Rossi"
          />
        </div>

        {/* Username */}
        <div className="form-group">
          <label htmlFor="username">Username:</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="mariorossi99"
          />
          {username.length > 0 && (
            <span className={`feedback-msg ${isUsernameValid ? "valid" : "invalid"}`}>
              {isUsernameValid
                ? "Username valido!"
                : "Deve avere almeno 6 caratteri e solo lettere o numeri."}
            </span>
          )}
        </div>

        {/* Password */}
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
          {password.length > 0 && (
            <span className={`feedback-msg ${isPasswordValid ? "valid" : "invalid"}`}>
              {isPasswordValid
                ? "Password sicura!"
                : "Minimo 8 caratteri, con almeno 1 lettera, 1 numero e 1 simbolo."}
            </span>
          )}
        </div>

        {/* Specializzazione */}
        <div className="form-group">
          <label htmlFor="specialization">Specializzazione:</label>
          <select id="specialization" ref={specializationRef} defaultValue="">
            <option value="">-- Seleziona una specializzazione --</option>
            <option value="Full Stack">Full Stack</option>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
          </select>
        </div>

        {/* Anni di esperienza */}
        <div className="form-group">
          <label htmlFor="experienceYears">Anni di esperienza:</label>
          <input
            id="experienceYears"
            type="number"
            ref={experienceYearsRef}
            placeholder="Es. 2"
          />
        </div>

        {/* Breve descrizione */}
        <div className="form-group">
          <label htmlFor="description">Breve descrizione:</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="4"
            placeholder="Parlaci delle tue competenze e progetti..."
          />
          {description.length > 0 && (
            <span className={`feedback-msg ${isDescriptionValid ? "valid" : "invalid"}`}>
              {isDescriptionValid
                ? `Descrizione valida (${trimmedDescLength} caratteri).`
                : `Deve contenere tra 100 e 1000 caratteri (attuali: ${trimmedDescLength}).`}
            </span>
          )}
        </div>

        {/* Messaggio di errore generale */}
        {errorMessage && <p className="error-message">{errorMessage}</p>}

        {/* Pulsanti Submit e Reset */}
        <div className="button-group">
          <button type="submit" className="submit-btn">
            Registrati
          </button>
          <button type="button" className="reset-btn" onClick={handleReset}>
            Reset
          </button>
        </div>
      </form>

      {/* Freccia fissa per tornare in cima al form */}
      <button
        type="button"
        className="scroll-top-btn"
        onClick={handleScrollToTop}
        title="Torna all'inizio del form"
      >
        ↑
      </button>
    </div>
  );
}
