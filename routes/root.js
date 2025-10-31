'use strict'

module.exports = async function (fastify, opts) {

  // fastify.get('/', async function (request, reply) {
  //   return { root: true }
  // })

  fastify.get('/', async function (request, reply) {
    return reply.view('pages/index') 
  })

  fastify.get('/about', async function (request, reply) {
    return reply.view('pages/about') 
  })

}
