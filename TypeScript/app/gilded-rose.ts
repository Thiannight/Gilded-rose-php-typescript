const AGED_BRIE = 'Aged Brie';
const BACKSTAGE_PASS = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const MIN_QUALITY = 0;
const MAX_QUALITY = 50;
const BACKSTAGE_NEAR_CONCERT = 11;
const BACKSTAGE_VERY_NEAR_CONCERT = 6;

export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      this.updateItem(item);
    }

    return this.items;
  }

  private updateItem(item: Item) {
    switch (item.name) {
      case AGED_BRIE:
        this.updateAgedBrie(item);
        return;
      case BACKSTAGE_PASS:
        this.updateBackstagePass(item);
        return;
      case SULFURAS:
        return;
      default:
        this.updateNormalItem(item);
    }
  }

  private updateNormalItem(item: Item) {
    this.decreaseQuality(item);
    item.sellIn = item.sellIn - 1;
    if (item.sellIn < 0) {
      this.decreaseQuality(item);
    }
  }

  private updateAgedBrie(item: Item) {
    this.increaseQuality(item);
    item.sellIn = item.sellIn - 1;
    if (item.sellIn < 0) {
      this.increaseQuality(item);
    }
  }

  private updateBackstagePass(item: Item) {
    this.increaseQuality(item);
    if (item.sellIn < BACKSTAGE_NEAR_CONCERT) {
      this.increaseQuality(item);
    }
    if (item.sellIn < BACKSTAGE_VERY_NEAR_CONCERT) {
      this.increaseQuality(item);
    }
    item.sellIn = item.sellIn - 1;
    if (item.sellIn < 0) {
      item.quality = item.quality - item.quality;
    }
  }

  private increaseQuality(item: Item) {
    if (item.quality < MAX_QUALITY) {
      item.quality = item.quality + 1;
    }
  }

  private decreaseQuality(item: Item) {
    if (item.quality > MIN_QUALITY) {
      item.quality = item.quality - 1;
    }
  }
}
