/**@import {Request, Response,NextFunction} from "express" */

/**
 * middleware that checks if user is authenticated or not.
 * If unauthenticated sends 403 in response.
 * @param {Request} req
 * @param {Response} res
 * @param {NextFunction} next
 */
export function requireAuth(req, res, next) {
    if (req.isAuthenticated()) {
        next();
    } else {
        console.log("not authenticated");
        res.status(403).json({ message: "Not authenticated" });
    }
}

/**
 * middleware that checks if user has either the role of EDITOR or ADMIN.
 * Sends 403 in response if incorrect role or user property is missing
 * TODO: duplicated functionality in the the middleware `requireAdmin` below, check if this can be refactored.
 * @param {Request} req
 * @param {Response} res
 * @param {NextFunction} next
 */
export function requireEditor(req, res, next) {
    if (req.user && (req.user.role === "EDITOR" || req.user.role === "ADMIN")) {
        next();
    } else {
        res.sendStatus(403);
    }
}

/**
 * middleware that checks if user has the role of ADMIN.
 * Sends 403 in response if incorrect role or user property is missing
 * @param {Request} req
 * @param {Response} res
 * @param {NextFunction} next
 */
export function requireAdmin(req, res, next) {
    if (req.user && req.user.role === "ADMIN") {
        next();
    } else {
        res.sendStatus(403);
    }
}
