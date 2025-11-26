import { Router } from "express";
import { authMiddleWare } from "../middleware/auth.middleware";
import {
  getWidgets,
  createWidgetController,
  updateWidgetController,
  deleteWidgetController,
} from "../controllers/widget.controller";

const router = Router();

/**
 * @swagger
 * /api/widget/{dashboardId}/widgets:
 *   get:
 *     summary: Get list of widgets for a dashboard
 *     tags: [Widget]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: dashboardId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Dashboard ID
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
 *                 widgets:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         format: uuid
 *                       dashboardId:
 *                         type: string
 *                         format: uuid
 *                       type:
 *                         type: string
 *                         enum: [todo, notes, links, analytics]
 *                       positionX:
 *                         type: integer
 *                       positionY:
 *                         type: integer
 *                       width:
 *                         type: integer
 *                       height:
 *                         type: integer
 *                       zIndex:
 *                         type: integer
 *                       data:
 *                         type: object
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
router.get("/:dashboardId/widgets", authMiddleWare, getWidgets);

/**
 * @swagger
 * /api/widget/{dashboardId}/widgets:
 *   post:
 *     summary: Create a new widget
 *     tags: [Widget]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: dashboardId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Dashboard ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - type
 *             properties:
 *               type:
 *                 type: string
 *                 enum: [todo, notes, links, analytics]
 *                 description: Type of the widget
 *               positionX:
 *                 type: integer
 *                 description: X position
 *                 default: 0
 *               positionY:
 *                 type: integer
 *                 description: Y position
 *                 default: 0
 *               width:
 *                 type: integer
 *                 description: Width of the widget
 *                 default: 4
 *               height:
 *                 type: integer
 *                 description: Height of the widget
 *                 default: 4
 *               zIndex:
 *                 type: integer
 *                 description: Z-index
 *                 default: 1
 *               data:
 *                 type: object
 *                 description: Widget data
 *                 default: {}
 *     responses:
 *       201:
 *         description: Widget created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Widget created
 *                 widget:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     dashboardId:
 *                       type: string
 *                       format: uuid
 *                     type:
 *                       type: string
 *                       enum: [todo, notes, links, analytics]
 *                     positionX:
 *                       type: integer
 *                     positionY:
 *                       type: integer
 *                     width:
 *                       type: integer
 *                     height:
 *                       type: integer
 *                     zIndex:
 *                       type: integer
 *                     data:
 *                       type: object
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
router.post("/:dashboardId/widgets", authMiddleWare, createWidgetController);

/**
 * @swagger
 * /api/widget/{dashboardId}/widgets/{widgetId}:
 *   patch:
 *     summary: Update a widget
 *     tags: [Widget]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: dashboardId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Dashboard ID
 *       - in: path
 *         name: widgetId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Widget ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               type:
 *                 type: string
 *                 enum: [todo, notes, links, analytics]
 *                 description: Type of the widget
 *               positionX:
 *                 type: integer
 *                 description: X position
 *               positionY:
 *                 type: integer
 *                 description: Y position
 *               width:
 *                 type: integer
 *                 description: Width of the widget
 *               height:
 *                 type: integer
 *                 description: Height of the widget
 *               zIndex:
 *                 type: integer
 *                 description: Z-index
 *               data:
 *                 type: object
 *                 description: Widget data
 *     responses:
 *       200:
 *         description: Widget updated
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Widget updated
 *                 widget:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     dashboardId:
 *                       type: string
 *                       format: uuid
 *                     type:
 *                       type: string
 *                       enum: [todo, notes, links, analytics]
 *                     positionX:
 *                       type: integer
 *                     positionY:
 *                       type: integer
 *                     width:
 *                       type: integer
 *                     height:
 *                       type: integer
 *                     zIndex:
 *                       type: integer
 *                     data:
 *                       type: object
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
router.patch("/:dashboardId/widgets/:widgetId", authMiddleWare, updateWidgetController);

/**
 * @swagger
 * /api/widget/{dashboardId}/widgets/{widgetId}:
 *   delete:
 *     summary: Delete a widget
 *     tags: [Widget]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: dashboardId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Dashboard ID
 *       - in: path
 *         name: widgetId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Widget ID
 *     responses:
 *       200:
 *         description: Widget deleted
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Widget deleted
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
router.delete("/:dashboardId/widgets/:widgetId", authMiddleWare, deleteWidgetController);

export default router;