import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import asyncHandler from "express-async-handler";

const prisma = new PrismaClient();

// Create a resource
export const createResource = asyncHandler(
  async (req: Request, res: Response) => {
    const resource = await prisma.resource.create({
      data: req.body,
    });
    res.status(201).json(resource);
  }
);

// List resources with filters
export const listResources = asyncHandler(
  async (req: Request, res: Response) => {
    const { name, skip = "0", take = "10" } = req.query;

    const where = name ? { name: { contains: String(name) } } : {};

    const resources = await prisma.resource.findMany({
      where,
      skip: parseInt(String(skip)),
      take: parseInt(String(take)),
      orderBy: { createdAt: "desc" },
    });

    const total = await prisma.resource.count({ where });

    res.json({
      data: resources,
      meta: {
        total,
        skip: parseInt(String(skip)),
        take: parseInt(String(take)),
      },
    });
  }
);

// Get a resource by ID
export const getResource = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;

  const resource = await prisma.resource.findUnique({
    where: { id: parseInt(id) },
  });

  if (!resource) {
    res.status(404);
    throw new Error("Resource not found");
  }

  res.json(resource);
});

// Update a resource
export const updateResource = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    const resource = await prisma.resource.update({
      where: { id: parseInt(id) },
      data: req.body,
    });

    res.json(resource);
  }
);

// Delete a resource
export const deleteResource = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    await prisma.resource.delete({
      where: { id: parseInt(id) },
    });

    res.status(204).send();
  }
);
