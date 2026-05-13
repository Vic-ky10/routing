import { useState } from "react"



type User = {
    id: number ,
    name : string ,
    userName : string ,
    email : string ,
    phone : string 
}


export default function UserClient() {
    const [user , setUser] = useState(<User> ([])) ;
    const [loading , setLoading ] = useState(true);
    const [error , setError] = useState('')
   
   useEffect(( ) => { 
   async function fetchUsers() {
    try {
        const response = await fetch ( 
            "https://jsonplaceholder.typicode.com/users"
        );
        if(!response.ok ) throw new Error ("Failed to fetch uer");

    }catch (err) {
        ereerrds
    }
   }

 ,[]
 }




