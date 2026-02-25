import {createContext, useState} from 'react';

export const UserContext = createContext();

export const UserProvider = ({children}) => {
    const [userName, setUserName] = useState('');

    const updateName = (newName) => {
        setUserName(newName)
    }

    return (
        <UserContext.Provider value = {{userName, updateName}}>
            {children}
        </UserContext.Provider>
    );

};
