'use strict'

const path = require('node:path')
const AutoLoad = require('@fastify/autoload')
const pointOfView = require('@fastify/view')
const fastifyStatic = require('@fastify/static')

// Pass --options via CLI arguments in command to enable these options.
const options = {}

module.exports = async function (fastify, opts) {
  // Place here your custom code!


  // env
  await fastify.register(require('@fastify/env'), {
    schema: {
      type: 'object',
      required: [ 
        'SQL_HOST', 
        'SQL_USER', 
        'SQL_PASSWORD', 
        'SQL_DATABASE' 
      ],
      properties: {
        SQL_HOST: { type: 'string' },
        SQL_USER: { type: 'string' },
        SQL_PASSWORD: { type: 'string' },
        SQL_DATABASE: { type: 'string' },

        PORT: {
          type: 'string',
          default: '3000'
        }
      }
    },
    dotenv: true // Ini akan memuat file .env secara otomatis
  })

  // temaplting engine
  await fastify.register(pointOfView, {
    engine: {
      nunjucks: require('nunjucks')
    },
    root: path.join(__dirname, 'views'),
    includeViewExtension: true 
  })

  // path publik
  fastify.register(fastifyStatic, {
    root: path.join(__dirname, 'public'),
    prefix: '/',
    decorateRequest: false
  })

  // Do not touch the following lines
  // This loads all plugins defined in plugins
  // those should be support plugins that are reused
  // through your application
  fastify.register(AutoLoad, {
    dir: path.join(__dirname, 'plugins'),
    options: Object.assign({}, opts)
  })

  // This loads all plugins defined in routes
  // define your routes in one of these
  fastify.register(AutoLoad, {
    dir: path.join(__dirname, 'routes'),
    options: Object.assign({}, opts)
  })
}

module.exports.options = options
