import Images from "../assets/Images";

const SNOWFLAKES = Array.from({ length: 42 }, (_, i) => {
    // Детерминированное распределение без скачков при ререндере
    const left = ((i * 37) % 98) + 1;                        // Позиция по ширине: 1% – 99%
    const size = (0.45 + (i % 5) * 0.13).toFixed(2);         // Размер: 0.45em – 0.97em
    const duration = 11 + (i % 9) * 1.6;                     // Скорость падения: 11s – 23.8s
    const delay = -((i * 1.7) % duration).toFixed(2);        // Отрицательная задержка: снег идёт сразу при открытии
    const sway = (i % 2 === 0 ? 1 : -1) * (1.2 + (i % 4) * 0.6); // Покачивание влево/вправо
    const opacity = (0.35 + (i % 5) * 0.12).toFixed(2);      // Прозрачность: 0.35 – 0.83

    return { id: i, left, size, duration, delay, sway, opacity };
});

const Snowfall = () => {

    return (
        <div className="snowfall_overlay" aria-hidden="true">
            {SNOWFLAKES.map((flake) => (
                <img
                    key={flake.id}
                    src={Images.snowflake1}
                    alt=""
                    className="snowflake_item"
                    style={{
                        left: `${flake.left}%`,
                        width: `${flake.size}em`,
                        opacity: flake.opacity,
                        animationDuration: `${flake.duration}s`,
                        animationDelay: `${flake.delay}s`,
                        "--sway": `${flake.sway}em`,
                    }}
                />
            ))}
        </div>
    )

};

export default Snowfall;