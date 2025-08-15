export default function Pad(props) {
  return (
    <button
      style={{
        backgroundColor: props.color,
        width: "100px",
        height: "100px",
        margin: "10px",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
      }}
    ></button>
  );
}
