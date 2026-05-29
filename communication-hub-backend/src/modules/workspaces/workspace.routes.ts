import { Router } from 'express'
import {
  createWorkspaceController,
  getWorkspaceByDomainController,
  getWorkspaceByIdController,
  getWorkspacesController,
} from './workspace.controller'

export const workspaceRoutes = Router()

workspaceRoutes.post('/', createWorkspaceController)
workspaceRoutes.get('/', getWorkspacesController)

// Important: this must come before /:id
workspaceRoutes.get('/domain/:domain', getWorkspaceByDomainController)

workspaceRoutes.get('/:id', getWorkspaceByIdController)