import { prisma } from '../../lib/prisma'

type StartMicrosoftConnectionInput = {
  workspaceId: string
}

type CompleteMicrosoftConnectionInput = {
  connectionId: string
  tenantId: string
  tenantName: string
}

export async function startMicrosoftConnection(
  input: StartMicrosoftConnectionInput
) {
  const workspace = await prisma.workspace.findUnique({
    where: {
      id: input.workspaceId,
    },
  })

  if (!workspace) {
    return null
  }

  const existingConnection =
    await prisma.microsoftTenantConnection.findFirst({
      where: {
        workspaceId: workspace.id,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

  if (existingConnection) {
    return {
      message: 'Microsoft tenant connection already started',
      workspaceId: workspace.id,
      workspaceName: workspace.name,
      connection: existingConnection,
    }
  }

  const connection = await prisma.microsoftTenantConnection.create({
    data: {
      workspaceId: workspace.id,
      status: 'PENDING',
    },
  })

  return {
    message: 'Microsoft tenant connection created',
    workspaceId: workspace.id,
    workspaceName: workspace.name,
    connection,
  }
}

export async function completeMicrosoftConnection(
  input: CompleteMicrosoftConnectionInput
) {
  const connection = await prisma.microsoftTenantConnection.findUnique({
    where: {
      id: input.connectionId,
    },
  })

  if (!connection) {
    return null
  }

  return prisma.microsoftTenantConnection.update({
    where: {
      id: input.connectionId,
    },
    data: {
      tenantId: input.tenantId,
      tenantName: input.tenantName,
      status: 'CONNECTED',
      connectedAt: new Date(),
    },
  })
}

export async function getMicrosoftConnections() {
  return prisma.microsoftTenantConnection.findMany({
    orderBy: {
      createdAt: 'desc',
    },
    include: {
      workspace: true,
    },
  })
}