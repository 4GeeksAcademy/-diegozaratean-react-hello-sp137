//1. Importar react
import React from "react";
//2. crear comopnente
//4. importar componete, donde lo voy a utlizar
import Header from "./Header";
//5. usar comoponete
const Contact = ()=>{
    return(
        <>
            <Header />			
			<div className="text-center">            
				<h1 className="text-center mt-5">Contatame en el siguiente numero </h1>
                <h3>+ 34 1234567</h3>
			</div>
			<h1>Footer</h1>
		</>
    )
}
//3. Exportar comopnete
export default Contact

