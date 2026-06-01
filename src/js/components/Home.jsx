import React from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";
//4. importar componete, donde lo voy a utlizar
import Header from "./Header";
import Jumbotron from "./Jumbotron";
import Product from "./Product";
import Card from "./Card";

//5. usar comoponete
//create your first component
const Home = () => {
	return (
		<>
			<Header />
			<Card color='pink' nombre='jose enrique anastasio fernando diego de la torre de la vega' job='medico' pareja='la hija alcalde' />

			<Card color='orange' edad={43} nombre='goku' job='guerrero' pareja='milk/chichi' />
			<Card color='red' nombre='tokyo' job='ladrona' pareja='rio' />
			<Card color='white' edad={16} nombre='katniss everdeen' job='superviviente' pareja='peta melak' >
				<p>hola</p>
				<button>Mi boton</button>

			</Card>
			<Jumbotron />
			
			<div className="text-center">            
				<h1 className="text-center mt-5">Hola Bienvenidos a React 123 ⚛️</h1>
			</div>
			<Product />
			<h1>Footer</h1>
		</>
	);
};

export default Home;