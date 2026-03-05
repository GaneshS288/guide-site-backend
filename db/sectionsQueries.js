import { prisma } from "../lib/prisma.js"

/**
 * 
 * @param {string} title 
 * @param {number} gameId 
 * @returns 
 */
export default async function createSectionRecord(title, gameId){

    return await prisma.section.create({
        data:{
            title,
            gameId
        }
    })
}

/**
 * 
 * @param {number} sectionId 
 * @returns 
 */
export async function getGameWithSectionId(sectionId){
    return await prisma.section.findUnique({
        where:{
            id : sectionId
        },
        select:{
            gameId : true
        }
    })
}

/**
 * 
 * @param {number} id 
 * @returns 
 */
export async function deleteSectionRecord(id){
    return await prisma.section.delete({
        where:{
            id
        }
    })
}

/**
 * 
 * @param {number} id 
 * @param {string} title 
 * @returns 
 */
export async function renameSectionRecord(id, title){
    return await prisma.section.update({
        where:{
            id
        },
        data:{
            title
        }
    })
}

/**
 * 
 * @param {number[]} sectionOrder 
 * @param {number} gameId 
 */
export async function updateSectionOrder(sectionOrder, gameId) {
    await prisma.$transaction(
        sectionOrder.map((sectionId, index) =>
            prisma.section.update({
                where: { 
                    id: sectionId,
                    gameId: gameId 
                },
                data: { order: index }
            })
        )
    );
}

/**
 * 
 * @param {number} gameId 
 * @returns 
 */
export async function getAllSectionsByGame(gameId) {
    return await prisma.section.findMany({
        where: { gameId },
        include: { pages: true },
        orderBy: { order: 'asc' }
    });
}

/**
 * 
 * @param {{pageId:number, sectionId: number}} param0 
 * @returns 
 */
export async function changePageSectionRecord({ pageId, sectionId }) {
    return await prisma.page.update({
        where: { id: pageId },
        data: { sectionId },
    });
}