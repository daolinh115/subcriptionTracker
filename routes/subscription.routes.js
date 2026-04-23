import { Router } from "express";

const subRouter = Router()

// subRouter.get('/', (req, res) => res.send({title: 'Get all subscription'}))
subRouter.get('/:id', (req, res) => res.send({title: 'Get all subscription details'}))
subRouter.post('/', (req, res) => res.send({title: 'CREATE subscription'}))
subRouter.put('/:id', (req, res) => res.send({title: 'UPDATE subscription'}))
subRouter.delete('/:id', (req, res) => res.send({title: 'DELETE subscription'}))
subRouter.get('/user/:id', (req, res) => res.send({title: 'Get all user subscription'}))
subRouter.put('/:id/cancel', (req, res) => res.send({title: 'CANCEL subscription'}))
subRouter.get('/upcoming-renewals', (req, res) => res.send({title: 'Get upcoming renewals'}))


export default subRouter

