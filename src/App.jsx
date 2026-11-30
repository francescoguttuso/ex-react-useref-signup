import { useState } from "react";
import "./App.css";

// Stringhe di riferimento dal suggerimento
const letters = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()-_=+[]{}|;:'\",.<>?/`~";

export default function App() {
  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    password: "",
    specialization: "",
    experienceYears: "",
    description: "",
  });

  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // --- VALIDAZIONI IN TEMPO REALE (Derivate dallo stato) ---

  // 1. Username: almeno 6 caratteri e solo alfanumerici (lettere o numeri)
  const isUsernameValid =
    formData.username.length >= 6 &&
    formData.username
      .toLowerCase()
      .split("")
      .every((char) => letters.includes(char) || numbers.includes(char));

  // 2. Password: almeno 8 caratteri, 1 lettera, 1 numero e 1 simbolo
  const passwordChars = formData.password.toLowerCase().split("");
  const hasLetter = passwordChars.some((char) => letters.includes(char));
  const hasNumber = passwordChars.some((char) => numbers.includes(char));
  const hasSymbol = passwordChars.some((char) => symbols.includes(char));
  const isPasswordValid =
    formData.password.length >= 8 && hasLetter && hasNumber && hasSymbol;

  // 3. Descrizione: tra 100 e 1000 caratteri (esclusi spazi iniziali e finali)
  const trimmedDescLength = formData.description.trim().length;
  const isDescriptionValid =
    trimmedDescLength >= 100 && trimmedDescLength <= 1000;

  // --- GESTIONE SUBMIT ---
  const handleSubmit = (e) => {
    e.preventDefault();

    const {
      fullName,
      username,
      password,
      specialization,
      experienceYears,
      description,
    } = formData;

    // Controllo campi vuoti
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

    // Controllo specializzazione
    const validSpecializations = ["Full Stack", "Frontend", "Backend"];
    if (!validSpecializations.includes(specialization)) {
      setErrorMessage("Errore: Seleziona una specializzazione valida.");
      return;
    }

    // Controllo anni di esperienza
    const parsedYears = Number(experienceYears);
    if (isNaN(parsedYears) || parsedYears <= 0) {
      setErrorMessage(
        "Errore: Gli anni di esperienza devono essere un numero positivo."
      );
      return;
    }

    // Controllo che anche le validazioni della Milestone 2 siano superate
    if (!isUsernameValid || !isPasswordValid || !isDescriptionValid) {
      setErrorMessage(
        "Errore: Correggi i campi evidenziati prima di inviare il form."
      );
      return;
    }

    setErrorMessage("");
    console.log("Dati registrazione validi:", {
      ...formData,
      experienceYears: parsedYears,
    });
  };

  return (
    <div className="signup-container">
      <h2>Registrazione Sviluppatore</h2>

      <form className="signup-form" onSubmit={handleSubmit}>
        {/* Nome completo */}
        <div className="form-group">
          <label htmlFor="fullName">Nome completo:</label>
          <input
            id="fullName"
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Mario Rossi"
          />
        </div>

        {/* Username + Validazione Real-time */}
        <div className="form-group">
          <label htmlFor="username">Username:</label>
          <input
            id="username"
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="mariorossi99"
          />
          {formData.username.length > 0 && (
            <span className={`feedback-msg ${isUsernameValid ? "valid" : "invalid"}`}>
              {isUsernameValid
                ? "Username valido!"
                : "Deve avere almeno 6 caratteri e solo lettere o numeri."}
            </span>
          )}
        </div>

        {/* Password + Validazione Real-time */}
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            id="password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
          />
          {formData.password.length > 0 && (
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
          <select
            id="specialization"
            name="specialization"
            value={formData.specialization}
            onChange={handleChange}
          >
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
            name="experienceYears"
            value={formData.experienceYears}
            onChange={handleChange}
            placeholder="Es. 2"
          />
        </div>

        {/* Breve descrizione + Validazione Real-time */}
        <div className="form-group">
          <label htmlFor="description">Breve descrizione:</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            placeholder="Parlaci delle tue competenze e progetti..."
          />
          {formData.description.length > 0 && (
            <span className={`feedback-msg ${isDescriptionValid ? "valid" : "invalid"}`}>
              {isDescriptionValid
                ? `Descrizione valida (${trimmedDescLength} caratteri).`
                : `Deve contenere tra 100 e 1000 caratteri (attuali: ${trimmedDescLength}).`}
            </span>
          )}
        </div>

        {/* Messaggio di errore generale al submit */}
        {errorMessage && <p className="error-message">{errorMessage}</p>}

        <button type="submit" className="submit-btn">
          Registrati
        </button>
      </form>
    </div>
  );
}
