import React from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";
//4. importar componete, donde lo voy a utlizar
import Header from "./Header";
import Jumbotron from "./Jumbotron";
import Product from "./Product";

//5. usar comoponete
//create your first component
const Home = () => {
	return (
		<>
			<Header />
			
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