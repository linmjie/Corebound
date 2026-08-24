ServerEvents.recipes(event => {
    event.recipes.create.pressing(
        ['3x shyomusic:music_disc_fragment', CreateItem.of('shyomusic:music_disc_fragment', 0.5)],
        Ingredient.of('#shyomusic:basic_music_discs')
    );
    event.recipes.create.pressing(
        'tfmg:heavy_plate',
        Ingredient.of('#c:ingots/steel')
    );
});
