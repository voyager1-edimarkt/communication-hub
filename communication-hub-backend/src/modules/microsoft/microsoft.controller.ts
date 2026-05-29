import { Request, Response } from 'express'
import { startMicrosoftConnection } from './microsoft.service'
import {
  completeMicrosoftConnection,
  getMicrosoftConnections,
  startMicrosoftConnection,
} from './microsoft.service'

export async function startMicrosoftConnectionController(
  req: Request,
  res: Response
) {
  try {
    const { workspaceId } = req.body

    if (!workspaceId || typeof workspaceId !== 'string') {
      return res.status(400).json({
        error: 'workspaceId is required',
      })
    }

    const result = await startMicrosoftConnection({
      workspaceId,
    })

    if (!result) {
      return res.status(404).json({
        error: 'Workspace not found',
      })
    }

    return res.status(200).json(result)
  } catch (error) {
    console.error('Failed to start Microsoft connection:', error)

    return res.status(500).json({
      error: 'Failed to start Microsoft connection',
    })
  }
}

export async function completeMicrosoftConnectionController(
  req: Request,
  res: Response
) {
  try {
    const { connectionId, tenantId, tenantName } = req.body

    if (!connectionId || typeof connectionId !== 'string') {
      return res.status(400).json({
        error: 'connectionId is required',
      })
    }

    if (!tenantId || typeof tenantId !== 'string') {
      return res.status(400).json({
        error: 'tenantId is required',
      })
    }

    if (!tenantName || typeof tenantName !== 'string') {
      return res.status(400).json({
        error: 'tenantName is required',
      })
    }

    const connection = await completeMicrosoftConnection({
      connectionId,
      tenantId,
      tenantName,
    })

    if (!connection) {
      return res.status(404).json({
        error: 'Microsoft tenant connection not found',
      })
    }

    return res.json({
      message: 'Microsoft tenant connection completed',
      connection,
    })
  } catch (error) {
    console.error('Failed to complete Microsoft connection:', error)

    return res.status(500).json({
      error: 'Failed to complete Microsoft connection',
    })
  }
}