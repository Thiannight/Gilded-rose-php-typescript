<?php

declare(strict_types=1);

namespace GildedRose;

final class AgedBrieUpdater extends ItemUpdater
{
    public function update(Item $item): void
    {
        $this->increaseQuality($item);
        $this->advanceSellIn($item);

        if ($item->sellIn < 0) {
            $this->increaseQuality($item);
        }
    }
}
