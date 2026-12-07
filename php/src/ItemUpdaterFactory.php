<?php

declare(strict_types=1);

namespace GildedRose;

final class ItemUpdaterFactory
{
    private const AGED_BRIE = 'Aged Brie';
    private const BACKSTAGE_PASS = 'Backstage passes to a TAFKAL80ETC concert';
    private const SULFURAS = 'Sulfuras, Hand of Ragnaros';

    public static function forItem(Item $item): QualityUpdater
    {
        return match ($item->name) {
            self::AGED_BRIE => new AgedBrieUpdater(),
            self::BACKSTAGE_PASS => new BackstagePassUpdater(),
            self::SULFURAS => new SulfurasUpdater(),
            // Conjured is not implemented yet; today it follows the normal-item path.
            default => new NormalItemUpdater(),
        };
    }
}
