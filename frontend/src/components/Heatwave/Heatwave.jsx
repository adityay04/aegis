import "./Heatwave.css";

const WAVE_COLORS = ["#c1121f", "#cf5949", "#dd9e75", "#f4d7b6", "#f4f1ea"];

export default function Heatwave() {
  return (
    <div className="heatwave-scene" aria-hidden="true">
      <div className="heatwave-glow" />
      {Array.from({ length: 8 }, (_, index) => (
        <span
          key={index}
          className="heatwave-ring"
          style={{
            "--wave-index": index,
            "--wave-color": WAVE_COLORS[index % WAVE_COLORS.length],
          }}
        />
      ))}
    </div>
  );
}
