import { prisma } from "../lib/prisma.js";

/**
 * fetches a game block with given block id and game id
 * @param {{id: number, gameId: number}} param0 
 * @returns 
 */
async function getBlock({ id, gameId }) {
    return await prisma.block.findUnique({
        where: {
            id, page: {
                gameId
            }
        },
        include: {
            files: true,
        },
    });
}

/**
 * deletes a game block with given block id and game id
 * @param {{id: number, gameId: number}} param0 
 * @returns 
 */
async function deleteBlock({ id, gameId }) {
    return await prisma.block.delete({
        where: {
            id, page: { gameId }
        },
    });
}

/**
 * updates a game block with new content
 * @param {{id: number, content: string, content2: string, gameId: number}} param0 
 * @returns 
 */
async function updateBlock({ id, content, content2, gameId }) {
    return await prisma.block.update({
        where: {
            id, page: { gameId }
        },
        data: {
            content: {
                type: "richText",
                content,
                content2,
            },
        },
    });
}

export default { deleteBlock, updateBlock, getBlock };
