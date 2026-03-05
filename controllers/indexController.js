/**@import {Request, Response, NextFunction} from "express" */

/**
 * healthcheck controller. Simply returns a hit as response
 * @param {Request} req 
 * @param {Response} res 
 */
async function getIndex(req, res) {
    console.log("hi");
    res.send({ message: "hi" });
}

export default { getIndex };
