import { useState } from "react";
import "./App.css";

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

    // 1. Verifica che tutti i campi siano compilati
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

    // 2. Verifica che una specializzazione valida sia selezionata
    const validSpecializations = ["Full Stack", "Frontend", "Backend"];
    if (!validSpecializations.includes(specialization)) {
      setErrorMessage("Errore: Seleziona una specializzazione valida.");
      return;
    }

    // 3. Verifica che gli anni di esperienza siano un numero positivo (> 0)
    const parsedYears = Number(experienceYears);
    if (isNaN(parsedYears) || parsedYears <= 0) {
      setErrorMessage(
        "Errore: Gli anni di esperienza devono essere un numero positivo."
      );
      return;
    }

    // Stampa in console se valido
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

        {/* Username */}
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
        </div>

        {/* Password */}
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

        {/* Breve descrizione */}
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
        </div>

        {/* Messaggio di errore */}
        {errorMessage && <p className="error-message">{errorMessage}</p>}

        <button type="submit" className="submit-btn">
          Registrati
        </button>
      </form>
    </div>
  );
}
