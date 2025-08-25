import React from "react"

export const Component = () => {
    return (
    <>
        <NetflixSeries />    // you can also use this syntax simply
        <NetflixSeries />
        <NetflixSeries />
        <NetflixSeries />
        <NetflixSeries />
    </>)



    // <React.Fragment>             // this is another way to remove extra div or we can simply write Fragment in place of React.Fragment
    //     <NetflixSeries />
    //     <NetflixSeries />
    //     <NetflixSeries />
    //     <NetflixSeries />
    //     <NetflixSeries />
    // </React.Fragment>
    
    
    
    // ( [<NetflixSeries key="1" />,             // this is the one way using array 
    //     <NetflixSeries key="2" />,
    //     <NetflixSeries key="3" />
    // ])

    // <div>                              // after doing this we are having an extra div tha is not good practice
    //     <NetflixSeries />
    //     <NetflixSeries />
    //     <NetflixSeries />
    //     <NetflixSeries />
    //     <NetflixSeries />
    // </div>
    
}

const NetflixSeries = () => {
  return  (
    <div>
        <div>
            <img src="photo.jpg" alt="Queen of Tears" width="40%" height="40%"/>
        </div>
        <h2>Name: Queen of Tears</h2>

        <h3>Rating : 8.2</h3>
    <p>
        Summary: Baek HYun-woo and Hong HAe-in navigate a tense relationship ,
        both at home and at work. 
        But upon deciding his future, Hyun-woo pays a visit to his family. 
    </p>
  </div>)
}