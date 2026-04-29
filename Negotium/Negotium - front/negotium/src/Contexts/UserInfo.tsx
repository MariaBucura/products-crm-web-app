import axios from "axios";
import type { User } from "../Types/IUser";
import { UserContext } from "./UserContext";
import { useEffect, useState } from "react";




export default function UserInfo({children} : any)  {

    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const getUser = async () => {
            const response = await axios.get("http://localhost:8000/user/me", {
                withCredentials: true
            });
            setUser(response.data);
        }

        getUser();
    }, [])


    return(
        <div>
            <UserContext value = {user}>
                {children}
            </UserContext>
        </div>
    )
}