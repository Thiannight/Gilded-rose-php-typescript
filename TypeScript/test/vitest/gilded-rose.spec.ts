import { Item, GildedRose } from '@/gilded-rose';

describe('Gilded Rose', () => {
  it('freezes current behaviour of an ordinary zero-quality item', () => {
    const gildedRose = new GildedRose([new Item('foo', 0, 0)]);
    const items = gildedRose.updateQuality();
    expect(items[0]).toEqual(new Item('foo', -1, 0));
  });
});
