<?php

declare(strict_types=1);

namespace Tests;

use GildedRose\GildedRose;
use GildedRose\Item;
use PHPUnit\Framework\TestCase;

final class GildedRoseTest extends TestCase
{
    /**
     * @dataProvider normalItemCases
     */
    public function testNormalItemUpdatesFreezeCurrentBehaviour(
        string $name,
        int $sellIn,
        int $quality,
        int $expectedSellIn,
        int $expectedQuality
    ): void {
        $items = [new Item($name, $sellIn, $quality)];

        (new GildedRose($items))->updateQuality();

        $this->assertSame($name, $items[0]->name);
        $this->assertSame($expectedSellIn, $items[0]->sellIn);
        $this->assertSame($expectedQuality, $items[0]->quality);
    }

    public function normalItemCases(): array
    {
        return [
            'before date loses one' => ['+5 Dexterity Vest', 10, 20, 9, 19],
            'day before sell-by date loses one' => ['+5 Dexterity Vest', 1, 10, 0, 9],
            'on sell-by date already loses two' => ['+5 Dexterity Vest', 0, 20, -1, 18],
            'after date loses two' => ['+5 Dexterity Vest', -1, 20, -2, 18],
            'quality zero stays zero before date' => ['+5 Dexterity Vest', 5, 0, 4, 0],
            'quality one before date floors at zero' => ['+5 Dexterity Vest', 5, 1, 4, 0],
            'expired quality one floors at zero' => ['+5 Dexterity Vest', -1, 1, -2, 0],
            'expired quality zero stays zero' => ['+5 Dexterity Vest', -5, 0, -6, 0],
        ];
    }

    /**
     * Conjured is not implemented yet: today it degrades exactly like a normal item.
     *
     * @dataProvider conjuredCases
     */
    public function testConjuredCurrentlyBehavesLikeNormalItem(
        int $sellIn,
        int $quality,
        int $expectedSellIn,
        int $expectedQuality
    ): void {
        $items = [new Item('Conjured Mana Cake', $sellIn, $quality)];

        (new GildedRose($items))->updateQuality();

        $this->assertSame('Conjured Mana Cake', $items[0]->name);
        $this->assertSame($expectedSellIn, $items[0]->sellIn);
        $this->assertSame($expectedQuality, $items[0]->quality);
    }

    public function conjuredCases(): array
    {
        return [
            'before date loses one' => [5, 6, 4, 5],
            'on sell-by date loses two' => [0, 6, -1, 4],
            'after date loses two' => [-1, 6, -2, 4],
            'quality zero stays zero' => [-1, 0, -2, 0],
        ];
    }

    /**
     * @dataProvider agedBrieCases
     */
    public function testAgedBrieUpdatesFreezeCurrentBehaviour(
        int $sellIn,
        int $quality,
        int $expectedSellIn,
        int $expectedQuality
    ): void {
        $items = [new Item('Aged Brie', $sellIn, $quality)];

        (new GildedRose($items))->updateQuality();

        $this->assertSame('Aged Brie', $items[0]->name);
        $this->assertSame($expectedSellIn, $items[0]->sellIn);
        $this->assertSame($expectedQuality, $items[0]->quality);
    }

    public function agedBrieCases(): array
    {
        return [
            'before date gains one' => [5, 20, 4, 21],
            'day before date gains one' => [1, 20, 0, 21],
            'on sell-by date gains two' => [0, 20, -1, 22],
            'after date gains two' => [-1, 20, -2, 22],
            'quality 49 before date reaches cap' => [5, 49, 4, 50],
            'quality 49 on date stops at cap' => [0, 49, -1, 50],
            'expired quality 48 reaches cap' => [-1, 48, -2, 50],
            'expired quality zero gains two' => [-1, 0, -2, 2],
            'quality 50 before date stays capped' => [5, 50, 4, 50],
            'expired quality 50 stays capped' => [-1, 50, -2, 50],
        ];
    }

    /**
     * @dataProvider backstageCases
     */
    public function testBackstagePassesUpdateFreezeCurrentBehaviour(
        int $sellIn,
        int $quality,
        int $expectedSellIn,
        int $expectedQuality
    ): void {
        $items = [new Item('Backstage passes to a TAFKAL80ETC concert', $sellIn, $quality)];

        (new GildedRose($items))->updateQuality();

        $this->assertSame('Backstage passes to a TAFKAL80ETC concert', $items[0]->name);
        $this->assertSame($expectedSellIn, $items[0]->sellIn);
        $this->assertSame($expectedQuality, $items[0]->quality);
    }

