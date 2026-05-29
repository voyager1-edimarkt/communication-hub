import { prisma } from '../../lib/prisma'

type CreateWorkspaceInput = {
  name: string
  domain?: string
}

export async function createWorkspace(input: CreateWorkspaceInput) {
  return prisma.workspace.create({
    data: {
      name: input.name,
      domain: input.domain,
    },
  })
}

export async function getWorkspaces() {
  return prisma.workspace.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  })
}

export async function getWorkspaceById(id: string) {
  return prisma.workspace.findUnique({
    where: {
      id,
    },
  })
}

export async function getWorkspaceByDomain(domain: string) {
  return prisma.workspace.findFirst({
    where: {
      domain,
    },
  })
}