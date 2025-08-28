import React from "react";

const StatsComponent = () => {
  return (
    <div
      className="framer-whujy framer-tit2io framer-v-1er8fui hover"
      data-border="true"
      tabIndex={0}
      style={{
        "--border-bottom-width": "2px",
        "--border-color": "rgba(255, 255, 255, 0.1)",
        "--border-left-width": "2px",
        "--border-right-width": "2px",
        "--border-style": "solid",
        "--border-top-width": "2px",
        background:
          "radial-gradient(50% 50% at 50% 50%, rgb(2, 0, 21) 0%, rgb(2, 0, 21) 100%)",
        width: "100%",
        borderRadius: "32px",
        opacity: 1,
      }}
      data-framer-name="Mobile"
    >
      <div className="framer-1pb4e1s" style={{ opacity: 1 }}>
        <div
          className="framer-1swq12a"
          data-framer-name="Stats"
          style={{ opacity: 1 }}
        >
          <div
            className="framer-hxclmo"
            data-framer-name="Stats"
            style={{ opacity: 1 }}
          >
            {/* Columns */}
            {Array.from({ length: 7 }).map((_, index) => (
              <div
                key={index}
                className={`framer-column-${index}`}
                data-border="true"
                data-framer-name="Column"
                style={{
                  "--border-bottom-width": "1px",
                  "--border-color": "rgb(24, 23, 41)",
                  "--border-left-width": "1px",
                  "--border-right-width": "1px",
                  "--border-style": "solid",
                  "--border-top-width": "1px",
                  backgroundColor: "rgb(10, 9, 27)",
                  borderRadius: "6px",
                  opacity: 1,
                }}
              >
                <div
                  className={`framer-rectangle-${index}`}
                  data-framer-name={`Rectangle 523${index + 1}`}
                  style={{
                    background:
                      index % 2 === 0
                        ? "linear-gradient(rgb(255, 255, 255) 0%, rgb(85, 85, 247) 100%)"
                        : "linear-gradient(rgb(81, 48, 171) 0%, rgb(29, 25, 125) 93.5%)",
                    borderRadius: "6px",
                  }}
                />
              </div>
            ))}
          </div>

          {/* Numbers */}
          <div className="framer-1ip7gsc" style={{ opacity: 1 }}>
            {["01", "02", "03", "04", "05", "06", "07"].map((num) => (
              <div
                key={num}
                className="framer-ujvqop"
                data-framer-component-type="RichTextContainer"
                style={{
                  outline: "none",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-start",
                  flexShrink: 0,
                  opacity: 0.58,
                }}
              >
                <p
                  className="framer-text"
                  style={{
                    "--font-selector": "R0Y7UG9wcGlucy1yZWd1bGFy",
                    "--framer-font-family":
                      '"Poppins", "Poppins Placeholder", sans-serif',
                    "--framer-font-size": "12px",
                    "--framer-line-height": "100%",
                    "--framer-text-alignment": "center",
                    "--framer-text-color": "rgb(255, 255, 255)",
                  }}
                >
                  {num}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsComponent;
