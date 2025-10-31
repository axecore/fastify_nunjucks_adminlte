'use strict'

const fp = require('fastify-plugin')
const knex = require('knex')

/**
 * Plugin Fastify untuk koneksi database Knex.js (MySQL).
 *
 * Ini akan "menghias" (decorate) instance Fastify dengan 'fastify.mysql'
 * yang berisi instance Knex yang sudah terkonfigurasi.
 *
 * Ini juga menambahkan hook 'onClose' untuk menutup koneksi database
 * dengan benar saat server Fastify dimatikan.
 */
async function mysqlConnector (fastify, options) {
  try {
    const db = knex({
      client: 'mysql',
      connection: {
        host: process.env.SQL_HOST,
        user: process.env.SQL_USER,
        password: process.env.SQL_PASSWORD,
        database: process.env.SQL_DATABASE
      },
      pool: { min: 2, max: 10 }
    })

    await db.raw('SELECT 1')

    // fastify.mysql'
    fastify.decorate('mysql', db)

    fastify.log.info('connected mysql')

    fastify.addHook('onClose', (instance, done) => {
      if (instance.mysql) {
        instance.mysql.destroy(() => {
          instance.log.info('mysql connection close')
          done()
        })
      } else {
        done()
      }
    })

  } catch (err) {
    fastify.log.error(err, 'error connection mysql')
    throw new Error('failed connection mysql')
  }
}

module.exports = fp(mysqlConnector, {
  name: 'fastify-mysql-knex'
})