    public function backstageCases(): array
    {
        return [
            '11 days gains one' => [11, 20, 10, 21],
            '10 days gains two' => [10, 20, 9, 22],
            '6 days gains two' => [6, 20, 5, 22],
            '5 days gains three' => [5, 20, 4, 23],
            '1 day gains three' => [1, 20, 0, 23],
            '0 days drops to zero on update' => [0, 20, -1, 0],
            'already expired drops to zero' => [-1, 20, -2, 0],
            'quality 49 one day out stops at cap' => [1, 49, 0, 50],
            'quality 48 one day out stops at cap' => [1, 48, 0, 50],
            'quality 47 one day out reaches cap' => [1, 47, 0, 50],
            'quality 49 five days out stops at cap' => [5, 49, 4, 50],
            'quality 50 before concert stays capped' => [5, 50, 4, 50],
            'quality 50 on concert day drops to zero' => [0, 50, -1, 0],
            'quality zero one day out gains three' => [1, 0, 0, 3],
        ];
    }

    /**
     * @dataProvider sulfurasCases
     */
    public function testSulfurasNeverChanges(
        int $sellIn,
        int $quality,
        int $expectedSellIn,
        int $expectedQuality
    ): void {
        $items = [new Item('Sulfuras, Hand of Ragnaros', $sellIn, $quality)];

        (new GildedRose($items))->updateQuality();

        $this->assertSame('Sulfuras, Hand of Ragnaros', $items[0]->name);
        $this->assertSame($expectedSellIn, $items[0]->sellIn);
        $this->assertSame($expectedQuality, $items[0]->quality);
    }

    public function sulfurasCases(): array
    {
        return [
            'sell-in zero' => [0, 80, 0, 80],
            'negative sell-in stays negative' => [-1, 80, -1, 80],
            'positive sell-in stays positive' => [5, 80, 5, 80],
            'non legendary quality also stays put' => [-1, 40, -1, 40],
        ];
    }

    public function testRepeatedUpdatesFreezeConsecutiveDays(): void
    {
        $items = [
            new Item('+5 Dexterity Vest', 1, 20),
            new Item('Backstage passes to a TAFKAL80ETC concert', 1, 20),
        ];
        $app = new GildedRose($items);

        $app->updateQuality();
        $this->assertSame([['+5 Dexterity Vest', 0, 19], ['Backstage passes to a TAFKAL80ETC concert', 0, 23]], $this->snapshot($items));

        $app->updateQuality();
        $this->assertSame([['+5 Dexterity Vest', -1, 17], ['Backstage passes to a TAFKAL80ETC concert', -1, 0]], $this->snapshot($items));
    }

    public function testMultipleItemsAreUpdatedIndependentlyInOnePass(): void
    {
        $items = [
            new Item('+5 Dexterity Vest', 10, 20),
            new Item('Aged Brie', 2, 0),
            new Item('Elixir of the Mongoose', 5, 7),
            new Item('Sulfuras, Hand of Ragnaros', 0, 80),
            new Item('Sulfuras, Hand of Ragnaros', -1, 80),
            new Item('Backstage passes to a TAFKAL80ETC concert', 15, 20),
            new Item('Backstage passes to a TAFKAL80ETC concert', 10, 49),
            new Item('Backstage passes to a TAFKAL80ETC concert', 5, 49),
            new Item('Conjured Mana Cake', 3, 6),
        ];

        (new GildedRose($items))->updateQuality();

        $this->assertSame([
            ['+5 Dexterity Vest', 9, 19],
            ['Aged Brie', 1, 1],
            ['Elixir of the Mongoose', 4, 6],
            ['Sulfuras, Hand of Ragnaros', 0, 80],
            ['Sulfuras, Hand of Ragnaros', -1, 80],
            ['Backstage passes to a TAFKAL80ETC concert', 14, 21],
            ['Backstage passes to a TAFKAL80ETC concert', 9, 50],
            ['Backstage passes to a TAFKAL80ETC concert', 4, 50],
            ['Conjured Mana Cake', 2, 5],
        ], $this->snapshot($items));
    }

    /**
     * @param Item[] $items
     * @return array<int, array{0: string, 1: int, 2: int}>
     */
    private function snapshot(array $items): array
    {
        return array_map(
            static fn (Item $item): array => [$item->name, $item->sellIn, $item->quality],
            $items
        );
    }
}
