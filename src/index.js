import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 20000,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10000,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12000,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15000,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18000,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];

function App() {
  //App is just a variable that holds a function that returns JSX, you can also use another word just ensure it starts with a capital letter
  return (
    <div className="container">
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}

function Header() {
  // const style = {color: "red", fontSize: "48px", textTransform: "uppercase"};
  const style = {};

  return (
    <header className="header">
      <h1 style={style}>Fast React Pizza Co.</h1>
    </header>
  ); //always return a single element, if you want to return multiple elements wrap them in a div or use React.Fragment
}

function Menu() {
  const pizzas = pizzaData;
  const numPizzas = pizzas.length;

  return (
    <main className="menu">
      <h2>Our Menu</h2>

      {numPizzas > 0 ? (<>        {/*react fragments, you can use them to wrap multiple elements without adding an extra node to the DOM, you can also use the shorthand syntax <>...</> instead of <React.Fragment>...</React.Fragment>*/}
        <p>Authentic Italian pizza made with love and the freshest ingredients.Enjoy our delicious pizzas!</p>
         <ul className="pizzas">        
        {pizzas.map((pizza) => (
          <Pizza pizzaObj={pizza} key={pizza.name} />
        ))}
      </ul> </>) : <p>We're still working on our menu!</p>}       {/*conditional rendering, if numPizzas is greater than 0 then render the ul element with the pizzas, if numPizzas is 0 then render a p element with a message*/}
      {/* <Pizza name="Focaccia" photoName="pizzas/focaccia.jpg" ingredients="Bread with italian olive oil and rosemary"  price="10"/>
      <Pizza name="Pizza Margherita" photoName="pizzas/margherita.jpg" ingredients="Tomato and mozarella" price="10"/>
      <Pizza name="Pizza Spinaci" photoName="pizzas/spinaci.jpg" ingredients="Tomato, mozarella, spinach, and ricotta cheese" price={6}/>(//you can also pass numbers as props and they will be converted to strings but use curly braces to pass numbers as props) */}
    </main>
  );
}


function Pizza( {pizzaObj}) {           //intead o passing each prop individually we can pass the entire pizza object as a prop and then access the properties of the pizza object in the Pizza component, this is called destructuring props, you can also use destructuring in the function parameters like function Pizza({pizzaObj}) and then access the properties of the pizza object directly without using pizzaObj.
  // if (pizzaObj.soldOut)  return null; //if the pizza is sold out then return null which means render nothing, you can also return an empty string or a message that says sold out but in this case we just want to render nothing{
  return (
    <li className={`pizza ${pizzaObj.soldOut ? "sold-out" : ""}`}> {/*this is how you can conditionally add a class to an element, if pizzaObj.soldOut is true then add the class sold-out to the li element, if pizzaObj.soldOut is false then add an empty string which means no additional class will be added to the li element*/}
      <img src={pizzaObj.photoName} alt={pizzaObj.name} />
      <div>
        <h3>{pizzaObj.name}</h3>
        <p>{pizzaObj.ingredients}</p>
        <span>{pizzaObj.soldOut ? "SOLD OUT" : pizzaObj.price}</span>
      </div>
    </li>
  );
}



function Footer( ) {
  const hour = new Date().getHours();
  const openHour = 8;
  const closeHour = 22; //22 is 10pm in 24hr format

  const isOpen = hour >= openHour && hour <= closeHour;
  console.log(isOpen)

  return (
    <footer className="footer">
      {isOpen ? ( //if isOpen is true then render the order div, if isOpen is false then render nothing
       <Order  closeHour={closeHour}  openHour={openHour}/>
      ) : <p>we're happy to have you between {openHour}:00 and {closeHour}:00!</p>}
      {/* {new Date().toLocaleTimeString()} We are currently open{" "} */}
    </footer>
  );
}

function Order ({closeHour, openHour}) { //using a curly brace to destructure the closeHour prop. you name the new prop after the property you want to access from the pizzaObj, in this case we want to access the closeHour property from the pizzaObj so we name the new prop closeHour and then we can use it in the Order component. you can also use destructuring in the function parameters like function Order({closeHour}) and then access the closeHour variable directly without using props.closeHour.
  return  <div className="order">
          <p>
            We are open from {openHour}:00 until {closeHour}:00. Come visit us or order online.
          </p>

          <button className="btn">Order Now</button>
        </div>
}

const root = ReactDOM.createRoot(document.getElementById("root")); //this is the root element in the index.html file
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
); //this is where we render the App component to the root element, we can also render other components here as well
