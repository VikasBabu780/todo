import "./Ev.css";

export const EventHandling = () => {

    // function handleButtonClick(){
    //     alert("Hey I am onCLick Event");
    // }

    const handleButtonClick =() => {
        alert("Hey I am OnCLick Event")
    }

    const handleWelcomeUser = (user) => {
        console.log(`Hey ${user}, welcome`)
    }

    return (
        <>

            {/* // function components with named function 
            // Remember how we haven't called thsi function ,if you call this function here then it will run without event clicking. 
            you just need to pass reference and not call here. */}

            <button onClick={handleButtonClick}>Click Me</button>
            <br />

            {/* In React, event handlers recieve the event object as an argument by default. However, 
            when you use an arroe function directly in the onClick attribute without passing the event explicitly,
            React doesn't pass the event object to your handler funcion. This is because the arrow function creates a new 
            function and calls your handler without passing any arguments. */}

            <button onClick={ () => handleButtonClick()}>Click Me 2</button>
            <br />

            {/* Inline Event Handlers */}
            <button onClick = {(event) => console.log(event)}>Inline Function</button>

            {/* Function components with inline Arrow function */}
            <button onClick = {() => alert()}>Inline Arrow function</button>

            {/* Passing Argumnets to Event Handlers */}
            {/* <button onClick={handleWelcomeUser("vikas")}>click me</button> */}
            <button onClick={() => handleWelcomeUser("vikas")}>click me</button>
        </>
    )
}