import React, { useState } from "react";

function Hex2Rgb() {
  const [hex, setHex] = useState("#");
  const [rgb, setRgb] = useState("");
  const [isValid, setIsValid] = useState(null);

  const handleChange = (e) => {
    const value = e.target.value;
    setHex(value);

    if (value.length < 7) {
      setRgb("");
      setIsValid(null);
      return;
    }

    if (value.length > 7) {
      return;
    }

    const hexPattern = /^#[0-9a-fA-F]{6}$/;

    if (!hexPattern.test(value)) {
      setIsValid(false);
      setRgb("Ошибка!");
      return;
    }

    const r = parseInt(value.slice(1, 3), 16);
    const g = parseInt(value.slice(3, 5), 16);
    const b = parseInt(value.slice(5, 7), 16);

    const rgbString = `rgb(${r}, ${g}, ${b})`;
    setIsValid(true);
    setRgb(rgbString);
  };

  let backgroundStyle = {};
  if (isValid === true) {
    backgroundStyle.backgroundColor = rgb;
  } else if (isValid === false) {
    backgroundStyle.backgroundColor = "#ff0000";
  } else {
    backgroundStyle.backgroundColor = "#e0e0e0e8";
  }

  return (
    <div className="converter" style={backgroundStyle}>
      <div className="converter-inner">
        <label className="converter-label">
          HEX
          <input
            className="converter-input"
            type="text"
            value={hex}
            onChange={handleChange}
            maxLength={7}
            placeholder="#RRGGBB"
          />
        </label>

        <div className={`converter-output ${isValid === false ? "error" : ""}`}>
          {isValid === null && "Введите цвет в формате #RRGGBB"}
          {isValid === true && rgb}
          {isValid === false && "Ошибка!"}
        </div>
      </div>
    </div>
  );
}

export default Hex2Rgb;