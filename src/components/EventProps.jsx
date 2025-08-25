import "./Ev.css";

export const EventProps = () => {

    const HandleWelcomeUser = (user) => {
        alert(`Hey , ${user}`);
    }

    const handleHover = () => {
        alert("Hey thanks for hovering me");
    }

    return (
        <>
        <WelcomeUser onClick = {() => HandleWelcomeUser("vikas")}
            onMouseEnter = {handleHover}/>
        </>
    )
}

const WelcomeUser = (props) => {
    const {onClick , onMouseEnter} = props;
    const handleGreeting = () => {
        console.log(`Hey user, welcome `);
        onClick();
        
    };

    return (
        <>
            <button onClick= {onClick}>click</button>
            <button onMouseEnter={onMouseEnter}>Hover Me</button>
            <button onClick={handleGreeting}>Greeting</button>
        </>
    )
}