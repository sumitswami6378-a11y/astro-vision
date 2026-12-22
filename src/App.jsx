import { useEffect, useRef, useState } from "react";
import StarsBackground from "./components/StarsBackground";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AstroForm from "./components/AstroForm";
import ResultSection from "./components/ResultSection";
import Footer from "./components/Footer";
import { predictions } from "./data/predictions";
import { getZodiac } from "./utils/zodiac";

const INITIAL_FORM = {
  firstName: "",
  lastName: "",
  birthDate: "",
  birthLocation: "",
};

export default function App() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [isLoading, setIsLoading] = useState(false);
  const [reading, setReading] = useState(null);

  const resultRef = useRef(null);
  const timerRef = useRef(null);

  // Clean up timer if component unmounts mid-reading
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Scroll smoothly to results once rendered
  useEffect(() => {
    if (reading && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [reading]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const firstName = formData.firstName.trim();
    const lastName = formData.lastName.trim();
    const birthDate = formData.birthDate;
    const birthLocation = formData.birthLocation.trim();

    if (!firstName || !lastName || !birthDate || !birthLocation) {
      alert("Please fill all the details.");
      return;
    }

    setIsLoading(true);

    timerRef.current = setTimeout(() => {
      const zodiacData = getZodiac(birthDate);

      if (!zodiacData) {
        alert("Invalid date of birth.");
        setIsLoading(false);
        return;
      }

      const zodiacPredictions = predictions.filter(
        (prediction) => prediction.sign === zodiacData.name
      );

      if (zodiacPredictions.length === 0) {
        alert(`Prediction not found for ${zodiacData.name}. Please try again.`);
        setIsLoading(false);
        return;
      }

      const randomIndex = Math.floor(Math.random() * zodiacPredictions.length);
      const selectedPrediction = zodiacPredictions[randomIndex];

      setReading({
        fullName: `${firstName} ${lastName}`,
        zodiac: zodiacData,
        prediction: selectedPrediction,
      });

      setIsLoading(false);
    }, 1200);
  }

  function handleNewReading() {
    setReading(null);
    setFormData(INITIAL_FORM);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      <StarsBackground />
      <Header />
      <main>
        <Hero />
        <AstroForm
          formData={formData}
          onChange={handleChange}
          onSubmit={handleSubmit}
          isLoading={isLoading}
        />
        <ResultSection
          ref={resultRef}
          reading={reading}
          onNewReading={handleNewReading}
        />
      </main>
      <Footer />
    </>
  );
}