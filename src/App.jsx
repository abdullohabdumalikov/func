import "./App.css";
import Button from "./componenets/ui/Button/Button";
function App() {
  const changeRed = () => {
    document.querySelector("body").style.backgroundColor = "red";
  };
  const changeGreen = () => {
    document.querySelector("body").style.backgroundColor = "green";
  };
  const changeBlue = () => {
    document.querySelector("body").style.backgroundColor = "blue";
  };

  const changeRandom = () => {
    let random1 = Math.round(Math.random() * 256);
    let random2 = Math.round(Math.random() * 256);
    let random3 = Math.round(Math.random() * 256);
    let random4 = Math.random() * 1;
    let rang = `rgba(${random1}, ${random2}, ${random3}, ${random4.toFixed(
      1
    )} )`;
    console.log(rang);
    document.querySelector("body").style.backgroundColor = rang;
    localStorage.setItem("rang", rang);
  };

  let randomuser = document.querySelector(".random-btn");
  let ul = document.querySelector(`ul`);

  const randomName = () => {
    const names = [
      "Ali",
      "Ali",
      "Vali",
      "Sardor",
      "Jasur",
      "Behruz",
      "Dilshod",
      "Kamron",
      "Aziz",
      "Mirjalol",
      "Jahongir",
      "Malika",
      "Nigora",
      "Dilnoza",
      "Laylo",
      "Ziyoda",
      "Madina",
      "Shahnoza",
      "Munisa",
      "Gulbahor",
      "Rayhon",
    ];
    let random = Math.round(Math.random() * names.length - 1);
    document.querySelector(
      `li`
    ).textContent = `Random User is: ${names[random]}`;
  };



  return (
    <div>
      <Button text={"Red"} myFunction={changeRed} bgColor={"red"} />
      <Button text={"Green"} myFunction={changeGreen} bgColor={"green"} />
      <Button text={"Blue"} myFunction={changeBlue} bgColor={"blue"} />
      <Button
        text={"Random Color"}
        myFunction={changeRandom}
        bgColor={localStorage.getItem("rang")}
      />
      <button onClick={randomName} className="random-btn">
        Random User Name
      </button>
      <ul>
        <li className="li">aaaa</li>
      </ul>
      <button onClick={randomIMG} className="random-btn">
        Random User Name
      </button>
    </div>
  );
}

export default App;
