import { useEffect, useState } from "react";

function App() {
  const [numberOfWardrobe, setNumberOfWardrobe] = useState<number | null>(
    localStorage.getItem("wardrobe")
      ? parseInt(localStorage.getItem("wardrobe")!)
      : null
  );

  const registerWardrobeNumber = async () => {
    if (numberOfWardrobe !== null) return;
    const response = await fetch(
      "https://party-wardrobe-api-6f71b0df9068.herokuapp.com/api/wardrobe",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (response.ok && response.status === 201) {
      const data: {
        success: boolean;
        entry: {
          id: number;
          time: string;
        };
      } = await response.json();

      setNumberOfWardrobe(data.entry.id);
      localStorage.setItem("wardrobe", data.entry.id.toString());
    }
  };

  useEffect(() => {
    const run = async () => {
      if (numberOfWardrobe != null) return;

      if (sessionStorage.getItem("wardrobe_registering") === "1") return;
      sessionStorage.setItem("wardrobe_registering", "1");

      try {
        await registerWardrobeNumber();
      } finally {
        sessionStorage.removeItem("wardrobe_registering");
      }
    };
    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
          alignItems: "center",
          height: "100vh",
          fontSize: "24px",
          fontFamily: "Arial, sans-serif",
          paddingLeft: "20px",
          paddingRight: "20px",
        }}
      >
        <p
          style={{
            textAlign: "center",
            marginLeft: "auto",
            position: "fixed",
            top: 0,
            marginRight: "auto",
            fontSize: "18px",
          }}
        >
          Garderoba Bal Facultatea de Drept
        </p>

        <h1 style={{ fontSize: "8rem", fontWeight: "bold" }}>
          {numberOfWardrobe}
        </h1>
      </div>
    </>
  );
}

export default App;
