/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export const seed = async function (knex) {
  // Deletes ALL existing entries
  await knex('owners').del()
  await knex('owners').insert([
    {
      id: 'owner1',
      name: 'Sarah Johnson',
      email: 'sarah.j@example.com',
      profile_image: '/images/Default.webp'
    },
    {
      id: 'owner2',
      name: 'Michael Chen',
      email: 'michael.c@example.com',
      profile_image: '/images/Default.webp'
    },
    {
      id: 'owner3',
      name: 'Emma Wilson',
      email: 'emma.w@example.com',
      profile_image: '/images/Default.webp'
    },
    {
      id: 'owner4',
      name: 'James Rodriguez',
      email: 'james.r@example.com',
      profile_image: '/images/Default.webp'
    }
  ])
}
