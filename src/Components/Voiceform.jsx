import { useState, useRef } from "react";
import MicButton from "../Components/Micbutton";
import VoiceWave from "../Components/VoiceWave";
import { smartParser } from "../utils/voiceParser";
import "../Styles/Voice.css";

export default function VoiceForm() {

  const [listening,setListening] = useState(false);

  const [form,setForm] = useState({
    name:"",
    address:"",
    phone:""
  });

  const recognitionRef = useRef(null);

  const startListening = () => {

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    const recognition = new SpeechRecognition();

    recognition.lang = "ta-IN";
    recognition.continuous = true;

    recognition.onresult = (event) => {

      const transcript =
        event.results[event.results.length - 1][0].transcript;

      console.log("VOICE:", transcript);

      const parsed = smartParser(transcript);

      console.log("PARSED:", parsed);

      setForm(prev => ({
        ...prev,
        ...parsed
      }));

    };

    recognition.start();

    recognitionRef.current = recognition;

    setListening(true);

  };

  const stopListening = () => {

    recognitionRef.current && recognitionRef.current.stop();

    setListening(false);

  };

  return (

    <div className="container">

      <h2>🎤 Voice AI Form</h2>

      <MicButton
        listening={listening}
        start={startListening}
        stop={stopListening}
      />

      <VoiceWave listening={listening}/>

      <input
        placeholder="Name"
        value={form.name}
        onChange={(e)=>setForm({...form,name:e.target.value})}
      />

      <input
        placeholder="Address"
        value={form.address}
        onChange={(e)=>setForm({...form,address:e.target.value})}
      />

      <input
        placeholder="Phone"
        value={form.phone}
        onChange={(e)=>setForm({...form,phone:e.target.value})}
      />
<p>🎙 Speak like: "பெயர் கீர்த்தி முகவரி சென்னை நம்பர் 9876543210"</p>
    </div>

  );
}