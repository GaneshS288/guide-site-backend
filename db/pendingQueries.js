import { prisma } from "../lib/prisma.js";
/**@import {PendingOperationType, Prisma, ReviewStatus} from "../generated/prisma"*/

/**
 * 
 * @param {Prisma.PendingBlockCreateManyInput} param0 
 * @returns 
 */
async function createPendingBlock({
    blockId,
    content,
    type,
    userId,
    operation,
}) {
    return await prisma.pendingBlock.create({
        data: {
            blockId,
            content,
            type,
            userId,
            operation,
        },
    });
}

/**
 * 
 * @param {number} id 
 * @returns 
 */
async function getPendingBlock(id) {
    return await prisma.pendingBlock.findUnique({
        where: { id },
        include: {
            block: true,
            user: true,
            reviewer: true,
        },
    });
}

/**
 * 
 * @param {ReviewStatus} status 
 * @returns 
 */
async function getPendingBlocks(status = "PENDING") {
    return await prisma.pendingBlock.findMany({
        where: { status },
        include: {
            block: true,
            user: true,
            reviewer: true,
        },
    });
}

/**
 * 
 * @param {number} id 
 * @param {Prisma.PendingBlockUpdateInput} data 
 * @returns 
 */
async function updatePendingBlock(id, data) {
    return await prisma.pendingBlock.update({
        where: { id },
        data,
    });
}

/**
 * 
 * @param {number} id 
 * @returns 
 */
async function deletePendingBlock(id) {
    return await prisma.pendingBlock.delete({
        where: { id },
    });
}

/**
 * 
 * @param {number} blockId 
 * @param {PendingOperationType} operation 
 * @returns 
 */
async function findPendingBlockByBlockIdAndOperation(blockId, operation) {
    return await prisma.pendingBlock.findFirst({
        where: {
            blockId,
            operation,
            status: "PENDING",
        },
    });
}

export default {
    createPendingBlock,
    getPendingBlock,
    getPendingBlocks,
    updatePendingBlock,
    deletePendingBlock,
    findPendingBlockByBlockIdAndOperation,
};
