/* Dynamic values
1. variables
You can embed any Javascript Variable within JSX by enclosing it in currly braces .
The value of the variable will be inserted into the DOM at the respective location.
*/

/*
2. Exprssions
JSX allows you to write Javascript expessions inside curly braces. 
Thsi includes opearions , function calls,and other JavaScript expessions that produce a value.
 */

/* 
3. Function calls
Functions, especially those that return JSx , can be invoked directly within your  JSX.
*/

export const Component = () => {
    return (
    <>
        <NetflixSeries />    
        <NetflixSeries />
        <NetflixSeries />
        <NetflixSeries />
        <NetflixSeries />
    </>)
}

const NetflixSeries = () => {
    const name = "Queen of Tears";

    const returnGenre =() => {
        const genre = "RomCom";
        return genre;
    }
    let age = 19;

    // let canWatch = "Not Available"
    // if(age >= 18) canWatch = "Watch Now"

    const  canwatch = () => {
        if(age >= 18) return "Watch Now"
        return "Not Available"
    }
    
//     if (age < 18 )                                                    // 1. but this violates DRY (Do not repeat yourself)
//     {
//     return  (
//     <div>
//         <div>
//             <img src="photo.jpg" alt="Queen of Tears" width="40%" height="40%"/>
//         </div>
//         <h2>Name: {name}</h2>

//         <h3>Rating : {5+3.2}</h3>                                             {/* <h3>Rating : {rating}</h3> */}
//     <p>
//         Summary: Baek HYun-woo and Hong HAe-in navigate a tense relationship ,
//         both at home and at work. 
//         But upon deciding his future, Hyun-woo pays a visit to his family. 
//     </p>
//     <p> Genre : {returnGenre() }</p>
//     <button>Not Available</button>
//   </div>)
// }  

return  (
    <div>
        <div>
            <img src="photo.jpg" alt="Queen of Tears" width="40%" height="40%"/>
        </div>
        <h2>Name: {name}</h2>

        <h3>Rating : {5+3.2}</h3>                                             {/* <h3>Rating : {rating}</h3> */}
    <p>
        Summary: Baek HYun-woo and Hong HAe-in navigate a tense relationship ,
        both at home and at work. 
        But upon deciding his future, Hyun-woo pays a visit to his family. 
    </p>
    <p> Genre : {returnGenre() }</p>
    {/* <button>{age >= 18 ? "Watch now " : "Not Available"}</button>                    // 2. With the help of ternary operator    */}

    {/* <button>{canWatch} </button>                                           // 3. sometimes you might have very complex if conditions , for that there are some solutions. */}

    {/* 4. Solution can be better as it prevents cluterring of variables outside and encapsulates such logic inside a function. 
     One another benefit is also that, you can also pass some dynamic values as function parameter
    */}
    <button>{canwatch()}</button>
  </div>)
}