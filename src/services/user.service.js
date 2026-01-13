// We will use in memory DB instead of real DB. 
// This code functionality will work as Mini DB.

let users = [];
let idCounter = 1;

export const createUser = ({ name, email }) => { // name, email are input
    const newUser = { id: idCounter++, name, email }; // newUser obj takes 3 fields
    users.push(newUser); // user added to new list
    return newUser; // returns the new user
};

export const getUsers = () => users; // return all users list

// finds user with specific id (unique user)
export const getUserById = (id) => users.find(u => u.id === Number(id));

// Update user unique id se dhundhta hai, nahi mila to null return, mil gya to 
// Object data reassign new data, fir updated user return hota hai
export const updateUser = (id, data) => {
    const user = users.find(u => u.id === Number(id));
    if (!user) return null;
    Object.assign(user, data);
    return user;
};


export const deleteUser = (id) => {
    const index = users.findIndex(u => u.id === Number(id));
    if(index === -1) return false;
    users.splice(index, 1);
    return true;
}
