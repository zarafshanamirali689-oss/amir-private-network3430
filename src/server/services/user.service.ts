import bcrypt from "bcryptjs";
import { db } from "@/server/db/client";
import { NotFoundError, ConflictError } from "@/lib/errors/http-errors";
import type { CreateUserInput, UpdateUserInput, UserQueryInput } from "@/lib/validators/user";

const SALT_ROUNDS = 12;

export const userService = {
  async list(params: UserQueryInput) {
    const { page, pageSize, search, sortBy, sortOrder, role } = params;
    const skip = (page - 1) * pageSize;

    const where = {
      ...(role && { role }),
      ...(search && {
        OR: [
          { username: { contains: search, mode: "insensitive" as const } },
          { name: { contains: search, mode: "insensitive" as const } },
        ],
      }),
    };

    const [users, total] = await Promise.all([
      db.user.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: sortBy ? { [sortBy]: sortOrder } : { createdAt: "desc" },
        select: {
          id: true,
          username: true,
          email: true,
          name: true,
          role: true,
          createdAt: true,
        },
      }),
      db.user.count({ where }),
    ]);

    return {
      data: users,
      success: true as const,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    };
  },

  async getById(id: string) {
    const user = await db.user.findUnique({
      where: { id },
      select: {
        id: true,
        username: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) throw new NotFoundError("User");
    return user;
  },

  async create(data: CreateUserInput) {
    const existing = await db.user.findUnique({ where: { username: data.username } });
    if (existing) throw new ConflictError("Username already taken");

    const passwordHash = await bcrypt.hash(data.password, SALT_ROUNDS);

    const user = await db.user.create({
      data: {
        username: data.username,
        passwordHash,
        role: data.role,
      },
      select: {
        id: true,
        username: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
      },
    });

    return user;
  },

  async update(id: string, data: UpdateUserInput) {
    const existing = await db.user.findUnique({ where: { id } });
    if (!existing) throw new NotFoundError("User");

    if (data.username && data.username !== existing.username) {
      const usernameTaken = await db.user.findUnique({ where: { username: data.username } });
      if (usernameTaken) throw new ConflictError("Username already taken");
    }

    const user = await db.user.update({
      where: { id },
      data: {
        ...(data.username && { username: data.username }),
        ...(data.name && { name: data.name }),
        ...(data.email && { email: data.email }),
        ...(data.role && { role: data.role }),
      },
      select: {
        id: true,
        username: true,
        email: true,
        name: true,
        role: true,
        updatedAt: true,
      },
    });

    return user;
  },

  async delete(id: string) {
    const existing = await db.user.findUnique({ where: { id } });
    if (!existing) throw new NotFoundError("User");

    await db.user.delete({ where: { id } });
  },
};
