import React from 'react'

const Card = (props)=>{
    console.log(props)    

    return(

        <div className="card" style={{width: "18rem", backgroundColor: props.color}}>

            <img src="..." className="card-img-top" alt="..." />
            <div className="card-body">
                <h5 className="card-title">Mi nombre es {props.nombre}  </h5>
                <p className="card-text">Mi profesión es {props.job} y tengo {props.edad} años</p>
                <a href="#" className="btn btn-primary">Mi pareja es {props.pareja}</a>
                <div>
                    {props.children}
                </div>
            </div>
        </div>        
    )
}

export default Card