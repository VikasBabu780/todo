import "./Ev.css"

export const EventPropogation = () => {
    const handleGrandParent = () => {
        console.log("GarndParent Clicked");
        
    }
    const handleParentClick = () => {
        console.log("Parent clicked")
    }

    const handleChidClick = (event) => {
        console.log(event)
        event.stopPropagation();
        console.log("Child Clicked")
    }

    return (
        <section className="main-div">
            <div className = "g-div" onClickCapture={handleGrandParent}>
                <div className = "p-div" onClickCapture={handleParentClick}>
                    <button className="c-div" onClickCapture= {handleChidClick}>
                        Child Div
                    </button>
                </div>
            </div>
        </section>
    );
}