import { Item, GildedRose } from '@/gilded-rose';

const AGED_BRIE = 'Aged Brie';
const BACKSTAGE = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';

type Case = {
  name: string;
  sellIn: number;
  quality: number;
  expectedSellIn: number;
  expectedQuality: number;
};

function updateOne(name: string, sellIn: number, quality: number): Item {
  const items = [new Item(name, sellIn, quality)];
  return new GildedRose(items).updateQuality()[0];
}

function expectState(item: Item, expectedSellIn: number, expectedQuality: number) {
  expect([item.sellIn, item.quality]).toEqual([expectedSellIn, expectedQuality]);
}

const normalCases: Case[] = [
  { name: '+5 Dexterity Vest', sellIn: 10, quality: 20, expectedSellIn: 9, expectedQuality: 19 },
  { name: 'Elixir of the Mongoose', sellIn: 1, quality: 1, expectedSellIn: 0, expectedQuality: 0 },
  { name: 'foo', sellIn: 0, quality: 10, expectedSellIn: -1, expectedQuality: 8 },
  { name: '+5 Dexterity Vest', sellIn: -1, quality: 10, expectedSellIn: -2, expectedQuality: 8 },
  { name: 'foo', sellIn: 10, quality: 0, expectedSellIn: 9, expectedQuality: 0 },
  { name: 'foo', sellIn: 0, quality: 0, expectedSellIn: -1, expectedQuality: 0 },
  { name: 'foo', sellIn: -1, quality: 0, expectedSellIn: -2, expectedQuality: 0 },
  { name: 'foo', sellIn: -1, quality: 1, expectedSellIn: -2, expectedQuality: 0 },
  { name: 'Conjured Mana Cake', sellIn: 3, quality: 6, expectedSellIn: 2, expectedQuality: 5 },
  { name: 'Conjured Mana Cake', sellIn: 0, quality: 10, expectedSellIn: -1, expectedQuality: 8 },
  { name: 'Conjured Mana Cake', sellIn: -1, quality: 10, expectedSellIn: -2, expectedQuality: 8 },
  { name: 'Conjured Mana Cake', sellIn: 10, quality: 0, expectedSellIn: 9, expectedQuality: 0 },
];

const brieCases: Case[] = [
  { name: AGED_BRIE, sellIn: 10, quality: 0, expectedSellIn: 9, expectedQuality: 1 },
  { name: AGED_BRIE, sellIn: 1, quality: 1, expectedSellIn: 0, expectedQuality: 2 },
  { name: AGED_BRIE, sellIn: 0, quality: 0, expectedSellIn: -1, expectedQuality: 2 },
  { name: AGED_BRIE, sellIn: -1, quality: 0, expectedSellIn: -2, expectedQuality: 2 },
  { name: AGED_BRIE, sellIn: 10, quality: 49, expectedSellIn: 9, expectedQuality: 50 },
  { name: AGED_BRIE, sellIn: 0, quality: 49, expectedSellIn: -1, expectedQuality: 50 },
  { name: AGED_BRIE, sellIn: -1, quality: 49, expectedSellIn: -2, expectedQuality: 50 },
  { name: AGED_BRIE, sellIn: 10, quality: 50, expectedSellIn: 9, expectedQuality: 50 },
  { name: AGED_BRIE, sellIn: -1, quality: 50, expectedSellIn: -2, expectedQuality: 50 },
];

const backstageCases: Case[] = [
  { name: BACKSTAGE, sellIn: 11, quality: 20, expectedSellIn: 10, expectedQuality: 21 },
  { name: BACKSTAGE, sellIn: 10, quality: 20, expectedSellIn: 9, expectedQuality: 22 },
  { name: BACKSTAGE, sellIn: 6, quality: 20, expectedSellIn: 5, expectedQuality: 22 },
  { name: BACKSTAGE, sellIn: 5, quality: 20, expectedSellIn: 4, expectedQuality: 23 },
  { name: BACKSTAGE, sellIn: 1, quality: 20, expectedSellIn: 0, expectedQuality: 23 },
  { name: BACKSTAGE, sellIn: 0, quality: 20, expectedSellIn: -1, expectedQuality: 0 },
  { name: BACKSTAGE, sellIn: -1, quality: 20, expectedSellIn: -2, expectedQuality: 0 },
  { name: BACKSTAGE, sellIn: 11, quality: 49, expectedSellIn: 10, expectedQuality: 50 },
  { name: BACKSTAGE, sellIn: 10, quality: 49, expectedSellIn: 9, expectedQuality: 50 },
  { name: BACKSTAGE, sellIn: 6, quality: 49, expectedSellIn: 5, expectedQuality: 50 },
  { name: BACKSTAGE, sellIn: 5, quality: 49, expectedSellIn: 4, expectedQuality: 50 },
  { name: BACKSTAGE, sellIn: 5, quality: 50, expectedSellIn: 4, expectedQuality: 50 },
  { name: BACKSTAGE, sellIn: 0, quality: 50, expectedSellIn: -1, expectedQuality: 0 },
];

