import React, { useEffect, useState } from "react";

const timeline = [
  { text: "Forty-two percent.", duration: 3000 },
  { text: "That's how much property valuations vary in India today.", duration: 4000 },
  { text: "For a two-crore loan, that's eighty-four lakh rupees of uncertainty.", duration: 4000 },
  { text: "Before a single EMI is paid.", duration: 4000, className: "red" },

  { action: "bg-blue" },

  { text: "Let me make this real for you.", duration: 3000 },
  { text: "A lender approves a two-crore Loan Against Property in a Tier-1 suburb.", duration: 4000 },
  { text: "The valuation looks solid. The paperwork is clean. The credit committee signs off.", duration: 5000 },

  { overlay: "18 MONTHS LATER", duration: 3000 },

  { text: "Eighteen months later, the account turns delinquent.", duration: 3000 },
  { text: "The asset hits the market.", duration: 3000 },

  { overlay: "SOLD: ₹1.3 CR", duration: 3000 },
  { overlay: "LOSS: ₹70 LAKH", duration: 4000, className: "red" },

  { text: "Not because the property was bad.", duration: 3000 },
  { text: "Because nobody asked the second question:", duration: 3000 },
  { text: "How fast can this actually sell?", duration: 4000 },

  { text: "The lender didn't lose money on interest.", duration: 3000 },
  { text: "They lost money on exit.", duration: 3000 },

  { text: "That's not underwriting.", duration: 2500 },
  { text: "That's gambling with collateral.", duration: 4000, className: "red" }
];

export default function CinematicSequence({ onComplete }) {
  const [index, setIndex] = useState(0);
  const [current, setCurrent] = useState({});
  const [bgBlue, setBgBlue] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // All slides played — fire onComplete after a short pause
    if (index >= timeline.length) {
      setDone(true);
      const exitTimer = setTimeout(() => {
        if (onComplete) onComplete();
      }, 1500);
      return () => clearTimeout(exitTimer);
    }

    const item = timeline[index];
    setCurrent({});

    if (item.action === "bg-blue") {
      setBgBlue(true);
      setIndex((prev) => prev + 1);
      return;
    }

    setCurrent(item);

    const timer = setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, item.duration);

    return () => clearTimeout(timer);
  }, [index, onComplete]);

  // 🎨 Styles (INLINE)
  const containerStyle = {
    width: "100%",
    height: "100%",
    background: bgBlue
      ? `linear-gradient(rgba(0,0,50,0.75), rgba(0,0,50,0.75)),
         url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab") center/cover`
      : "black",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
    color: "white",
    fontFamily: "Inter, sans-serif",
    transition: "opacity 1s ease",
    opacity: done ? 0 : 1
  };

  const textStyle = {
    fontSize: "2.2rem",
    textAlign: "center",
    maxWidth: "80%",
    lineHeight: 1.4,
    opacity: 1,
    animation: "fadeIn 1s ease"
  };

  const overlayStyle = {
    position: "absolute",
    bottom: "12%",
    fontSize: "1.6rem",
    letterSpacing: "2px",
    animation: "fadeIn 1s ease"
  };

  const redStyle = {
    color: "#ff3b3b"
  };

  return (
    <div style={containerStyle}>
      {/* Inject keyframes */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(15px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>

      {current.text && (
        <div
          style={{
            ...textStyle,
            ...(current.className === "red" ? redStyle : {})
          }}
        >
          {current.text}
        </div>
      )}

      {current.overlay && (
        <div
          style={{
            ...overlayStyle,
            ...(current.className === "red" ? redStyle : {})
          }}
        >
          {current.overlay}
        </div>
      )}
    </div>
  );
}