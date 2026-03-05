import { Prisma } from "../generated/prisma/index.js";
import { prisma } from "../lib/prisma.js";

async function getGames() {
    return await prisma.game.findMany();
}

/**
 *
 * @param {{id: number}} param0
 * @returns
 */
async function getGame({ id }) {
    return await prisma.game.findUnique({
        where: {
            id,
        },
    });
}

/**
 *
 * @param {{slug: string}} param0
 * @returns
 */
async function getGameBySlug({ slug }) {
    return await prisma.game.findFirst({
        where: { slug },
    });
}

/**
 *
 * @param {string} title
 * @returns
 */
async function createGame(title) {
    return await prisma.game.create({
        data: {
            title,
        },
    });
}

/**
 *
 * @param {{title: string, id: number, slug: string, navbar: Record<string, string>}} param0
 * @returns
 */
async function updateGame({ title, id, slug, navbar }) {
    return await prisma.game.update({
        where: {
            id,
        },
        data: {
            title,
            slug,
            navbar,
        },
    });
}

/**
 *
 * @param {number} gameId
 * @returns
 */
async function getChecklists(gameId) {
    return await prisma.checklist.findMany({
        where: {
            gameId,
        },
    });
}

/**
 *
 * @param {string} title
 * @param {number} gameId
 * @returns
 */
async function createChecklist(title, gameId) {
    return await prisma.checklist.create({
        data: {
            title,
            gameId,
        },
    });
}

/**
 *
 * @param {number} checklistId
 * @returns
 */
async function getChecklistItems(checklistId) {
    return await prisma.checklistItem.findMany({
        where: {
            checklistId,
        },
        include: {
            tags: true,
        },
    });
}

/**
 *
 * @param {string} title
 * @param {number} checklistId
 * @returns
 */
async function createChecklistItem(title, checklistId) {
    return await prisma.checklistItem.create({
        data: {
            checklistId,
            title,
        },
    });
}

/**
 *
 * @param {number} id
 * @returns
 */
async function getChecklistItem(id) {
    return await prisma.checklistItem.findUnique({
        where: {
            id,
        },
        include: {
            tags: true,
        },
    });
}

/**
 * 
 * @param {any} param0 
 * @returns 
 */
async function updateChecklistItem({
    itemId,
    title,
    imageOne,
    imageTwo,
    tagId,
    description,
} = {}) {
    return await prisma.checklistItem.update({
        where: {
            id: itemId,
        },
        data: {
            title,
            imageOne,
            imageTwo,
            description,
            ...(tagId && {
                tags: {
                    connect: {
                        id: tagId,
                    },
                },
            }),
        },
    });
}

async function getTags() {
    return await prisma.tag.findMany();
}

/**
 * 
 * @param {string} title 
 * @returns 
 */
async function createTag(title) {
    return await prisma.tag.create({
        data: { title },
    });
}

/**
 * 
 * @param {{itemId: number, tagId: number}} param0 
 * @returns 
 */
async function unlinkItemAndTag({ itemId, tagId }) {
    return await prisma.checklistItem.update({
        where: { id: itemId },
        data: {
            tags: {
                disconnect: [{ id: tagId }],
            },
        },
    });
}

export default {
    getGames,
    createGame,
    createChecklist,
    getChecklists,
    getChecklistItems,
    createChecklistItem,
    getChecklistItem,
    updateChecklistItem,
    getTags,
    createTag,
    unlinkItemAndTag,
    getGame,
    updateGame,
    getGameBySlug,
};
