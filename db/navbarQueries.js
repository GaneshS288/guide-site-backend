import { prisma } from "../lib/prisma.js";
/**@import {Prisma} from "../generated/prisma"*/

export async function getGames() {
    return await prisma.game.findMany();
}

/**
 * 
 * @param {Record<string, string>} navbarData 
 */
export async function updateNavbarData(navbarData) {
    const result = await prisma.game.update({
        where: {
            id: 1, // temporary for LDG
        },
        data: {
            navbar: navbarData,
        },
    });
}

export async function getMapData() {
    return await prisma.game.findMany({
        include: {
            sections: {
                include: {
                    pages: true,
                },
            },
        },
    });
}

async function getAllSections() {
    return await prisma.section.findMany();
}

/**
 * 
 * @param {number} gameId 
 * @returns 
 */
async function getSectionsByGameId(gameId) {
    const sections = await prisma.section.findMany({
        where: { gameId },
        include: { pages: true },
        orderBy: { order: "asc" },
    });
    return sections;
}

export default {
    getSectionsByGameId,
    getAllSections,
};
