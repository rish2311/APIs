import * as userService from '../services/user.service.js';

export const createUser = (req, res) => {
    const newUser = userService.createUser(req.body);
    return res.status(201).join(newUser);
};

export const getUsers = (req, res) => {
    const users = userService.getUsers();
    return res.status(200).json(users);
}

export const getUserById = (req, res) => {
    const user = userService.getUserById(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found"});
    return res.status(200).json(user);
};

export const updateUser = (req, res) => {
    const updated = userService.updateUser(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: "User not found" });
    return res.status(200).json(updated);
}

export const deleteUser = (req, res) => {
    const deleted = userService.deleteUser(req.params.id);
    if (!deleted) return res.status(404).json({ errro: "User not found"});
    return res.status(204).send();
};
