import express from 'express'
import cors from 'cors'
import { workspaceRoutes } from './modules/workspaces/workspace.routes'
import { microsoftRoutes } from './modules/microsoft/microsoft.routes'

export const app = express()

app.use(cors())
app.use(express.json())

app.get("/health", (_req, res) => {
    res.json({
        ok:true,
        service: 'communication-hub-backend'
    })
})

app.use('/workspaces', workspaceRoutes)
app.use('/microsoft', microsoftRoutes)