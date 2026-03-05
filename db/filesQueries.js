import { prisma } from "../lib/prisma.js";
/**@import {FileStatus, Prisma} from "../generated/prisma" */

/**
 * @param {{title: string, url:string, filename:string, blockId: number, status: FileStatus }} param0
 * @returns
 */
async function createFile({
    title,
    url,
    filename,
    blockId,
    status = "PENDING_UPLOAD",
}) {
    return await prisma.file.create({
        data: { title, url, filename, blockId, status },
    });
}

// State machine validations
const VALID_TRANSITIONS = /**@type {const} */ ({
    PENDING_UPLOAD: ["ACTIVE", "DELETED"],
    ACTIVE: ["PENDING_DELETION", "DELETED"],
    PENDING_DELETION: ["ACTIVE", "DELETED"],
    DELETED: [],
});

/**
 *
 * @param {number} id
 * @param {FileStatus | never} newStatus
 * @returns
 */
async function updateFileStatus(id, newStatus) {
    const file = await getFile(id);
    if (!file) throw new Error("File not found");

    const validNext = VALID_TRANSITIONS[file.status];
    if (!validNext.includes(newStatus)) {
        throw new Error(
            `Invalid transition from ${file.status} to ${newStatus}`,
        );
    }

    return await prisma.file.update({
        where: { id },
        data: { status: newStatus },
    });
}

/**
 * 
 * @param {number} id 
 * @param {Prisma.FileUpdateInput} data 
 * @returns 
 */
async function updateFile(id, data) {
    return await prisma.file.update({
        where: { id },
        data: { ...data },
    });
}

/**
 * @param {number} id
 * @returns
 */
async function getFile(id) {
    return await prisma.file.findUnique({
        where: {
            id,
        },
    });
}

/**
 * 
 * @param {{id: number, gameId: number}} param0 
 * @returns 
 */
async function deleteFile({ id, gameId }) {
    return await prisma.file.delete({
        where: {
            id,
            block: { page: { gameId } },
        },
    });
}

/**
 * @param {{blockId: number, gameId:number}} param0 
 * @returns 
 */
async function getFilesByBlock({ blockId, gameId }) {
    return await prisma.file.findMany({
        where: { blockId, block: { page: { gameId } } },
    });
}

/**
 * 
 * @param {{blockId:number, gameId: number}} param0 
 * @returns 
 */
async function deleteFilesByBlock({ blockId, gameId }) {
    return await prisma.file.deleteMany({
        where: { blockId, block: { page: { gameId } } },
    });
}

export default {
    createFile,
    deleteFile,
    getFile,
    deleteFilesByBlock,
    getFilesByBlock,
    updateFile,
    updateFileStatus,
};
