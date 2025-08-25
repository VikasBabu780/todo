// coding challenge:
// create a react application that demonstrate the use of props by building a simple profile card system .
// Each profile card should display a usere's name ,age and a personnalized greeting message .Additionally, use props. children
// to allow for flexible content inside each profile  card

function Profile(){
    return(
        <div>
            <h1>Profile card Challenge</h1>
            <ProfileCard
            name = "Alice"
            age = {30}
            greeting = {
                <div>
                    <strong>Hi Alice, have a wonderful day!</strong>
                </div>
            }
            >
                <p>Hobbies : Reading ,Hiking</p>
                <button>Contact</button>
            </ProfileCard>

        <ProfileCard
            name = "Bob"
            age = {20}
            greeting = {
                <div>
                    <strong>Hi Bob, have a wonderful day!</strong>
                </div>
            }
            >
                <p>Hobbies : Reading ,Gaming</p>
                <button>Contact</button>
            </ProfileCard>
        </div>  
    )
}
export default Profile;

function ProfileCard(props){
    const {name,age,greeting, children} = props
    return(
        <>
        <h2>Name : {name}</h2>
        <p>Age : {age}</p>
        <p>{greeting}</p>
        <div>{children}</div>
        </>
    )
}