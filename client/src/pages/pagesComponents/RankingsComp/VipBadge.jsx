import React from "react";

const VipBadge = ({ vipType, vipDateExpire }) => {
  if (!vipType || vipType === 0 || !vipDateExpire) return null;

  const isExpired = new Date(vipDateExpire) <= new Date();
  if (isExpired) return null;

  const vipConfig = {
    1: {
      label: "Bronze VIP",
      borderStart: "#f59e0b",
      borderEnd: "#78350f",
      bgStart: "#451a03",
      bgEnd: "#92400e",
      accentStart: "#fde68a",
      accentEnd: "#d97706",
      textShadow: "rgba(0, 0, 0, 0.65)",
      stars: 1,
    },
    2: {
      label: "Silver VIP",
      borderStart: "#ffffff",
      borderEnd: "#64748b",
      bgStart: "#334155",
      bgEnd: "#94a3b8",
      accentStart: "#ffffff",
      accentEnd: "#cbd5e1",
      textShadow: "rgba(0, 0, 0, 0.65)",
      stars: 2,
    },
    3: {
      label: "Gold VIP",
      // Насыщенный золотой контур и глубокий янтарно-золотой фон
      borderStart: "#fef9c3",
      borderEnd: "#b45309",
      bgStart: "#a1771c",
      bgEnd: "#e98b20",
      accentStart: "#ffffff",
      accentEnd: "#fde047",
      textShadow: "rgba(69, 26, 3, 0.85)",
      stars: 3,
    },
  };

  const cfg = vipConfig[vipType];
  if (!cfg) return null;

  const borderId = `vip-border-${vipType}`;
  const bgId = `vip-bg-${vipType}`;
  const textId = `vip-text-${vipType}`;

  return (
    <span
      className={`vip_badge vip_type_${vipType}`}
      title={`${cfg.label} (до ${new Date(vipDateExpire).toLocaleDateString()})`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        flexShrink: 0,
        marginLeft: "0.35em",
        verticalAlign: "middle",
      }}
    >
      <svg
        viewBox="0 0 100 92"
        fill="none"
        xmlns="http://w3.org"
        style={{
          width: "1.65em",
          height: "1.5em",
          display: "block",
        }}
      >
        <defs>
          <linearGradient id={borderId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={cfg.borderStart} />
            <stop offset="100%" stopColor={cfg.borderEnd} />
          </linearGradient>

          <linearGradient id={bgId} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor={cfg.bgStart} />
            <stop offset="100%" stopColor={cfg.bgEnd} />
          </linearGradient>

          <linearGradient id={textId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={cfg.accentStart} />
            <stop offset="100%" stopColor={cfg.accentEnd} />
          </linearGradient>
        </defs>

        {/* Внешний контур щита */}
        <path
          d="M22 6 H78 Q86 6 90 14 L96 34 Q99 44 91 52 L56 86 Q50 91 44 86 L9 52 Q1 44 4 34 L10 14 Q14 6 22 6 Z"
          fill={`url(#${borderId})`}
        />

        {/* Внутренний фон щита */}
        <path
          d="M25 12 H75 Q81 12 84 18 L89 35 Q91 42 85 48 L54 79 Q50 83 46 79 L15 48 Q9 42 11 35 L16 18 Q19 12 25 12 Z"
          fill={`url(#${bgId})`}
        />

        {/* Глянцевый блик */}
        <path
          d="M25 12 H75 Q81 12 84 18 L88 31 Q50 42 12 31 L16 18 Q19 12 25 12 Z"
          fill="#ffffff"
          fillOpacity="0.18"
        />

        {/* Центральная звезда */}
        <polygon
          points="50,15 52.2,20 57.5,20.5 53.5,24 54.8,29.2 50,26.3 45.2,29.2 46.5,24 42.5,20.5 47.8,20"
          fill={`url(#${textId})`}
        />

        {/* Боковые звезды */}
        {cfg.stars >= 2 && (
          <polygon
            points="33,19 34.5,22.5 38.2,22.8 35.4,25.2 36.3,28.8 33,26.8 29.7,28.8 30.6,25.2 27.8,22.8 31.5,22.5"
            fill={`url(#${textId})`}
          />
        )}
        {cfg.stars >= 3 && (
          <polygon
            points="67,19 68.5,22.5 72.2,22.8 69.4,25.2 70.3,28.8 67,26.8 63.7,28.8 64.6,25.2 61.8,22.8 65.5,22.5"
            fill={`url(#${textId})`}
          />
        )}

        {/* Тень под текстом VIP */}
        <text
          x="50"
          y="60"
          textAnchor="middle"
          fill={cfg.textShadow}
          fontFamily="Arial Black, Impact, sans-serif"
          fontWeight="900"
          fontSize="28"
          letterSpacing="1"
        >
          VIP
        </text>

        {/* Основная надпись VIP */}
        <text
          x="50"
          y="58"
          textAnchor="middle"
          fill={`url(#${textId})`}
          fontFamily="Arial Black, Impact, sans-serif"
          fontWeight="900"
          fontSize="28"
          letterSpacing="1"
        >
          VIP
        </text>
      </svg>
    </span>
  );
};

export default VipBadge;
