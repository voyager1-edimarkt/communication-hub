import {Router} from 'express'
import { startMicrosoftConnectionController} from './microsoft.controller'

export const microsoftRoutes = Router()

microsoftRoutes.post('/connect/start' , startMicrosoftConnectionController )