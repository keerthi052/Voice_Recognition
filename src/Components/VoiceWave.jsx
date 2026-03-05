export default function VoiceWave({ listening }) {

  if (!listening) return null;

  return (
    <div className="wave">

      <span></span>
      <span></span>
      <span></span>

    </div>
  );
}