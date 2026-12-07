<?php

declare(strict_types=1);

namespace GildedRose;

final class BackstagePassUpdater extends ItemUpdater
{
    private const NEAR_PASS_THRESHOLD = 11;
    private const VERY_NEAR_PASS_THRESHOLD = 6;

    public function update(Item $item): void
    {
        $this->increaseQuality($item);

        if ($item->sellIn < self::NEAR_PASS_THRESHOLD) {
            $this->increaseQuality($item);
        }
        if ($item->sellIn < self::VERY_NEAR_PASS_THRESHOLD) {
            $this->increaseQuality($item);
        }

        $this->advanceSellIn($item);

        if ($item->sellIn < 0) {
            $item->quality = $item->quality - $item->quality;
        }
    }
}
