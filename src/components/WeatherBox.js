export default function WeatherBox({ isNight, children}){
    return (
      <div style= {{
        background: isNight ? "#1a1a2e" : "#ffffff",
        color: isNight ? "#f5f5f5" : "000000", 
        paddiing: "12px",
        borderRadius: "12px",
        marginTOp: "20px"
      }}
      >
        {children}
      </div>  
    );
}