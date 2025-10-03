import { Router } from "express";
import * as ResourceController from "../controllers/resourceController";
import { validateResource } from "../middleware/validateResource";
import { resourceSchema } from "../schemas/resourceSchema";

const router = Router();

// Create a resource
router.post(
  "/resources",
  validateResource(resourceSchema),
  ResourceController.createResource
);

// List resources with filters
router.get("/resources", ResourceController.listResources);

// Get a resource by ID
router.get("/resources/:id", ResourceController.getResource);

// Update a resource
router.put(
  "/resources/:id",
  validateResource(resourceSchema),
  ResourceController.updateResource
);

// Delete a resource
router.delete("/resources/:id", ResourceController.deleteResource);

export { router };