const sulfurasCases: Case[] = [
  { name: SULFURAS, sellIn: 10, quality: 80, expectedSellIn: 10, expectedQuality: 80 },
  { name: SULFURAS, sellIn: 0, quality: 80, expectedSellIn: 0, expectedQuality: 80 },
  { name: SULFURAS, sellIn: -1, quality: 80, expectedSellIn: -1, expectedQuality: 80 },
  { name: SULFURAS, sellIn: 5, quality: 40, expectedSellIn: 5, expectedQuality: 40 },
];

describe('characterization: current updateQuality behaviour', () => {
  describe('ordinary items (and Conjured)', () => {
    it.each(normalCases)(
      '$name sellIn=$sellIn quality=$quality -> $expectedSellIn/$expectedQuality',
      ({ name, sellIn, quality, expectedSellIn, expectedQuality }) => {
        const item = updateOne(name, sellIn, quality);
        expect(item.name).toBe(name);
        expectState(item, expectedSellIn, expectedQuality);
      }
    );
  });

  describe('Aged Brie', () => {
    it.each(brieCases)(
      'sellIn=$sellIn quality=$quality -> $expectedSellIn/$expectedQuality',
      ({ name, sellIn, quality, expectedSellIn, expectedQuality }) => {
        expectState(updateOne(name, sellIn, quality), expectedSellIn, expectedQuality);
      }
    );
  });

  describe('Backstage passes', () => {
    it.each(backstageCases)(
      'sellIn=$sellIn quality=$quality -> $expectedSellIn/$expectedQuality',
      ({ name, sellIn, quality, expectedSellIn, expectedQuality }) => {
        expectState(updateOne(name, sellIn, quality), expectedSellIn, expectedQuality);
      }
    );
  });

  describe('Sulfuras', () => {
    it.each(sulfurasCases)(
      'sellIn=$sellIn quality=$quality stays unchanged',
      ({ name, sellIn, quality, expectedSellIn, expectedQuality }) => {
        expectState(updateOne(name, sellIn, quality), expectedSellIn, expectedQuality);
      }
    );
  });

  describe('inventory as a whole', () => {
    it('updates each item independently and returns the same array', () => {
      const items = [
        new Item('+5 Dexterity Vest', 10, 20),
        new Item(AGED_BRIE, 2, 0),
        new Item(SULFURAS, 0, 80),
        new Item(BACKSTAGE, 15, 20),
        new Item('Conjured Mana Cake', 3, 6),
      ];

      const result = new GildedRose(items).updateQuality();

      expect(result).toBe(items);
      expect(result.map(item => [item.name, item.sellIn, item.quality])).toEqual([
        ['+5 Dexterity Vest', 9, 19],
        [AGED_BRIE, 1, 1],
        [SULFURAS, 0, 80],
        [BACKSTAGE, 14, 21],
        ['Conjured Mana Cake', 2, 5],
      ]);
    });

    it('applies the same rules on consecutive days', () => {
      const items = [
        new Item('+5 Dexterity Vest', 1, 10),
        new Item(AGED_BRIE, 0, 10),
        new Item(BACKSTAGE, 5, 10),
      ];
      const rose = new GildedRose(items);

      rose.updateQuality();
      expect(items.map(item => [item.sellIn, item.quality])).toEqual([
        [0, 9],
        [-1, 12],
        [4, 13],
      ]);

      rose.updateQuality();
      expect(items.map(item => [item.sellIn, item.quality])).toEqual([
        [-1, 7],
        [-2, 14],
        [3, 16],
      ]);
    });
  });
});
