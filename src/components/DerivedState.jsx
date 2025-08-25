import {useState} from "react";

export const DerivedState = () => {

    const [users,setUsers] = useState([
        {name: "Alice" , age:25},
        {name:"Bob" , age:30},
        {name:"Charlie" , age: 35},
    ]);

    console.log(setUsers)

    const userCount = users.length;
    const averageAge = (users.reduce((accum,curElem) => accum+curElem.age,0))/userCount;

    return (
        <div>
            <h1>Users List</h1>
            <ul>
                {users.map((user,index) => (
                    <li key={index}>
                        {user.name} - {user.age} years old
                    </li>
                ))}
            </ul>
            <p>Total Users: {userCount}</p>
            <p>Average Age : {averageAge}</p>
        </div>
    )
}