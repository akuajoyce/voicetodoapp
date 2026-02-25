import React from "react";
import useSpeechRecognition from "../hooks/useSpeechRecognition";

const VoiceButton = ({ onVoiceResult }) => {
  const {
    transcript,
    isListening,
    startListening,
    stopListening,
    resetTranscript,
  } = useSpeechRecognition();

  const handleClick = () => {
    if (isListening) {
      stopListening();
    } else {
      resetTranscript();
      startListening();
    }
  };

  // When transcript updates, send it to parent
  React.useEffect(() => {
    if (transcript) {
      onVoiceResult(transcript);
      resetTranscript();
    }
  }, [transcript]);

   return (
  <div style={{ marginTop: "10px" }}>
    <button onClick={handleClick}>
      {isListening ? "Listening... 🎙️" : "Start Voice 🎤"}
    </button>

    {isListening && (
      <p style={{ color: "green", marginTop: "5px" }}>
        🎧 Listening... Speak now
      </p>
    )}
  </div>
  );
};

export default VoiceButton;