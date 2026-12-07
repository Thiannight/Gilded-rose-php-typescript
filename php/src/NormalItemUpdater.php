<?php

declare(strict_types=1);

namespace GildedRose;

final class NormalItemUpdater extends ItemUpdater
{
    public function update(Item $item): void
    {
        $this->decreaseQuality($item);
        $this->advanceSellIn($item);

        if ($item->sellIn < 0) {
            $this->decreaseQuality($item);
        }
    }
}
