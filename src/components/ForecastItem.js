export default function ForecastItem({ day, temp, icon}) {
    return (
        <div
        style={{
            padding: "10px",
            borderRadius: "8px",
            background : "#f0f0f0",
            marginBottom: "10px"

       }}


    >
      <div>{day}</div>
      <div>{temp}°C</div>
      <div>{icon}</div>
    </div>
    );
}