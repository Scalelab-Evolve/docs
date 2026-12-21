'use client';

import { useStaticSearch } from 'fumadocs-core/search/client';
import { useI18n } from 'fumadocs-ui/contexts/i18n';
import type { SharedProps } from 'fumadocs-ui/contexts/search';
import {
  SearchDialog, SearchDialogClose, SearchDialogContent, SearchDialogHeader,
  SearchDialogIcon, SearchDialogInput, SearchDialogList, SearchDialogOverlay,
} from 'fumadocs-ui/components/dialog/search';
import { basePath } from '@/lib/shared';

export function StaticSearch({open, onOpenChange, dialogHandle}: SharedProps) {
  const { locale } = useI18n();
  const result = useStaticSearch({ from: basePath + '/search.json', locale });
  return (
    <SearchDialog {...result} open={open} onOpenChange={onOpenChange} dialogHandle={dialogHandle}>
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList />
      </SearchDialogContent>
    </SearchDialog>
  );
}
