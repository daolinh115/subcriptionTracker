import { Router } from "express";

const subRouter = Router()

subRouter.get('/', (req, res) => res.send({title: 'Get all subscription'}))

export default subRouter

