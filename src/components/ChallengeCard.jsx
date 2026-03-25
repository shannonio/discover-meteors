import { useStore } from "../store/useStore";
import { getChallengePrompt } from "../utils/facts";

export default function ChallengeCard() {
  const selectedMeteorite = useStore((s) => s.selectedMeteorite);

  return (
    <div className="panel challenge-panel">
      <h2>🎯 Explorer Challenge</h2>
      <p>{getChallengePrompt(selectedMeteorite)}</p>
    </div>
  );
}
