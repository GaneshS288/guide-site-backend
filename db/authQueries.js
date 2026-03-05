import { prisma } from "../lib/prisma.js";
/**@import {Role} from "../generated/prisma" */

/**
 * creates a new user record in database and returns resulting user.
 * @param {string} username 
 * @param {string} password 
 * @param {Role} role 
 * @returns 
 */
async function addUser(username, password, role) {
    const result = await prisma.user.create({
        data: {
            password: password,
            username: username,
            role: role,
        },
    });
    return result;
}

/**
 * fetches a user with given username from the database.
 * @param {string} username 
 * @returns 
 */
async function getUser(username) {
    const result = await prisma.user.findFirst({
        where: {
            username: username,
        },
    });
    return result;
}

/**
 * checks if a user with given username exists in the database, returns a promise that resolves to true or false
 * @param {string} username 
 * @returns 
 */
async function checkUserExists(username) {
    const result = await prisma.user.findFirst({
        where: { username: username },
    });
    return result !== null;
}

/**
 * fetches a user with given id from the database.
 * @param {number} id 
 * @returns 
 */
async function getUserById(id) {
    const result = await prisma.user.findUnique({
        where: {
            id: id,
        },
    });
    return result;
}

/**
 * updates a user's role in the db to one of ADMIN, EDITOR and USER
 * @param {number} id 
 * @param {Role} newRole 
 * @returns 
 */
async function updateUserRole(id, newRole) {
    return await prisma.user.update({
        where: {
            id: id,
        },
        data: {
            role: newRole,
        },
    });
}

/**
 * fetches all users in the database.
 * @returns 
 */
async function getAllUsers() {
    const result = await prisma.user.findMany({
        select: {
            id: true,
            username: true,
            role: true,
        },
    });
    return result;
}

export default {
    addUser,
    getUser,
    getUserById,
    checkUserExists,
    updateUserRole,
    getAllUsers,
};
