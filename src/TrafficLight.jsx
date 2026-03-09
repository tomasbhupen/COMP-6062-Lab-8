function TrafficLight({ color, on }) {

  const style = {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    margin: "10px",
    backgroundColor: on ? color : "grey"
  };

  return (
    <div style={style}></div>
  );

}

export default TrafficLight;