/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export function up(knex) {
  return knex.schema.createTable('pets', (table) => {
    table.integer('id').primary()
    table.string('owner_id')
    table.string('name')
    table.text('bio')
    table.string('species')
    table.string('breed')
    table.integer('age')
    table.text('img_url')
    table.text('personality_tags')
    table.boolean('is_favourite').defaultTo(false)
    table.string('adoption_status').defaultTo('available')
    table.timestamps(true, true)
  })
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export function down(knex) {
  return knex.schema.dropTable('pets')
}
