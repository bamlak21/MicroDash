import { Router } from "express";
import { authMiddleWare } from "../middleware/auth.middleware";
import {
  createDashboard,
  getDashboards,
  updateDashboard,
  deleteDashboardController,
} from "../controllers/dashboard.controller";

const router = Router();

/**
 * @swagger
 * /api/dashboards/list:
 *   get:
 *     summary: Get list of user's dashboards
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Success
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Success
 *                 dashboards:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         format: uuid
 *                       userId:
 *                         type: string
 *                         format: uuid
 *                       name:
 *                         type: string
 *                       themeSettings:
 *                         type: object
 *                         properties:
 *                           colorPalette:
 *                             type: array
 *                             items:
 *                               type: string
 *                           background:
 *                             type: string
 *                           gridStyle:
 *                             type: string
 *                             enum: [tight, spacious, custom]
 *                       isPublic:
 *                         type: boolean
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *       403:
 *         description: Unauthorized access
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Unauthorized access
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Internal Server Error
 */
router.get("/list", authMiddleWare, getDashboards);

/**
 * @swagger
 * /api/dashboards/create:
 *   post:
 *     summary: Create a new dashboard
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 description: Name of the dashboard
 *               themeSettings:
 *                 type: object
 *                 description: Theme settings for the dashboard
 *                 properties:
 *                   colorPalette:
 *                     type: array
 *                     items:
 *                       type: string
 *                   background:
 *                     type: string
 *                   gridStyle:
 *                     type: string
 *                     enum: [tight, spacious, custom]
 *               isPublic:
 *                 type: boolean
 *                 description: Whether the dashboard is public
 *                 default: false
 *     responses:
 *       201:
 *         description: Dashboard created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Dashboard created
 *                 dashboard:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     userId:
 *                       type: string
 *                       format: uuid
 *                     name:
 *                       type: string
 *                     themeSettings:
 *                       type: object
 *                       properties:
 *                         colorPalette:
 *                           type: array
 *                           items:
 *                             type: string
 *                         background:
 *                           type: string
 *                         gridStyle:
 *                           type: string
 *                           enum: [tight, spacious, custom]
 *                     isPublic:
 *                       type: boolean
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *       403:
 *         description: Unauthorized access
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Unauthorized access
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Internal Server Error
 */
router.post("/create", authMiddleWare, createDashboard);
router.patch("/:id", authMiddleWare, updateDashboard);
router.delete("/:id", authMiddleWare, deleteDashboardController);

export default router;
