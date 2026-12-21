// kubejsstudio recipes; re-apply merges by recipe id
ServerEvents.recipes(event => {
    event.shapeless(Item.of('minecraft:torch', 12), ['minecraft:fire_charge', 'minecraft:stick']).id('kubejsstudio:torch')
    event.shapeless('minecraft:fire_charge', ['minecraft:charcoal', '#minecraft:logs_that_burn']).id('kubejsstudio:fire_charge')
})
