import type { CSSProperties } from "react";

const name = "Sebastian";
const lastname = "Rodriguez";

const count = [1, 2, 3, 4, 5, 6];
const isActive = true;

const addres = {
  zipCode: "ABC-123",
  country: "Canadá",
};

export const MyAwesomeApp = () => {
  const myStyles: CSSProperties = {
    backgroundColor: "#fafafa",
    borderRadius: 10,
    padding: 10,
  };

  return (
    <div>
      <h1>{name}</h1>
      <h3>{lastname}</h3>

      <p>{count.join(", ")}</p>

      <p style={myStyles}>{JSON.stringify(addres)}</p>

      <h1>{isActive ? "Activo" : "No Activo"}</h1>
    </div>
  );
};
