import { Request, Response } from 'express'
import {
  createWorkspace,
  getWorkspaceByDomain,
  getWorkspaceById,
  getWorkspaces,
} from './workspace.service'

export async function createWorkspaceController(req: Request, res: Response) {
  try {
    const { name, domain } = req.body

    if (!name || typeof name !== 'string') {
      return res.status(400).json({
        error: 'Workspace name is required',
      })
    }

    const workspace = await createWorkspace({
      name,
      domain,
    })

    return res.status(201).json(workspace)
  } catch (error) {
    console.error('Failed to create workspace:', error)

    return res.status(500).json({
      error: 'Failed to create workspace',
    })
  }
}

export async function getWorkspacesController(_req: Request, res: Response) {
  try {
    const workspaces = await getWorkspaces()

    return res.json(workspaces)
  } catch (error) {
    console.error('Failed to get workspaces:', error)

    return res.status(500).json({
      error: 'Failed to get workspaces',
    })
  }
}

export async function getWorkspaceByIdController(req: Request, res: Response) {
  try {
    const { id } = req.params

    const workspace = await getWorkspaceById(id)

    if (!workspace) {
      return res.status(404).json({
        error: 'Workspace not found',
      })
    }

    return res.json(workspace)
  } catch (error) {
    console.error('Failed to get workspace:', error)

    return res.status(500).json({
      error: 'Failed to get workspace',
    })
  }
}

export async function getWorkspaceByDomainController(req: Request, res: Response) {
  try {
    const { domain } = req.params

    if (!domain || typeof domain !== 'string') {
      return res.status(400).json({
        error: 'Workspace domain is required',
      })
    }

    const workspace = await getWorkspaceByDomain(domain)

    if (!workspace) {
      return res.status(404).json({
        error: 'Workspace not found',
      })
    }

    return res.json(workspace)
  } catch (error) {
    console.error('Failed to get workspace by domain:', error)

    return res.status(500).json({
      error: 'Failed to get workspace by domain',
    })
  }
}