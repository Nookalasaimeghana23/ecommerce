import { onAuthStateChanged, signOut } from "firebase/auth";
import React, { createContext, useState } from "react";
import { _auth } from "../Backend/firebase";
import { toast } from 'react-hot-toast'

export const authUser = createContext();

const AuthContext = ({ children }) => {
    let [userdata, setUserdata] = useState("");
    let [logout, setLogout] = useState(true);

    async function Logout() {
        await signOut(_auth)
        toast.success("Successfully Logged Out");

    }

    let userAuthData = onAuthStateChanged(_auth, (userdata) => {
        setUserdata(userdata);
    });

    return (
        <authUser.Provider value={{ userdata, Logout }}>
            {children}
        </authUser.Provider>
    );
};

export default AuthContext;